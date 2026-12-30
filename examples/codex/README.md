<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Find Canon skills in a fresh Codex session

Install the packed plugin, then check that Codex offers Project Review and npm Release Advisor before you ask it to do any work.

Use the [Codex Tests](https://github.com/tanaabased/canon/actions/workflows/pr-codex-tests.yml) runner only. It supplies Codex Tools, a disposable home and the unpacked candidate in `CANON`. Installation changes the local marketplace.

## Testing

```bash
# should install CANON in the disposable marketplace
codex-tools install "$CANON"
```

The [skill list](../../scripts/list-codex-skills.js) starts a fresh Codex app-server and prints enabled skills from `skills/list`. It doesn’t call a model.

```bash
# should discover both skills in the new session
bun ../../scripts/list-codex-skills.js > "$TMPDIR/skills"
grep -Fx 'tanaab:tanaab-project-review' "$TMPDIR/skills"
grep -Fx 'tanaab:tanaab-npm-release-advisor' "$TMPDIR/skills"
```
