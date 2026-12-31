<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Codex Plugin Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Codex Plugin Advisor icon" width="180" />
</p>

<p align="center">
  Catch missing skills, broken resource links and upgrade surprises before a Codex plugin leaves your checkout.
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

Codex Plugin Advisor follows the paths Codex uses to load a plugin and checks what survives packaging.

- [Connect skills, hooks and MCP servers](./guides/codex-plugin.md#steps) to the right manifest.
- [Check discovery and cache recovery](./guides/codex-plugin.md#verification) in isolation.
- [Move from archives to npm](./guides/codex-plugin.md#distribution) while preserving existing installations.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                       |
| ----------- | ------------------------------------------------------------------ |
| `write`     | Set up or change a Codex plugin.                                   |
| `review`    | Report defects and gaps without editing the repository.            |
| `normalize` | Correct confirmed problems in the selected files and recheck them. |

Use `preview` with `write` or `normalize` to see proposed changes. The advisor leaves live installations and registry settings alone.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Open the project and name the plugin directory. Write requests can change the selected files. Try one request at a time.

```text
# review the plugin
Use $tanaab-codex-plugin-advisor to review this Codex plugin for skills or resources missing from the installed package.

# draft a plugin change
Use $tanaab-codex-plugin-advisor to write a plugin manifest for the existing skills/ directory and assets.

# preview corrections
Use $tanaab-codex-plugin-advisor to preview normalizing the plugin’s packaged resource paths.

# refresh the contributor guide
Use $tanaab-codex-plugin-advisor to refresh docs/contributing/codex-plugin.md and flag conflicts.
```

To do the work by hand, follow [Build a Codex plugin](./guides/codex-plugin.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                                   | Purpose                                     | Management                |
| ------------------------------------------------------ | ------------------------------------------- | ------------------------- |
| `docs/contributing/codex-plugin.md`                    | Build a Codex plugin.                       | Canon-managed             |
| [Plugin inventory](./guides/codex-plugin.md#inventory) | Set up applicable files at the plugin root. | Repository-owned starters |

Approve setup separately, skip it or ask for it later. Existing settings are reused. Ask explicitly to update a starter.

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-codex-plugin-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/codex-plugin-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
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
