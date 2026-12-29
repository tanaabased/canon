<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 VitePress Theme Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="VitePress Theme Advisor icon" width="180" />
</p>

<p align="center">
  Catch broken theme exports, missing styles and components that work in your demo but disappear on someone else's site.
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

VitePress Theme Advisor helps you [choose a base](./guides/vitepress-theme.md#choose-a-base), build a reusable subtheme and check what another site can actually import and render.

- [Extend a base theme](./guides/vitepress-theme.md#extend-a-base-theme) without losing its behavior.
- [Try Tanaab Theme](./guides/vitepress-theme.md#consume-tanaab-theme) through its public configuration and component exports.
- [Verify the archive](./guides/vitepress-theme.md#verification) in a separate site.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                       |
| ----------- | ------------------------------------------------------------------ |
| `write`     | Create or update a reusable theme package.                         |
| `review`    | Report defects and gaps without editing the repository.            |
| `normalize` | Correct confirmed problems in the selected files and recheck them. |

Use `preview` with `write` or `normalize` to see proposed changes. The advisor leaves publication and downstream installations alone.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Open the theme package and identify the sites and host versions it supports. A package check needs a disposable site with the intended dependencies. Write requests can change the theme. Try one request at a time.

```text
# review the public package
Use $tanaab-vitepress-theme-advisor to review this VitePress theme for missing exports and components that only work in the demo site.

# add a global component
Use $tanaab-vitepress-theme-advisor to register the existing Notice.vue as TeamNotice while keeping the base theme's registrations.

# preview an export repair
Use $tanaab-vitepress-theme-advisor to preview normalizing the theme's public stylesheet exports against its documentation.

# refresh the contributor guide
Use $tanaab-vitepress-theme-advisor to refresh docs/contributing/vitepress-theme.md and flag conflicts.
```

To do the work by hand, follow [Build a VitePress theme](./guides/vitepress-theme.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                                     | Purpose                            | Management                |
| -------------------------------------------------------- | ---------------------------------- | ------------------------- |
| `docs/contributing/vitepress-theme.md`                   | Build a VitePress theme.           | Canon-managed             |
| [Theme inventory](./guides/vitepress-theme.md#inventory) | Set up the reusable theme package. | Repository-owned starters |

Approve setup separately, skip it or ask for it later. Existing settings are reused. Ask explicitly to update a starter.

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-vitepress-theme-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/vitepress-theme-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Source access supports inspection and drafts. A demo build alone cannot verify the published file list or consumer imports. Adding or refreshing a contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
