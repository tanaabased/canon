<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Recover a missing Codex skill

A cached copy of Project Review has lost its instructions. Restore it from the same version of Canon and confirm that a fresh Codex session can find it.

Run only in [Codex Tests](https://github.com/tanaabased/canon/actions/workflows/pr-codex-tests.yml). The workflow provides Codex Tools, the unpacked candidate (`CANON`) and its cache location (`CANON_CACHE`) in a disposable home. Never move files out of your active installation.

## Setup

```bash
# should install a fresh copy for the recovery exercise
codex-tools install "$CANON"

# should put the cached instructions aside
mv "${CANON_CACHE:?}/skills/project-review/SKILL.md" "$TMPDIR/original.md"
```

## Testing

Sync from the intact package. The restored instructions should match the original file byte for byte.

```bash
# should recover the missing instructions
codex-tools cache sync --repo-root "$CANON"
cmp "$TMPDIR/original.md" "$CANON_CACHE/skills/project-review/SKILL.md"
```

Check the [skill list](../../scripts/list-codex-skills.js) in a new session without reinstalling the plugin.

```bash
# should find the recovered skill in CODEX
bun ../../scripts/list-codex-skills.js | grep -Fx 'tanaab:tanaab-project-review'
```
