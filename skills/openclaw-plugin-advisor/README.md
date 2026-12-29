<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 OpenClaw Plugin Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="OpenClaw Plugin Advisor icon" width="180" />
</p>

<p align="center">
  Catch a plugin that works from source but ships the wrong entrypoint or registers a command the host can’t find.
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

OpenClaw Plugin Advisor checks a native code plugin from static discovery through registration and delivery.

- [Match SDK registration](./guides/openclaw-plugin.md#steps) to the plugin’s manifest.
- [Add a command](./guides/openclaw-plugin.md#commands) with separate results and diagnostics.
- [Check installed entries](./guides/openclaw-plugin.md#verification) for npm and ClawHub.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                       |
| ----------- | ------------------------------------------------------------------ |
| `write`     | Set up or change a native OpenClaw plugin.                         |
| `review`    | Report defects and gaps without editing the repository.            |
| `normalize` | Correct confirmed problems in the selected files and recheck them. |

Use `preview` with `write` or `normalize` to see proposed changes. The advisor leaves live installations and registry settings alone.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Open the project and name the plugin directory. Write requests can change the selected files. Try one request at a time.

```text
# review the plugin
Use $tanaab-openclaw-plugin-advisor to review this native OpenClaw plugin for mismatches between its manifest, registration and built entries.

# draft a plugin change
Use $tanaab-openclaw-plugin-advisor to write a status command under the existing plugin namespace.

# preview corrections
Use $tanaab-openclaw-plugin-advisor to preview normalizing mismatched source and runtime entries.

# refresh the contributor guide
Use $tanaab-openclaw-plugin-advisor to refresh docs/contributing/openclaw-plugin.md and flag conflicts.
```

To do the work by hand, follow [Build an OpenClaw plugin](./guides/openclaw-plugin.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                                      | Purpose                                     | Management                |
| --------------------------------------------------------- | ------------------------------------------- | ------------------------- |
| `docs/contributing/openclaw-plugin.md`                    | Build an OpenClaw plugin.                   | Canon-managed             |
| [Plugin inventory](./guides/openclaw-plugin.md#inventory) | Set up applicable files at the plugin root. | Repository-owned starters |

Approve setup separately, skip it or ask for it later. Existing settings are reused. Ask explicitly to update a starter.

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-openclaw-plugin-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/openclaw-plugin-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Source access supports inspection and drafts. Checking shipped files requires the prepared package. Native behavior requires a separate host test. Adding or refreshing a contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
