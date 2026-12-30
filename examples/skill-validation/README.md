<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Validate a skill from another publisher

The [Issue Summary skill](./issue-summary.md) belongs to `pirog` and uses the public name `piro-issue-summary`. Check it with Canon’s validator while keeping its own name and [Codex settings](./openai.yaml).

Start in this directory with Bash, Bun and `CANON_TARBALL` set to the absolute path of a packed Canon release. Set `TMPDIR` to a fresh directory with `export TMPDIR="$(mktemp -d)"` before following the commands by hand. The [Examples workflow](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml) supplies both paths.

## Setup

```bash
# should unpack CANON outside the project
tar -xzf "$CANON_TARBALL" -C "$TMPDIR"

# should assemble the example skill with the packaged artwork
mkdir -p "$TMPDIR/issue-summary/agents"
cp issue-summary.md "$TMPDIR/issue-summary/SKILL.md"
cp openai.yaml "$TMPDIR/issue-summary/agents/"
cp -R "$TMPDIR/package/skills/skill-advisor/assets" "$TMPDIR/issue-summary/"
printf '# Issue Summary\n\nUse $piro-issue-summary to summarize a supplied issue.\n' > "$TMPDIR/issue-summary/README.md"
```

## Testing

The namespace controls the public name. With just `--namespace piro`, the validator still expects the default publisher, `tanaab`.

```bash
# should identify the publisher mismatch
check="$TMPDIR/package/skills/skill-advisor/scripts/validate-skill.js"
if bun --no-install "$check" --skill-dir "$TMPDIR/issue-summary" --namespace piro --container openclaw-plugin > "$TMPDIR/result" 2>&1; then exit 1; fi
grep -F 'Expected metadata.org to be tanaab' "$TMPDIR/result"
```

Pass `--org pirog` to select the publisher. The skill and its companion should stay unchanged.

```bash
# should accept the publisher and preserve the original files
bun --no-install "$TMPDIR/package/skills/skill-advisor/scripts/validate-skill.js" \
  --skill-dir "$TMPDIR/issue-summary" --namespace piro --org pirog --container openclaw-plugin
cmp issue-summary.md "$TMPDIR/issue-summary/SKILL.md"
cmp openai.yaml "$TMPDIR/issue-summary/agents/openai.yaml"
```
