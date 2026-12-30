<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Close an unfinished template condition

A README template includes a website link when the project has a site. Find the missing closing directive before it makes the rest of the README conditional.

Start in this directory with Bash, Bun and `CANON_TARBALL` set to the absolute path of a packed Canon release. Set `TMPDIR` to a fresh directory with `export TMPDIR="$(mktemp -d)"` before following the commands by hand. The [Examples workflow](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml) supplies both paths.

## Setup

```bash
# should unpack CANON outside the project
tar -xzf "$CANON_TARBALL" -C "$TMPDIR"

# should start a conditional website link
printf '%s\n' '{% if the project has a website %}' '[Website]({% fill the site URL %})' > "$TMPDIR/site.md.mtpl.txt"
```

## Testing

The validator should tell you which directive is missing.

```bash
# should report the unclosed condition
check="$TMPDIR/package/skills/template-advisor/scripts/validate-template.js"
if bun --no-install "$check" "$TMPDIR/site.md.mtpl.txt" > "$TMPDIR/result" 2>&1; then exit 1; fi
grep -F 'Missing endif' "$TMPDIR/result"
```

Close the condition immediately after the link. Anything you add below it will appear even when the project has no website.

```bash
# should accept the repaired template
echo '{% endif %}' >> "$TMPDIR/site.md.mtpl.txt"
bun --no-install "$TMPDIR/package/skills/template-advisor/scripts/validate-template.js" "$TMPDIR/site.md.mtpl.txt"
```
