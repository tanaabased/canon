<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Check a skill from another publisher

[Issue Summary Advisor](./piro-issue-summary-advisor/README.md) uses `pirog` as its publisher and `piro` as its public prefix. You can validate it without renaming it or installing it in a host.

Run from this directory with Bun and Skill Advisor’s `scripts/` on `PATH`. [Example Tests](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml) supplies the packaged validator.

## Testing

Choose `standalone` because this [skill](./piro-issue-summary-advisor/SKILL.md) lives outside a plugin. Otherwise the validator can pick up Canon’s own plugin manifest when you run the example in this checkout.

```bash
# should accept the standalone skill and its bundled resources
validate-skill.js --skill-dir piro-issue-summary-advisor \
  --org pirog --namespace piro --container standalone
```
