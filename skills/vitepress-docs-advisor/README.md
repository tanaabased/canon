<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 VitePress Docs Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="VitePress Docs Advisor icon" width="180" />
</p>

<p align="center">
  Write a useful page and put it where readers will look for it.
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

VitePress Docs Advisor helps you write Markdown for an existing site.

- [Choose a presentation](./guides/vitepress-docs.md#presentation) using the site's containers and components.
- [Place a page](./guides/vitepress-docs.md#navigation) in a sidebar, collection or index.
- [Verify the reader’s path](./guides/vitepress-docs.md#verification) on the built site.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                       |
| ----------- | ------------------------------------------------------------------ |
| `write`     | Write or update a page and connect it to navigation.               |
| `review`    | Report defects and gaps without editing the repository.            |
| `normalize` | Correct confirmed problems in the selected files and recheck them. |

Use `preview` with `write` or `normalize` to see proposed changes. For setup or migration, use VitePress Site Advisor.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation). Open the project and name the site if it has more than one. Site verification requires the project's build tools. Write requests can change the selected files. Try one request at a time.

```text
# add a page
Use $tanaab-vitepress-docs-advisor to write an installation page from the existing setup instructions and add it to the guide sidebar.

# review navigation
Use $tanaab-vitepress-docs-advisor to review this VitePress site for pages that build but cannot be reached from navigation.

# preview repairs
Use $tanaab-vitepress-docs-advisor to preview normalizing the broken links in the guide sidebar.

# refresh the contributor guide
Use $tanaab-vitepress-docs-advisor to refresh docs/contributing/vitepress-docs.md and flag conflicts.
```

To do the work by hand, follow [Write VitePress documentation](./guides/vitepress-docs.md).

## Seeding

When you ask the installed advisor to write a file, it can offer to add the guide below. If a guide exists without management metadata, review the diff before approving a replacement. Decline to keep the existing guide. You can ask to add it later. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                                  | Purpose                        | Management    |
| ------------------------------------- | ------------------------------ | ------------- |
| `docs/contributing/vitepress-docs.md` | Write VitePress documentation. | Canon-managed |

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-vitepress-docs-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/vitepress-docs-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Source access supports inspection and drafts. The site must already exist. Adding or refreshing a contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
