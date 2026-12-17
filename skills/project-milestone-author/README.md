<!--
canon-template: readme.md.txt
canon-partials: [readme-skill.md.txt]
-->

<h1 align="center">🤖 Project Milestone Author</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Project Milestone Author icon" width="180" />
</p>

<p align="center">
  See exactly which issues would move before changing a GitHub milestone. Verify each assignment after you apply the changes.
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

Project Milestone Author manages one milestone at a time. It separates changes to the milestone itself from changes to its membership.

- [Inspect a milestone](./SKILL.md#inspect) and distinguish issues from pull requests.
- [Preview assignments](#usage) to catch issues already assigned elsewhere.
- [Resume a partial update](./SKILL.md#pause-and-resume) after checking what GitHub actually saved.

<!-- canon-partial: readme-skill.md.txt -->

## Modes

| Mode      | What it does                                                       |
| --------- | ------------------------------------------------------------------ |
| `inspect` | Read the milestone and list its current members.                   |
| `write`   | Create or revise a milestone or change selected issue assignments. |

Use `preview` with `write` to see the proposed changes without applying them.

## Formats

| Format                                      | Choose for                                       |
| ------------------------------------------- | ------------------------------------------------ |
| [Markdown cards](./SKILL.md#markdown-cards) | A summary of the result, decisions and blockers. |
| [JSON](./SKILL.md#json)                     | A structured result for another tool.            |

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw.

The skill runs a bundled command and needs Bun, an authenticated GitHub CLI and access to the repository. Replace `acme/widgets`, milestone `4` and the issue numbers with your own. Changes require write access.

Try one prompt at a time. These examples leave GitHub unchanged.

```text
# list the current issues and pull requests separately
Use $tanaab-project-milestone-author to inspect milestone acme/widgets#4 and show its members.

# identify proposed moves that need approval
Use $tanaab-project-milestone-author to preview adding issues 8 and 12 to milestone 4 in acme/widgets.

# see a due date change without moving issues
Use $tanaab-project-milestone-author to preview changing the due date of milestone acme/widgets#4 to 2027-04-30. Leave its membership alone.

# return the current milestone and its members as structured data
Use $tanaab-project-milestone-author to inspect milestone acme/widgets#4 and return JSON only.
```

<!-- /canon-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
