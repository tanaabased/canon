<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🧩 Render Model Template</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Render Model Template icon" width="180" />
</p>

<p align="center">
  Turn a .mtpl.txt starter into a working file without losing local changes.
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/releases/latest"><img src="https://img.shields.io/github/v/release/tanaabased/canon?label=STABLE&amp;color=blue" alt="Latest stable Canon release" /></a>
  <a href="https://github.com/tanaabased/canon/releases"><img src="https://img.shields.io/github/v/release/tanaabased/canon?include_prereleases&amp;sort=date&amp;label=EDGE&amp;color=blue" alt="Latest Canon release including prereleases" /></a>
  <a href="https://github.com/tanaabased/canon/actions/workflows/pr-examples-tests.yml?query=event%3Apull_request"><img src="https://img.shields.io/github/actions/workflow/status/tanaabased/canon/pr-examples-tests.yml?event=pull_request&amp;label=LEIA" alt="Canon installation and discovery checks" /></a>
</p>

<p align="center">
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#codex"><img src="https://img.shields.io/badge/CODEX-skill-6f42c1" alt="Install Canon for Codex" /></a>
  <a href="https://github.com/tanaabased/canon/blob/main/docs/installation.md#openclaw"><img src="https://img.shields.io/badge/OPENCLAW-skill-6f42c1" alt="Install Canon for OpenClaw" /></a>
</p>

## Overview

Render a single file or follow a guide that selects a template for you.

- [Preview an update](#usage) before replacing an existing file.
- [Resolve partials and conditions](./SKILL.md#workflow) from the same revision as the template.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) or use [Direct invocation](#direct-invocation).

```text
# create a file from a literal starter
Use $tanaab-render-model-template to create LICENSE from LICENSE.mtpl.txt.

# preview an update
Use $tanaab-render-model-template to preview README.md from readme.md.mtpl.txt with the project’s current settings.
```

## Direct invocation

Provide the [rendering instructions](./SKILL.md#workflow), the template and its selected partials from the same revision. Include the current file for an update.

```text
Follow the supplied rendering instructions to preview README.md from readme.md.mtpl.txt. Keep my local setup notes.
```

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
