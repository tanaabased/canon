<!--
model-template: leia-example.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Turn off Canon reminders in OpenClaw

Keep the plugin loaded while disabling its prompt guidance. You can verify the change by inspecting the registered hooks without starting a conversation.

Run only in [OpenClaw Tests](https://github.com/tanaabased/canon/actions/workflows/pr-openclaw-tests.yml). It supplies a disposable OpenClaw environment, `jq` and `CANON_TARBALL`. This example changes plugin permissions and settings.

## Setup

```bash
# should install the candidate in a disposable profile
openclaw-setup
openclaw plugins install "$CANON_TARBALL" --force --accept-capabilities
```

## Testing

```bash
# should register guidance when conversation access is allowed
openclaw config set plugins.entries.tanaab.hooks.allowConversationAccess true
openclaw plugins inspect tanaab --runtime --json | jq -e 'any(.typedHooks[]; .name == "before_prompt_build")'

# should remove the reminder and keep CANON loaded
openclaw config set plugins.entries.tanaab.config.guidance false
openclaw plugins inspect tanaab --runtime --json | jq -e '.plugin.status == "loaded" and all(.typedHooks[]; .name != "before_prompt_build")'
```
