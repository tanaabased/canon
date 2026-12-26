# Packaged CLI Templates

Build the shipped Bun starter in a disposable consumer and exercise its standalone output alongside the shipped shell starters. The Examples workflow supplies `CANON_TARBALL`, Bun, Bash, and the hosted Ubuntu runner's PowerShell. No checkout dependency or `git` history may supply the resulting CLI behavior.

This scenario covers packaged starter preparation, the Bun build, help and fallback-version output, and option-over-environment precedence for Bun, Bash, and PowerShell. It does not exercise every parser edge case. Bundled skill commands belong in [skill tools](../skill-tools/README.md); native plugin loading belongs in [OpenClaw installation](../openclaw/README.md). Results apply to the hosted Ubuntu environment, not every supported shell platform.

## Setup

```bash
# should prepare the shipped starters in an isolated consumer
mkdir -p "$TMPDIR/package" "$TMPDIR/consumer/bin" "$TMPDIR/standalone"
tar -xzf "$CANON_TARBALL" -C "$TMPDIR/package" --strip-components=1
cp consumer-package.json "$TMPDIR/consumer/package.json"
cp "$TMPDIR/package/skills/javascript-cli-advisor/templates/bun-cli.js" "$TMPDIR/consumer/bin/"
cp "$TMPDIR/package/skills/shell-cli-advisor/templates/bash-cli.sh" "$TMPDIR/standalone/"
awk '/^`{3}powershell$/ { body = 1; next } body && /^`{3}$/ { exit } body { print }' "$TMPDIR/package/skills/shell-cli-advisor/references/powershell-cli-example.ps1.md" > "$TMPDIR/standalone/powershell-cli.ps1"
test -s "$TMPDIR/standalone/powershell-cli.ps1"

# should build a standalone BUN bundle from the copied starter
cd "$TMPDIR/consumer"
bun install --ignore-scripts
bun build bin/bun-cli.js --target=bun --outfile="$TMPDIR/standalone/bun-cli.js"
chmod +x "$TMPDIR/standalone/bun-cli.js"
```

## Testing

```bash
# should expose help through the built BUN entrypoint
cd "$TMPDIR/standalone"
help="$(NO_COLOR=1 ./bun-cli.js --help)"
grep -F 'USAGE: bun-cli.js' <<< "$help"
grep -Fx 'OPTIONS:' <<< "$help"
grep -Fx 'ENVIRONMENT VARIABLES:' <<< "$help"

# should use the BUN version fallback without checkout history
cd "$TMPDIR/standalone"
test "$(./bun-cli.js --version)" = '0.0.0-unreleased'

# should parse and expose BASH help
cd "$TMPDIR/standalone"
bash -n bash-cli.sh
help="$(NO_COLOR=1 ./bash-cli.sh --help)"
grep -F 'USAGE: bash-cli.sh' <<< "$help"
grep -Fx 'OPTIONS:' <<< "$help"
grep -Fx 'ENVIRONMENT VARIABLES:' <<< "$help"

# should use the BASH version fallback without checkout history
cd "$TMPDIR/standalone"
unset SCRIPT_VERSION
test "$(./bash-cli.sh --version)" = '0.0.0-unreleased'

# should parse and expose POWERSHELL help
cd "$TMPDIR/standalone"
pwsh -NoProfile -Command '$tokens=$null; $parseErrors=$null; [System.Management.Automation.Language.Parser]::ParseFile((Join-Path (Get-Location) "powershell-cli.ps1"), [ref]$tokens, [ref]$parseErrors) > $null; if ($parseErrors.Count) { $parseErrors; exit 1 }'
help="$(NO_COLOR=1 pwsh -NoProfile -File powershell-cli.ps1 -Help)"
grep -F 'USAGE: powershell-cli.ps1' <<< "$help"
grep -Fx 'OPTIONS:' <<< "$help"
grep -Fx 'ENVIRONMENT VARIABLES:' <<< "$help"

# should use the POWERSHELL version fallback without checkout history
cd "$TMPDIR/standalone"
unset SCRIPT_VERSION
test "$(pwsh -NoProfile -File powershell-cli.ps1 -Version)" = '0.0.0-unreleased'

# should use environment items through all three packaged starters
cd "$TMPDIR/standalone"
TANAAB_ITEM='env one,env-two' NO_COLOR=1 ./bun-cli.js | grep -E 'received repeatable items: env one,env-two$'
TANAAB_ITEM='env one,env-two' NO_COLOR=1 ./bash-cli.sh | grep -E 'received repeatable items: env one,env-two$'
TANAAB_ITEM='env one,env-two' NO_COLOR=1 pwsh -NoProfile -File powershell-cli.ps1 | grep -E 'received repeatable items: env one,env-two$'

# should replace environment items with explicit items through all three starters
cd "$TMPDIR/standalone"
TANAAB_ITEM='env-only' NO_COLOR=1 ./bun-cli.js --item 'cli one' --item cli-two | grep -E 'received repeatable items: cli one,cli-two$'
TANAAB_ITEM='env-only' NO_COLOR=1 ./bash-cli.sh --item 'cli one' --item=cli-two | grep -E 'received repeatable items: cli one,cli-two$'
TANAAB_ITEM='env-only' NO_COLOR=1 pwsh -NoProfile -Command './powershell-cli.ps1 -Item "cli one","cli-two"' | grep -E 'received repeatable items: cli one,cli-two$'

# should preserve environment items when BASH receives --item as a positional
cd "$TMPDIR/standalone"
output="$(TANAAB_ITEM=env-only NO_COLOR=1 ./bash-cli.sh -- --item)"
grep -E 'received repeatable items: env-only$' <<< "$output"

# should let an explicit false override TANAAB_FORCE in the BUN starter
cd "$TMPDIR/standalone"
TANAAB_FORCE=1 NO_COLOR=1 ./bun-cli.js --help | grep -F -- '--force' | grep -F '[default: on]'
TANAAB_FORCE=1 NO_COLOR=1 ./bun-cli.js --no-force --help | grep -F -- '--force' | grep -F '[default: off]'

# should let an explicit false override TANAAB_FORCE in the BASH starter
cd "$TMPDIR/standalone"
TANAAB_FORCE=1 NO_COLOR=1 ./bash-cli.sh --help | grep -F -- '--force' | grep -F '[default: on]'
TANAAB_FORCE=1 NO_COLOR=1 ./bash-cli.sh --force=false --help | grep -F -- '--force' | grep -F '[default: off]'

# should let an explicit false override TANAAB_FORCE in the POWERSHELL starter
cd "$TMPDIR/standalone"
TANAAB_FORCE=1 NO_COLOR=1 pwsh -NoProfile -File powershell-cli.ps1 -Help | grep -F -- '-Force' | grep -F '[default: on]'
TANAAB_FORCE=1 NO_COLOR=1 pwsh -NoProfile -Command './powershell-cli.ps1 -Force:$false -Help' | grep -F -- '-Force' | grep -F '[default: off]'
```
