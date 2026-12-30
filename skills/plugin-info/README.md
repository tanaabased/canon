<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🧩 Plugin Info</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Plugin Info icon" width="180" />
</p>

<p align="center">
  Find the right Canon skill for your task or check which version your agent is using.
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

Plugin Info reads the inventory from the copy of Canon that supplied the skill.

- [Check the package version and author](#usage) and see a separate development version when available.
- [Find a skill](#usage) by name or list everything shipped with this copy. Your host decides which skills are available in a session.
- [Request JSON](./SKILL.md#json) to compare inventories across installations.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                             |
| ----------- | ---------------------------------------------------------------------------------------- |
| `inspect`   | Check the loaded version, author or list of bundled skills.                              |
| `summarize` | See how guides, templates and skills work together, or find a skill for a specific task. |

## Formats

| Format   | When to use it                                                          |
| -------- | ----------------------------------------------------------------------- |
| Markdown | Read a summary or ask for selected skills in chat. This is the default. |
| JSON     | Get the full package, plugin and skill inventory in one response.       |

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw. The agent needs Bun and access to the installed plugin's command.

Try one prompt at a time.

```text
# find a starting point
Use $tanaab-plugin-info in summarize mode to give me a tour of Canon and three prompts to try.

# check the version and inventory size
Use $tanaab-plugin-info to show the loaded Canon version and skill count.

# check for a particular skill
Use $tanaab-plugin-info to check whether this copy ships tanaab-project-review and show its description.

# get the complete inventory
Use $tanaab-plugin-info to return the full plugin information as JSON.
```

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
