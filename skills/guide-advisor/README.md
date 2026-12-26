<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Guide Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Guide Advisor icon" width="180" />
</p>

<p align="center">
  Turn a process you keep explaining into a guide someone can follow and verify on their own.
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

Guide Advisor helps maintainers turn working examples and project rules into a single procedure for people and agents.

- [Choose the right scope](./guides/guide.md#rules) for a new guide.
- [Check the steps](./guides/guide.md#verification) for missing prerequisites and unclear outcomes.
- [Repair links](./guides/guide.md#links) that break when a guide moves into a skill.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                           |
| ----------- | -------------------------------------------------------------------------------------- |
| `write`     | Draft or revise a guide for one task.                                                  |
| `review`    | Identify missing steps, unclear rules and broken references without editing the guide. |
| `normalize` | Correct the selected guide and check it again.                                         |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Open the project that owns the guide. Name the target file or provide a task, a working example and the relevant standards.

Try one prompt at a time. These examples leave your files unchanged.

```text
# find gaps in an existing guide
Use $tanaab-guide-advisor to review guides/docs-template-authoring.md against the guide template.

# draft a new guide from a working procedure
Use $tanaab-guide-advisor to preview writing a guide for restoring a backup from the attached runbook. Include a check that the restored data is readable.

# see how to separate setup from the steps
Use $tanaab-guide-advisor to preview normalizing the attached guide. Move prerequisites ahead of the procedure and preserve the working commands.
```

To do the work by hand, follow [Write a Canon guide](./guides/guide.md). Compare [Write an idea](https://github.com/tanaabased/canon/blob/main/guides/work-idea-authoring.md) for a single output with [Design a TypeScript or JavaScript module](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-module.md#inventory) for a guide with setup choices.

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-guide-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/guide-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

A manual review can use the supplied text. Running the structural check requires Bun, the checker and the target project. Ask the agent to report checks it skipped.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
