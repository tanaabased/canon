<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🤖 Pull Request Labeler</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Pull Request Labeler icon" width="180" />
</p>

<p align="center">
  Choose the tests that could catch a regression before you spend runner time on the rest.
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

Pull Request Labeler compares the entire diff with the test groups a project already runs. It can [preview the selection](./guides/ci-pull-request-labeling.md#choose-coverage) or [apply the labels](./guides/ci-pull-request-labeling.md#label-order) that start CI. Required checks always apply.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Modes

| Mode      | What it does                                                                                  |
| --------- | --------------------------------------------------------------------------------------------- |
| `preview` | Show the affected tests and proposed label changes without writing.                           |
| `select`  | Create missing definitions, correct authorized colors, update PR labels and check the result. |

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or use [direct invocation](#direct-invocation) to preview a simple workflow. Invoke the skill explicitly. Supply the PR URL and read access to its diff, workflows, labels and checks. The bundled discovery command uses Bun.

Try these independently. Selection requires permission to manage the relevant labels and trigger CI. It can start jobs immediately.

```text
# preview the test groups and proposed changes
Use $tanaab-pull-request-labeler to preview the test selection for this PR.

# check whether a push changed the selection
Use $tanaab-pull-request-labeler to preview the current PR against its previous selection. What changed?

# apply the selection and verify the labels
Use $tanaab-pull-request-labeler to select tests for this PR and apply the labels.
```

To choose the groups yourself, follow [Select tests for a pull request](./guides/ci-pull-request-labeling.md).

## Direct invocation

Replace only `$tanaab-pull-request-labeler` in a [Usage](#usage) prompt with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/pull-request-labeler/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

For another revision, use the URL of [SKILL.md](./SKILL.md) at that revision. The agent needs read access to both the source and the PR.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
