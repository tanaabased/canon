<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Find Canon skills in OpenClaw

Install Canon and check which skills OpenClaw can choose automatically. Project Review and Pull Request Labeler should be available to the model. The reader format probe should require an explicit command.

Run only in [OpenClaw Tests](https://github.com/tanaabased/canon/actions/workflows/pr-openclaw-tests.yml). It supplies a disposable OpenClaw environment, `jq` and the package in `CANON_TARBALL`. Installation changes the active profile.

## Setup

```bash
# should start with an isolated profile
openclaw-setup
```

## Testing

```bash
# should load the installed plugin
openclaw plugins install "$CANON_TARBALL" --force --accept-capabilities
openclaw plugins inspect tanaab --runtime --json | jq -e '.plugin.status == "loaded"'

# should make project review available automatically
openclaw skills list --json | jq -e '.skills[] | select(.name == "tanaab-project-review") | .modelVisible'

# should make pull request labeler available automatically
openclaw skills list --json | jq -e '.skills[] | select(.name == "tanaab-pull-request-labeler") | .modelVisible'

# should keep the format probe available only by command
openclaw skills list --json | jq -e '.skills[] | select(.name == "tanaab-cloud-reader-format-probe") | .commandVisible and (.modelVisible == false)'
```
