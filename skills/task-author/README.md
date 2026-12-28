<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🤖 Task Author</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Task Author icon" width="180" />
</p>

<p align="center">
  Turn a rough bug report or feature idea into a GitHub issue that follows the repository’s own form.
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

Task Author reads the target repository’s issue forms before drafting. It can also bring an existing issue up to date without discarding the reporter’s evidence.

- [Preview a draft](#usage) with its proposed title, body and metadata.
- [Inspect or split an issue](./guides/work-task-decomposition.md) while keeping its owner and tracking the work through sub-issues.
- [Use a custom form](#forms) when the repository asks for different information.
- [Seed missing forms](#seeding) without handing over control of the issue chooser.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode        | What it does                                             |
| ----------- | -------------------------------------------------------- |
| `inspect`   | Assess an issue, its blockers and whether a split helps. |
| `write`     | Open one issue, seed forms or refresh managed copies.    |
| `normalize` | Revise one existing issue or fill gaps in its metadata.  |
| `decompose` | Create or reuse sub-issues and link real blockers.       |

Use `preview` with any mutating mode to see the proposed result without changing GitHub or the checkout.

## Forms

| Bundled form                                  | Choose for                                            |
| --------------------------------------------- | ----------------------------------------------------- |
| [`bug`](./templates/bug.yml.mtpl.txt)         | Something behaves differently from what you expected. |
| [`feature`](./templates/feature.yml.mtpl.txt) | A new capability or improvement.                      |
| [`task`](./templates/task.yml.mtpl.txt)       | A specific piece of work with a clear result.         |

These are the bundled defaults. A matching repository form takes precedence. You can also request a custom form by name.

Task Author assesses Work size, Complexity and Impact whenever it creates or normalizes an issue. It fills gaps in GitHub fields first. If a field is missing, it records estimates safe for the issue’s audience under **Task metadata**. For an issue filed by hand, ask the skill to normalize it.

## Formats

| Format                                | Choose for                           |
| ------------------------------------- | ------------------------------------ |
| [Markdown cards](./examples/cards.md) | A summary in chat.                   |
| [JSON](./SKILL.md#json)               | Structured results for another tool. |

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or try [direct invocation](#direct-invocation) without installing it.

Replace `example/reports` and the sample issue number with your own. Give the agent read access to the repository or supply the form for an offline preview. Publishing, editing issues and changing repository files each require separate permission.

Try one prompt at a time. These previews leave GitHub and the checkout unchanged.

```text
# preview a bug report with proposed metadata
Use $tanaab-task-author to preview a bug in example/reports. Exporting three selected rows saves only two. All three should appear. This happens every time in version 2.1.

# draft a request using a custom repository form
Use $tanaab-task-author to preview an issue in example/reports using its data request form. I need the monthly export broken down by region.

# see missing information without overwriting the original report
Use $tanaab-task-author to preview normalizing issue 42 in example/reports. Preserve reproduction steps and existing labels. Return JSON.

# assess an existing issue without editing it
Use $tanaab-task-author to inspect example/reports#42. Would splitting help?

# plan a split and check for existing work
Use $tanaab-task-author to preview decomposing example/reports#42. Show which children can start now.

# see the proposed form changes before approving setup
Use $tanaab-task-author to preview seeding missing issue forms in example/reports. Show any replacement diffs.
```

## Seeding

When you use `write` to open an issue, the installed skill checks all three [managed forms](./SKILL.md#inventory). It offers to add missing forms and shows a diff before replacing an unmanaged counterpart. You can decline and still file the issue. The active repository form takes precedence, even when a newer copy is available. If no local or inherited form applies and intake allows it, the skill uses a bundled form to draft the issue.

Ask to seed forms later or refresh managed copies while preserving compatible edits. The chooser stays under your control and is offered only if missing and a usable form will be available.

| File                                 | Purpose                      | Management               |
| ------------------------------------ | ---------------------------- | ------------------------ |
| `.github/ISSUE_TEMPLATE/bug.yml`     | Report a defect.             | Canon-managed            |
| `.github/ISSUE_TEMPLATE/config.yml`  | Disable blank issues.        | Repository-owned starter |
| `.github/ISSUE_TEMPLATE/feature.yml` | Request a capability.        | Canon-managed            |
| `.github/ISSUE_TEMPLATE/task.yml`    | Describe a specific outcome. | Canon-managed            |

<a id="from-github"></a>

## Direct invocation

In a compatible [Usage](#usage) prompt, replace only `$tanaab-task-author` with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/task-author/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

The agent needs read access to the source. If you’re using a branch or release other than `main`, copy the URL of [SKILL.md](./SKILL.md) from that revision instead.

### Limitations

Use the issue preview prompts with a readable form and the supporting facts. A URL alone cannot supply GitHub access. Seeding and refreshing forms require the installed distribution.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
