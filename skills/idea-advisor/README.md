<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Idea Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Idea Advisor icon" width="180" />
</p>

<p align="center">
  Capture a promising idea while you still remember what problem it solves.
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

Idea Advisor helps you decide what’s worth trying before you open an issue.

- [Describe a proposal](./guides/idea.md#steps) and the result you want to see.
- [Rate its impact](./guides/idea.md#impact) against the current roadmap.
- [Check existing ideas](./guides/idea.md#verification) for overlap and work that has already shipped.
- [Close an idea](./guides/idea.md#closing-an-idea) and keep the decision in `git` history.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                |
| ----------- | --------------------------------------------------------------------------- |
| `write`     | Draft or update a proposal. Remove a tracked idea only on explicit request. |
| `review`    | Report gaps, overlaps and stale ideas without changing files.               |
| `normalize` | Bring selected ideas into the shared format and verify them.                |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Name a proposal or open the project that contains `ideas/`. For a new idea, include the problem, the proposed change and the author’s GitHub username.

Try one prompt at a time. These examples leave your files unchanged.

```text
# find overlapping or stale proposals
Use $tanaab-idea-advisor to review ideas/ for overlapping proposals and work that has already shipped.

# preview a new idea
Use $tanaab-idea-advisor to preview a proposal by pirog for generating CLI help and Markdown from one command definition. Our two copies keep drifting.

# preserve evidence when updating older ideas
Use $tanaab-idea-advisor to preview normalizing ideas/code-cli-kit.md. Keep its experiments and flag any missing attribution.

# check the decision before removing a proposal
Use $tanaab-idea-advisor to preview closing this idea as completed. Show the evidence, affected links and proposed deletion commit note.
```

To do the work by hand, follow [Write an idea](./guides/idea.md).

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-idea-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/idea-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
