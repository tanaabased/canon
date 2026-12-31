<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 README Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="README Advisor icon" width="180" />
</p>

<p align="center">
  Get consistent READMEs and companion guides from your AI agent, even across different projects. Catch stale examples and missing instructions as your project changes.
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/releases/latest"><img src="https://img.shields.io/github/v/release/tanaabased/canon?label=STABLE&amp;color=blue" alt="Latest stable Canon release" /></a>
  <a href="https://github.com/tanaabased/canon/releases"><img src="https://img.shields.io/npm/v/@tanaab/canon/edge?label=EDGE&amp;color=blue" alt="Canon edge version on npm" /></a>
  <a href="https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml?query=event%3Apull_request"><img src="https://img.shields.io/github/actions/workflow/status/tanaabased/canon/pr-examples-tests.yml?event=pull_request&amp;label=LEIA" alt="Canon installation and discovery checks" /></a>
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#codex"><img src="https://img.shields.io/badge/CODEX-skill-6f42c1" alt="Install Canon for Codex" /></a>
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#openclaw"><img src="https://img.shields.io/badge/OPENCLAW-skill-6f42c1" alt="Install Canon for OpenClaw" /></a>
</p>

## Overview

Use README Advisor when you’re starting a project, documenting a component or checking whether an existing page still matches the product.

- [Choose a layout](#layouts) for a single tool or an entire catalog.
- [Move detailed instructions](#companions) out of the README without losing the path back.
- [Check examples](#usage) against the commands and options your project actually supports.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                             |
| ----------- | ------------------------------------------------------------------------ |
| `write`     | Create or update a README or a companion page.                           |
| `review`    | Report gaps, broken links and inaccurate examples without editing files. |
| `normalize` | Correct discrepancies in the selected pages and check the result.        |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Layouts

| Layout                                                | Choose for                                                   |
| ----------------------------------------------------- | ------------------------------------------------------------ |
| [`standard`](./templates/readme-standard.md.mtpl.txt) | A project, library or CLI with one main use.                 |
| [`catalog`](./templates/readme-catalog.md.mtpl.txt)   | A collection of independently useful items.                  |
| [`action`](./templates/readme-action.md.mtpl.txt)     | A GitHub Action and its workflow contract.                   |
| [`plugin`](./templates/readme-plugin.md.mtpl.txt)     | An extension installed into a host.                          |
| [`agent`](./templates/readme-agent.md.mtpl.txt)       | An agent’s responsibilities and setup.                       |
| [`tool`](./templates/readme-tool.md.mtpl.txt)         | A specific command or tool interface.                        |
| [`skill`](./templates/readme-skill.md.mtpl.txt)       | Prompts and capabilities for an agent skill.                 |
| [`site`](./templates/readme-site.md.mtpl.txt)         | A landing page that directs readers to a documentation site. |

## Companions

| Guide                                                           | Choose for                                            |
| --------------------------------------------------------------- | ----------------------------------------------------- |
| [`install`](./templates/readme-companion-install.md.mtpl.txt)   | Multiple installation targets or setup steps.         |
| [`cli`](./templates/readme-companion-cli.md.mtpl.txt)           | Commands, options and environment variables.          |
| [`config`](./templates/readme-companion-config.md.mtpl.txt)     | Configuration keys, defaults and precedence.          |
| [`api`](./templates/readme-companion-api.md.mtpl.txt)           | Public interfaces, respecting any existing generator. |
| [`standard`](./templates/readme-companion-standard.md.mtpl.txt) | Other tasks such as migration or troubleshooting.     |

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Open the project and give the agent access to the product files, examples and any CLI help or schemas it should check.

Try one prompt at a time. Review and preview leave files unchanged. Other requests can edit files.

```text
# find examples that no longer match the product
Use $tanaab-readme-advisor to review this README against the published interfaces and examples.

# see a proposed catalog of the actions in this repository
Use $tanaab-readme-advisor to preview writing a catalog README for our GitHub Actions. Link each action to its own README.

# move the command reference into a linked companion
Use $tanaab-readme-advisor to extract the detailed CLI reference into docs/cli.md and keep a working first example in README.md.

# see corrections to one companion without changing other pages
Use $tanaab-readme-advisor to preview normalizing docs/cli.md against the help text and parser. Leave README.md alone.

# request an update to the managed contributor guide
Use $tanaab-readme-advisor to refresh docs/contributing/readme.md from the installed Canon version. Preserve local guidance and flag conflicts.
```

To do the work by hand, follow [Write a README](./guides/readme.md).

<a id="repository-setup"></a>

## Seeding

When writing a root README, the advisor links to the existing security policy or offers to add a missing one for a Tanaab project. You can decline and ask for it later. The installed advisor can also offer to add a contributor guide. Review the diff before approving a guide replacement. Managed copies refresh only on request.

The guide path assumes `docs/`. For VitePress, use `contributing/` under the site’s Markdown source directory.

| File                          | Purpose                                             | Management               |
| ----------------------------- | --------------------------------------------------- | ------------------------ |
| `docs/contributing/readme.md` | How to write and check READMEs and companion pages. | Canon-managed            |
| `SECURITY.md`                 | How to report a vulnerability privately.            | Repository-owned starter |

For a component-specific guide, name the component in your request. The advisor links the guide from the nearest `AGENTS.md` and `CONTRIBUTING.md` so contributors can find it without installing Canon.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-readme-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/readme-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Supply the project files or help output for any claims you want checked. Applying edits requires access to the target files. Adding or refreshing the contributor guide requires an installed copy.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
