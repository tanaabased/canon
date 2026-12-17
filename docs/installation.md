# Installation

Choose Codex or OpenClaw to install a published version of Canon. To work from a checkout, see [Install from source](../CONTRIBUTING.md#install-from-source).

[Back to the README](../README.md)

## Requirements

Have Bun available for bundled scripts, including the installation check. For GitHub work, have `git` and an authenticated `gh` available.

## Codex

Use npm and a version of Node.js supported by [Codex Tools](https://github.com/tanaabased/codex-tools/blob/main/CLI.md#invocation). Codex Tools provides its own verified Codex CLI.

```sh
# install the published plugin
npx --yes --package=@tanaab/codex-tools@1 -- codex-tools install npm:@tanaab/canon
```

`npx` fetches Codex Tools as needed without a global install. Codex Tools registers the marketplace and installs the plugin while preserving existing entries. Start a fresh Codex task and [check the installation](../README.md#quickstart).

To select a prerelease or fixed version, append `@edge` or `@<version>` to `npm:@tanaab/canon`. Run the installation command with the desired selector again to upgrade. Cache synchronization does not upgrade a published package. For manual marketplace setup, see the [Codex marketplace contract](https://developers.openai.com/plugins/build/plugins#marketplace-metadata).

## OpenClaw

Use OpenClaw `2026.11.3` or newer.

```sh
# install from npm
openclaw plugins install npm:@tanaab/canon --accept-capabilities
```

Append `@edge` or `@<version>` to select a prerelease or fixed version. Follow the command's activation instructions. Supported plugins can activate without a Gateway restart. Start a fresh chat and [check the installation](../README.md#quickstart). See [OpenClaw installation and updates](https://docs.openclaw.ai/tools/plugin).

To install from ClawHub instead, use `clawhub:@tanaab/canon`.

### Optional guidance

The plugin exposes its skills without extra configuration. To enable the brief reminder to prefer relevant Canon skills, grant the hook conversation access.

```sh
# allow the optional reminder to run
openclaw config set plugins.entries.tanaab.hooks.allowConversationAccess true
```

The hook appends static guidance without replacing the prompt or overriding user and project instructions. It respects OpenClaw's `allowPromptInjection` policy. To disable the reminder, set `plugins.entries.tanaab.config.guidance` to `false`. The skills remain available.
