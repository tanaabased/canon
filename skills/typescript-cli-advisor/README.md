<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 TypeScript CLI Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="TypeScript CLI Advisor icon" width="180" />
</p>

<p align="center">
  Catch a CLI that works from source but fails after installation. Check the same flags, help and exit codes users get from the shipped command.
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/releases/latest"><img src="https://img.shields.io/github/v/release/tanaabased/canon?label=STABLE&amp;color=blue" alt="Latest stable Canon release" /></a>
  <a href="https://github.com/tanaabased/canon/releases"><img src="https://img.shields.io/npm/v/@tanaab/canon/edge?label=EDGE&amp;color=blue" alt="Canon edge version on npm" /></a>
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#codex"><img src="https://img.shields.io/badge/CODEX-skill-6f42c1" alt="Install Canon for Codex" /></a>
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#openclaw"><img src="https://img.shields.io/badge/OPENCLAW-skill-6f42c1" alt="Install Canon for OpenClaw" /></a>
</p>

## Overview

TypeScript CLI Advisor follows a JavaScript or TypeScript command from its Bun source to the executable people install.

- [Build an entrypoint](./guides/typescript-cli.md#implementation) for the declared consumer runtime.
- [Resolve repeatable options](./guides/typescript-cli.md#repeatable-options) when flags and environment variables overlap.
- [Test the shipped command](./guides/typescript-cli.md#verification) outside the checkout.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                       |
| ----------- | ------------------------------------------------------------------ |
| `write`     | Create or update a JavaScript or TypeScript CLI.                   |
| `review`    | Report defects and gaps without editing the repository.            |
| `normalize` | Correct confirmed problems in the selected files and recheck them. |

Use `preview` with `write` or `normalize` to see proposed changes. Review leaves the project unchanged.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Open the package that owns the command and identify the runtime consumers use. Try one request at a time.

```text
# review the executable
Use $tanaab-typescript-cli-advisor to review this TypeScript CLI from its Bun entrypoint to the Node executable installed from the package.

# add a repeatable option
Use $tanaab-typescript-cli-advisor to add a repeatable --item flag that replaces TANAAB_ITEM and update the help and tests.

# preview a repair
Use $tanaab-typescript-cli-advisor to preview normalizing the CLI help and displayed defaults against its parser.

# refresh the contributor guide
Use $tanaab-typescript-cli-advisor to refresh docs/contributing/typescript-cli.md and flag conflicts.
```

To do the work by hand, follow [Build a TypeScript or JavaScript CLI](./guides/typescript-cli.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                                    | Purpose                               | Management                |
| ------------------------------------------------------- | ------------------------------------- | ------------------------- |
| `docs/contributing/typescript-cli.md`                   | Build a TypeScript or JavaScript CLI. | Canon-managed             |
| [Setup inventory](./guides/typescript-cli.md#inventory) | Set up the command and its tests.     | Repository-owned starters |

Approve setup separately, skip it or ask for it later. Existing settings are reused. Ask explicitly to update a starter.

For a guide limited to one package, name the package in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-typescript-cli-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/typescript-cli-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Source access supports inspection and drafts. Verifying the shipped command requires its executable and supported runtime. Adding or refreshing a contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
