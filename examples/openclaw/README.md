# OpenClaw Installation

Install Canon's npm tarball in an isolated OpenClaw profile and verify native loading, skill discovery, and optional guidance. Run through the [Examples workflow](https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml), which provides `CANON_TARBALL`, the pinned OpenClaw runtime, and setup helpers without credentials or a live Gateway.

This scenario covers installation, runtime inspection, model-visible skill discovery, a materialized companion file, and guidance-hook registration with guidance enabled and disabled. It checks the companion on disk rather than through `skills_read`. It does not run a model turn or prove that a live Gateway delivers the reminder. Bundled command behavior belongs in [skill tools](../skill-tools/README.md), and standalone starters belong in [CLI templates](../cli-templates/README.md).

## Setup

```bash
# should prepare an unauthenticated OPENCLAW profile
openclaw-setup
```

## Testing

```bash
# should load the packaged native plugin at its declared version
openclaw plugins install "$CANON_TARBALL" --force --accept-capabilities
openclaw plugins inspect tanaab --runtime --json | jq -e \
  --arg version "$(jq -r '.version' "$GITHUB_WORKSPACE/package.json")" \
  '.plugin | .status == "loaded" and .format == "openclaw" and .version == $version'

# should install every CANON skill and respect each skill’s invocation policy
expected=$(find "$GITHUB_WORKSPACE/skills" -mindepth 1 -maxdepth 1 -type d -exec basename {} \; | sed 's/^/tanaab-/' | jq -Rsc 'split("\n")[:-1] | sort')
explicit=$(awk '/^name: / { name=$2 } /^disable-model-invocation: true$/ { print name }' "$GITHUB_WORKSPACE"/skills/*/SKILL.md | jq -Rsc 'split("\n")[:-1]')
openclaw skills list --json | jq -e --argjson expected "$expected" --argjson explicit "$explicit" \
  '[.skills[] | select(.name | startswith("tanaab-"))]
   | (map(.name) | sort) == $expected
     and all(if (.name as $name | $explicit | index($name)) != null
             then .commandVisible and .modelVisible == false
             else .modelVisible end)'

# should install the shared coding standard as a regular companion file
skill_file=$(openclaw skills info tanaab-typescript-module-advisor --json | jq -er '.filePath')
companion="$(dirname "$skill_file")/standards/coding.md"
test -f "$companion" && test ! -L "$companion" && cmp "$GITHUB_WORKSPACE/skills/typescript-module-advisor/standards/coding.md" "$companion"

# should register guidance when conversation access is granted
openclaw config set plugins.entries.tanaab.hooks.allowConversationAccess true
openclaw plugins inspect tanaab --runtime --json | jq -e \
  '[.typedHooks[].name] == ["before_prompt_build"]'

# should retain the plugin when guidance is disabled
openclaw config set plugins.entries.tanaab.config.guidance false
openclaw plugins inspect tanaab --runtime --json | jq -e \
  '.plugin.status == "loaded" and .typedHooks == []'
```
