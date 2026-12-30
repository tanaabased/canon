<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Repair a broken guide link

A project copied Canon’s changelog guide and its template but left out the documentation standard. Find the broken link and restore its target in the project.

Start in this directory with Bash, Bun and `CANON_TARBALL` set to the absolute path of a packed Canon release. Set `TMPDIR` to a fresh directory with `export TMPDIR="$(mktemp -d)"` before following the commands by hand. The [Examples workflow](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml) supplies both paths.

## Setup

```bash
# should unpack CANON outside the project
tar -xzf "$CANON_TARBALL" -C "$TMPDIR"

# should copy the guide and template into a separate project
mkdir -p "$TMPDIR/project"/{guides,standards,templates}
cp "$TMPDIR/package/guides/docs-changelog.md" "$TMPDIR/project/guides/"
cp "$TMPDIR/package/templates/CHANGELOG.md.mtpl.txt" "$TMPDIR/project/templates/"
```

## Testing

Run the installed validator against the project’s copy. The standard inside Canon should never hide a broken link in the project.

```bash
# should identify the missing standard
check="$TMPDIR/package/skills/guide-advisor/scripts/validate-guide.js"
if bun --no-install "$check" "$TMPDIR/project/guides/docs-changelog.md" > "$TMPDIR/result" 2>&1; then exit 1; fi
grep -F 'missing or out-of-tree link: ../standards/documentation.md' "$TMPDIR/result"
```

Restore the standard beside the project’s guides and check the same file again.

```bash
# should resolve the link inside the project
cp "$TMPDIR/package/standards/documentation.md" "$TMPDIR/project/standards/"
bun --no-install "$TMPDIR/package/skills/guide-advisor/scripts/validate-guide.js" "$TMPDIR/project/guides/docs-changelog.md"
```
