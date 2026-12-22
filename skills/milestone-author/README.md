<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🤖 Milestone Author</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Milestone Author icon" width="180" />
</p>

<p align="center">
  Find missing work and hidden blockers before you commit to a milestone. Turn a feature idea into a plan, then assign the right GitHub issues.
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

Milestone Author works with one GitHub repository at a time. Start with an idea, a few issues or an existing milestone.

- [Plan a milestone](./guides/work-milestone-authoring.md#examples) around a feature, a release or a set of fixes.
- [Inspect dependencies](./SKILL.md#inspect) to see what can start now and what's waiting on other work.
- [Preview changes](./SKILL.md#write) before moving issues or recording blockers.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode      | What it does                                                                   |
| --------- | ------------------------------------------------------------------------------ |
| `inspect` | Show the milestone, its members and blockers.                                  |
| `plan`    | Recommend scope, issue coverage and dependencies without writing.              |
| `write`   | Create or update a milestone, change issue assignments or record dependencies. |

Use `preview` with `write` to see the changes without applying them.

## Formats

| Format                                | Choose for                           |
| ------------------------------------- | ------------------------------------ |
| [Markdown cards](./examples/cards.md) | A summary in chat.                   |
| [JSON](./SKILL.md#json)               | Structured results for another tool. |

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or use [direct invocation](#direct-invocation).

Replace `acme/widgets` and the example numbers with your own. The agent needs access to GitHub to check live records and permission to make any requested changes.

Try one prompt at a time. These examples leave GitHub unchanged.

```text
# plan before creating a milestone
Use $tanaab-milestone-author to plan a CSV export milestone in acme/widgets using issues 8 and 12. Identify gaps and blockers.

# find work that can start now
Use $tanaab-milestone-author to inspect milestone 4 in acme/widgets and return its blockers as JSON.

# check for moves from other milestones
Use $tanaab-milestone-author to preview assigning issues 8 and 12 to milestone 4 in acme/widgets.

# check a proposed dependency
Use $tanaab-milestone-author to preview marking issue 12 as blocked by issue 8 in milestone 4 of acme/widgets.
```

To work directly in GitHub, follow [Plan and create a GitHub milestone](./guides/work-milestone-authoring.md).

## Direct invocation

Replace only `$tanaab-milestone-author` in a [Usage](#usage) prompt with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/milestone-author/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs access to the source and the target. To use another revision, substitute the URL of [SKILL.md](./SKILL.md) at that branch or tag.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
