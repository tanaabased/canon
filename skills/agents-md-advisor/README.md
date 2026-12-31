<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 AGENTS.md Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="AGENTS.md Advisor icon" width="180" />
</p>

<p align="center">
  Give agents the right instructions for the files they’re about to change.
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

AGENTS.md Advisor helps agents find the right local guide before they edit a file.

- [Choose a scope](./guides/agents-md.md#scope) for shared rules and component exceptions.
- [Link local guides](./guides/agents-md.md#making-changes) to the tasks they cover.
- [Trim instructions](./guides/agents-md.md#trimming) while keeping warnings, local decisions and agent identity.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                      |
| ----------- | ----------------------------------------------------------------- |
| `write`     | Create or edit the selected `AGENTS.md`.                          |
| `review`    | Report routing gaps, conflicts and redundant files without edits. |
| `normalize` | Correct approved findings in the document and check the result.   |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Open a checkout and name the component if you’re working below the root. Ask for a trim to see which instructions still earn their place. Only selected `AGENTS.md` files are write targets.

Try these prompts separately. Each leaves your files unchanged.

```text
# check scope and local guides
Use $tanaab-agents-md-advisor to review AGENTS.md for missing guide links and redundant instructions.

# draft a root file
Use $tanaab-agents-md-advisor to preview writing a root AGENTS.md using our local scripts and contributor guides.

# trim an existing file
Use $tanaab-agents-md-advisor to preview trimming AGENTS.md in place.
```

To do the work by hand, follow [Write agent instructions](./guides/agents-md.md).

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-agents-md-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/agents-md-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
