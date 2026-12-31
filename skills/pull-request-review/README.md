<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🔎 Pull Request Review</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Pull Request Review icon" width="180" />
</p>

<p align="center">
  Find out whether the passing checks cover the change you’re about to approve.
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

Pull Request Review checks the agreed outcome against the code, tests and instructions people and agents will use. It recommends a GitHub verdict in chat. You decide what to submit.

- [Check the evidence](./guides/test-pull-request-review.md#steps) behind a change, including selective tests, documentation and the changelog.
- [Investigate incomplete checks](./guides/test-pull-request-review.md#incomplete-checks) before asking for a rerun.
- [Revisit a review](./guides/test-pull-request-review.md#re-review) when a fix, explanation or new CI result arrives.
- [See example reports](./examples/cards.md) for all three verdicts and a blocked review.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or use [direct invocation](#direct-invocation). Provide the PR URL and read access to its diff, linked issues, reviews and checks. For a partial review, share the evidence you have and specify the question.

Try one request at a time. The review leaves files, labels, checks and GitHub discussions unchanged.

```text
# get a verdict on the current revision
Use $tanaab-pull-request-review to review this PR against its issue and current CI. What still prevents approval?

# check the reader impact
Use $tanaab-pull-request-review to check only the documentation and changelog for this CLI change. What’s missing or unnecessary?

# recheck an earlier finding
Use $tanaab-pull-request-review to revisit this PR after the Windows rerun. Check whether the prior findings still apply.

# draft a formal review
Use $tanaab-pull-request-review to draft a GitHub review with comments on the affected lines.
```

To do the review by hand, follow [Review a pull request](./guides/test-pull-request-review.md).

## Direct invocation

Replace only `$tanaab-pull-request-review` in a [Usage](#usage) prompt with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/pull-request-review/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

For another revision, use the URL of [SKILL.md](./SKILL.md) at that revision. The agent needs read access to both the source and the PR.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
