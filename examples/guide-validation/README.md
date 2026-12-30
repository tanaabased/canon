<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Fix a broken guide link

The release guide points to an old filename. Compare the [original](./guides/release.md) with the [correction](./guides/publish.md). Both should lead readers to the [release checklist](./checklist.md).

Run from this directory with Bun and Guide Advisor’s `scripts/` on `PATH`. [Example Tests](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml) supplies the packaged validator.

## Testing

```bash
# should identify the stale checklist path
error=$(validate-guide.js guides/release.md 2>&1) || exit_code=$?
test "${exit_code:-0}" = 1
grep -F 'missing or out-of-tree link: ../launch.md' <<< "$error"
```

Change the destination to `../checklist.md`. The path starts at the guide, one directory below the checklist.

```bash
# should resolve the corrected link
validate-guide.js guides/publish.md
```
