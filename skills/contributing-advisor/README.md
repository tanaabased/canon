<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Contributing Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Contributing Advisor icon" width="180" />
</p>

<p align="center">
  Show contributors how to run their own changes before they open a pull request.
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

Contributing Advisor checks what someone can actually do from a clean checkout.

- [Write or migrate](./guides/contributing.md#steps) source installation and development instructions.
- [Separate local checks from CI](./guides/contributing.md#development-and-testing) so contributors know what’s safe to run.
- [Match tasks to guides](./guides/contributing.md#contributor-guides) already available in the project.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                 |
| ----------- | ---------------------------------------------------------------------------- |
| `write`     | Create or edit the selected `CONTRIBUTING.md`.                               |
| `review`    | Report missing steps, unsafe commands and stale links without editing files. |
| `normalize` | Correct approved findings in the document and check the result.              |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Open a checkout and name the component if you’re working below the root. The advisor can read existing development docs and guides. Only `CONTRIBUTING.md` is a write target.

Try these prompts separately. Each leaves your files unchanged.

```text
# check commands and local guides
Use $tanaab-contributing-advisor to review CONTRIBUTING.md against our scripts, workflows and local contributor guides.

# draft from existing instructions
Use $tanaab-contributing-advisor to preview writing CONTRIBUTING.md from DEVELOPMENT.md and flag links that would need updating.

# repair the guide inventory
Use $tanaab-contributing-advisor to preview normalizing the Guides section of CONTRIBUTING.md after we moved a component.
```

To do the work by hand, follow [Write a contributor document](./guides/contributing.md).

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-contributing-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/contributing-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
