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
  <a href="https://github.com/tanaabased/canon/releases"><img src="https://img.shields.io/npm/v/@tanaab/canon/edge?label=EDGE&amp;color=blue" alt="Canon edge version on npm" /></a>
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

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Provide the template and any selected partials from the same revision. For an update, include the current file. Try one prompt at a time. The first previews an update. The others create files in the current directory.

```text
# preview an update
Use $tanaab-render-model-template to preview README.md from readme.md.mtpl.txt with the project’s current settings. Keep my local setup notes.

# copy a literal starter
Use $tanaab-render-model-template to create .mcp.json from .mcp.json.mtpl.txt.

# fill the year and use the default copyright holder
Use $tanaab-render-model-template to create LICENSE from LICENSE.mtpl.txt for a new Tanaab project.
```

<a id="from-github"></a>

## Direct invocation

In a [Usage](#usage) prompt, replace only `$tanaab-render-model-template` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs access to the source and your files. For a different branch or release, use the [SKILL.md](./SKILL.md) URL from the template’s revision.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
