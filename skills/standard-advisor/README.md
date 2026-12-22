<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Standard Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Standard Advisor icon" width="180" />
</p>

<p align="center">
  Settle a shared decision once. Give every team a way to tell when the rule applies and when an exception is justified.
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

Standard Advisor helps Canon maintainers spot conflicting rules before they spread into guides, templates and skills.

- [Find the owner](./guides/standard.md#steps) of a decision shared by several teams.
- [Separate defaults from requirements](./guides/standard.md#a-default-with-an-exception) so a valid exception survives review.
- [Test the wording](./guides/standard.md#verification) against two consumers and a case where the rule should change or stay out of the way.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------------- |
| `write`     | Draft or revise a standard for an agreed decision.                                                |
| `review`    | Report gaps, conflicting decisions and unclear ownership without editing files.                   |
| `normalize` | Correct the selected standards and verify the result. Leave unresolved policy choices for review. |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Open the Canon checkout or supply a draft. Include the surrounding standards and affected consumers for a check of ownership and applicability.

Try one prompt at a time. These examples leave your files unchanged.

```text
# find decisions two readers might interpret differently
Use $tanaab-standard-advisor to review standards/work.md for unclear decisions, exceptions and ownership.

# find a home for a shared decision
Use $tanaab-standard-advisor to preview writing a rule that required checks keep their names when a workflow moves. Check whether an existing standard covers it first.

# keep the host exception while correcting the structure
Use $tanaab-standard-advisor to preview normalizing standards/naming.md. Preserve the exception for host-required filenames.
```

To do the work by hand, follow [Write a Canon standard](./guides/standard.md).

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-standard-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/standard-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
