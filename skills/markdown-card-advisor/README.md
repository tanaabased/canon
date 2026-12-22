<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🦉 Markdown Card Advisor</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Markdown Card Advisor icon" width="180" />
</p>

<p align="center">
  Make an agent’s status update easy to scan. Show what happened, what went wrong and what needs attention.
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

Markdown Card Advisor formats facts for chat, reports and GitHub issue forms. It checks each claim against the evidence you supply.

- [Choose a title and emoji](#types) that match the outcome.
- [Summarize an audit](./guides/markdown-card.md#status-reports-and-audits) without hiding gaps.
- [Keep a chat update compact](./guides/markdown-card.md#compact-summaries) when space is tight.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                                                 |
| ----------- | ---------------------------------------------------------------------------- |
| `write`     | Draft a card from the supplied facts.                                        |
| `review`    | Flag unsupported claims and formatting problems without editing the message. |
| `normalize` | Correct existing cards while preserving the underlying facts.                |

Use `preview` with `write` or `normalize` to see proposed changes without applying them.

## Types

| Kind        | Use for                                         |
| ----------- | ----------------------------------------------- |
| Information | Instructions, previews or the current state.    |
| Success     | A confirmed result and the evidence for it.     |
| Warning     | Incomplete work or a risk that needs attention. |
| Error       | A failed action and the next recovery step.     |
| Debug       | Diagnostic context when requested.              |

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Paste the message and its supporting facts, or give the agent access to the report. Say where the result will appear.

Try one prompt at a time. These examples leave your files unchanged.

```text
# check the report for claims the evidence cannot support
Use $tanaab-markdown-card-advisor to review the status cards in reports.md for misleading outcomes and formatting problems.

# draft a compact warning for chat
Use $tanaab-markdown-card-advisor to draft a compact warning card here in chat. The backup succeeded but the restore check timed out. Ask for a retry.

# see corrected cards without editing the report
Use $tanaab-markdown-card-advisor to preview normalizing the audit cards in reports.md. Keep skipped checks separate from passing checks.
```

To do the work by hand, follow [Format a Markdown card](./guides/markdown-card.md).

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-markdown-card-advisor` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/markdown-card-advisor/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Paste the card and its evidence if the agent cannot open the report. Applying changes to a file requires write access.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
