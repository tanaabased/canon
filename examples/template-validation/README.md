<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Keep a support link visible

The [original template](./unfinished.md.mtpl.txt) opens a condition for an optional website. The support link below it should appear even when the project has no website.

Run from this directory with Bun and Template Advisor’s `scripts/` on `PATH`. [Example Tests](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml) supplies the packaged validator.

## Testing

```bash
# should identify the unfinished condition
error=$(validate-template.js unfinished.md.mtpl.txt 2>&1) || exit_code=$?
test "${exit_code:-0}" = 1
grep -F 'Missing endif' <<< "$error"
```

Put `{% endif %}` after the website link and before the support link, as in the [corrected template](./links.md.mtpl.txt).

```bash
# should accept the closed condition
validate-template.js links.md.mtpl.txt
```
