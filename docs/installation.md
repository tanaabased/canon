<!--
model-template: readme-companion.md.mtpl.txt
model-template-partials: [readme-companion-install.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Installation

Choose Codex or OpenClaw to install a published version of Canon.

[Back to the README](../README.md)

## Requirements

Have Bun available for bundled scripts, including the installation check. For GitHub work, have `git` and an authenticated `gh` available.

<!-- model-template-partial: readme-companion-install.md.mtpl.txt -->

## Codex

Use npm and a version of Node.js supported by [Codex Tools](https://github.com/tanaabased/codex-tools/blob/main/CLI.md#invocation). Codex Tools provides its own verified Codex CLI.

```sh
# install the published plugin
npx --yes --package=@tanaab/codex-tools@1 -- codex-tools install npm:@tanaab/canon
```

`npx` fetches Codex Tools as needed without a global install. Codex Tools registers the marketplace and installs the plugin while preserving existing entries. Start a fresh Codex task and [check the installation](../README.md#quickstart).

For reminders about [when to use Canon](../standards/projects.md#using-canon), local guides and `.mtpl.txt` files, [review and trust the Canon hook](https://learn.chatgpt.com/docs/hooks#review-and-trust-hooks) in **Settings → Hooks** or `/hooks` in the CLI. Review it again if Codex prompts after an update. You can also invoke `$tanaab-render-model-template` directly.

For manual marketplace setup, see the [Codex marketplace contract](https://developers.openai.com/plugins/build/plugins#marketplace-metadata).

## OpenClaw

Use OpenClaw `2026.11.3` or newer.

```sh
# install from npm
openclaw plugins install npm:@tanaab/canon --accept-capabilities
```

Follow the command's activation instructions. Supported plugins can activate without a Gateway restart. Start a fresh chat and [check the installation](../README.md#quickstart).

To install from ClawHub instead, use `clawhub:@tanaab/canon`.

### Optional guidance

Canon enables its reminder by default. Grant the plugin conversation access so OpenClaw can include the same project, guide and model template guidance as Codex.

```sh
# allow the optional reminder to run
openclaw config set plugins.entries.tanaab.hooks.allowConversationAccess true
```

If the reminder is missing, check whether your host allows prompt modification (`allowPromptModification`, called `allowPromptInjection` in older versions). Set `plugins.entries.tanaab.config.guidance` to `false` to disable only the reminder. The skills remain available.

## Versions and upgrades

For either `npm` installation, append `@edge` to `npm:@tanaab/canon` to follow the `edge` channel or `@<version>` to pin a version. The `edge` and `latest` tags can point to the same release. In Codex, rerun the installation command with the desired selector to upgrade. Cache synchronization does not upgrade a published package. For OpenClaw, follow the [plugin update instructions](https://docs.openclaw.ai/tools/plugin).

## Install from source

To work from a checkout, follow [Install in the contributor guide](../CONTRIBUTING.md#install).

<!-- /model-template-partial -->
