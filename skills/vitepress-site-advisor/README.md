<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 VitePress Site Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="VitePress Site Advisor icon" width="180" />
</p>

<p align="center">
  Launch a VitePress site or move existing docs without breaking the links people use.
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

VitePress Site Advisor sets up documentation and marketing sites and plans moves from repository Markdown.

- [Choose the theme](./guides/vitepress-site.md#themes) and configure the local site.
- [Map a migration](./guides/vitepress-site.md#move-repository-documentation) before moving files.
- [Verify the build](./guides/vitepress-site.md#verification), public routes and Markdown exports.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                       |
| ----------- | ------------------------------------------------------------------ |
| `write`     | Create a site, configure it or migrate selected docs.              |
| `review`    | Report defects and gaps without editing the repository.            |
| `normalize` | Correct confirmed problems in the selected files and recheck them. |

Use `preview` with `write` or `normalize` to see proposed changes. Moving repository documentation requires an explicit request.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Open the project and name the site if it has more than one. Site verification requires the project's build tools. Write requests can change the selected files. Try one request at a time.

```text
# preview a new site
Use $tanaab-vitepress-site-advisor to preview a documentation site in docs/ with Tanaab Theme. Show the setup and first page.

# plan a migration without changing files
Use $tanaab-vitepress-site-advisor to preview moving the README reference sections and docs/cli.md into the site. Show which links would change.

# review site setup
Use $tanaab-vitepress-site-advisor to review our site configuration, theme registration and Markdown exports.

# preview repairs
Use $tanaab-vitepress-site-advisor to preview normalizing the local theme wiring for this site.

# refresh the contributor guide
Use $tanaab-vitepress-site-advisor to refresh docs/contributing/vitepress-site.md and flag conflicts.
```

To do the work by hand, follow [Build a VitePress site](./guides/vitepress-site.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                                   | Purpose                                  | Management                |
| ------------------------------------------------------ | ---------------------------------------- | ------------------------- |
| `docs/contributing/vitepress-site.md`                  | Build a VitePress site.                  | Canon-managed             |
| [Site inventory](./guides/vitepress-site.md#inventory) | Set up the package that builds the site. | Repository-owned starters |

Approve setup separately, skip it or ask for it later. Existing settings are reused. Ask explicitly to update a starter.

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-vitepress-site-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/vitepress-site-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Source access supports inspection and drafts. A local build cannot confirm deployed redirects. Adding or refreshing a contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
