# Packaged CLI Templates

Build the shipped Bun starter in a disposable consumer and exercise its standalone output alongside the shipped shell starters. The Examples workflow supplies `CANON_TARBALL`, Bun, Bash, and the hosted Ubuntu runner's PowerShell. No checkout dependency or `git` history may supply the resulting CLI behavior.

This scenario covers packaged starter preparation, the Bun build, progressive help, debug overrides and version output, and option-over-environment precedence for Bun, Bash, and PowerShell. It does not exercise every parser edge case. Bundled skill commands belong in [skill tools](../skill-tools/README.md); native plugin loading belongs in [OpenClaw installation](../openclaw/README.md). Results apply to the hosted Ubuntu environment, not every supported shell platform.

## Setup

```bash
# should prepare the shipped starters in an isolated consumer
mkdir -p "$TMPDIR/package" "$TMPDIR/consumer/bin" "$TMPDIR/standalone"
tar -xzf "$CANON_TARBALL" -C "$TMPDIR/package" --strip-components=1
cp consumer-package.json "$TMPDIR/consumer/package.json"
cp "$TMPDIR/package/skills/typescript-cli-advisor/templates/bun-cli.js" "$TMPDIR/consumer/bin/"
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
grep -Fx '  bun-cli.js' <<< "$help"
grep -Fx 'DESCRIPTION:' <<< "$help"
grep -Fx 'OPTIONS:' <<< "$help"
grep -Fx 'ENVIRONMENT:' <<< "$help"

# should report a prefixed unreleased version for BUN outside a checkout
cd "$TMPDIR/standalone"
test "$(./bun-cli.js --version)" = 'v0.0.0-unreleased'

# should parse and expose BASH help
cd "$TMPDIR/standalone"
bash -n bash-cli.sh
help="$(NO_COLOR=1 ./bash-cli.sh --help)"
grep -Fx '  bash-cli.sh' <<< "$help"
grep -Fx 'DESCRIPTION:' <<< "$help"
grep -Fx 'OPTIONS:' <<< "$help"
grep -Fx 'ENVIRONMENT:' <<< "$help"

# should report a prefixed unreleased version for BASH outside a checkout
cd "$TMPDIR/standalone"
test "$(./bash-cli.sh --version)" = 'v0.0.0-unreleased'

# should parse and expose POWERSHELL help
cd "$TMPDIR/standalone"
pwsh -NoProfile -Command '$tokens=$null; $parseErrors=$null; [System.Management.Automation.Language.Parser]::ParseFile((Join-Path (Get-Location) "powershell-cli.ps1"), [ref]$tokens, [ref]$parseErrors) > $null; if ($parseErrors.Count) { $parseErrors; exit 1 }'
help="$(NO_COLOR=1 pwsh -NoProfile -File powershell-cli.ps1 -Help)"
grep -Fx '  powershell-cli.ps1' <<< "$help"
grep -Fx 'DESCRIPTION:' <<< "$help"
grep -Fx 'OPTIONS:' <<< "$help"
grep -Fx 'ENVIRONMENT:' <<< "$help"

# should report a prefixed unreleased version for POWERSHELL outside a checkout
cd "$TMPDIR/standalone"
test "$(pwsh -NoProfile -File powershell-cli.ps1 -Version)" = 'v0.0.0-unreleased'

# should reject a misspelled POWERSHELL parameter even with inherited items
cd "$TMPDIR/standalone"
if TANAAB_ITEM=inherited pwsh -NoProfile -File powershell-cli.ps1 -Itme intended 2> error.log; then exit 1; fi
grep -F 'Itme' error.log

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

# should keep redirected quick usage plain and compact
cd "$TMPDIR/standalone"
export TERM=xterm-256color COLORTERM=truecolor
unset FORCE_COLOR NO_COLOR
./bun-cli.js -h > quick-bun
./bash-cli.sh -h > quick-bash
pwsh -NoProfile -File powershell-cli.ps1 -Usage > quick-powershell
for page in quick-bun quick-bash quick-powershell; do
  grep -Fx 'USAGE:' "$page"
  if grep -F $'\033[' "$page"; then exit 1; fi
  if grep -E '^(DESCRIPTION|ENVIRONMENT):' "$page"; then exit 1; fi
done

# should let explicit false override inherited force without changing the documented default
cd "$TMPDIR/standalone"
export TANAAB_FORCE=1 NO_COLOR=1
./bun-cli.js --item a --item a | grep -F 'items: a,a'
./bun-cli.js --force=false --item a --item a | grep -E 'items: a$'
./bash-cli.sh --item a --item a | grep -F 'items: a,a'
./bash-cli.sh --force=false --item a --item a | grep -E 'items: a$'
pwsh -NoProfile -Command './powershell-cli.ps1 -Item a,a' | grep -F 'items: a,a'
pwsh -NoProfile -Command './powershell-cli.ps1 -Force:$false -Item a,a' | grep -E 'items: a$'

# should silence runner diagnostics when explicitly disabled
cd "$TMPDIR/standalone"
RUNNER_DEBUG=1 ./bun-cli.js --auto --debug=false 2> bun-errors
RUNNER_DEBUG=1 ./bash-cli.sh --auto --debug=false 2> bash-errors
test ! -s bun-errors
test ! -s bash-errors
RUNNER_DEBUG=1 pwsh -NoProfile -Command './powershell-cli.ps1 -Auto -Debug:$false 5> debug.log'
test ! -s debug.log

# should leave a forwarded debug flag to the child
cd "$TMPDIR/standalone"
./bun-cli.js --auto -- --debug 2> diagnostics
if grep -F '@tanaab/bun-cli' diagnostics; then exit 1; fi

# should honor explicit debug selection before falling back to runner diagnostics
cd "$TMPDIR/standalone"
DEBUG=other ./bun-cli.js --auto --debug 2> diagnostics
grep -F '@tanaab/bun-cli' diagnostics
RUNNER_DEBUG=1 TANAAB_DEBUG=0 ./bun-cli.js --auto 2> diagnostics
test ! -s diagnostics
```
