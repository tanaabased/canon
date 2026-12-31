<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🔎 Project Review</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Project Review icon" width="180" />
</p>

<p align="center">
  Catch conflicts that look fine in isolation, like a working command and a README that tells users to run it with the wrong flags.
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

Project Review checks a project’s repository or selected paths with the [project checklist](./references/project-review.md) and the available Canon advisors. It reports findings in chat and leaves the checkout unchanged. Ordinary reviews recommend Canon improvements. Add `enforce` to check every applicable requirement in scope and see adoption gaps by group.

- [Narrow the review](./SKILL.md#select-advisors) to a subject, a directory or named advisors.
- [Review a single concern](./SKILL.md#individual-review) using the selected advisor’s own checks.
- [Identify coverage gaps](./SKILL.md#check-coverage) and see which checks need an advisor or access to more evidence.
- [Compare related work](./SKILL.md#collective-review) to find contradictions and decide where to fix them.
- [See sample reports](./examples/cards.md) for findings and incomplete coverage. Ask for every check to see the evidence by group. Ask for passing advisor cards when you need those details too.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or use [direct invocation](#direct-invocation). Open the checkout you want to inspect. The agent needs access to the files and the advisors you select.

Try one request at a time. Replace the sample directory and advisor names as needed.

```text
# compare documentation across the repository
Use $tanaab-project-review to review this repository with the documentation advisors. Show conflicts and coverage gaps.

# check test adoption without changing the project
Use $tanaab-project-review with enforce to check the testing group. Show which Canon requirements we still need to adopt.

# see which tests the available advisors can assess
Use $tanaab-project-review to review the export tests for lost rows. Show any checks the advisors could not perform.

# check a single component
Use $tanaab-project-review to check export/ with README Advisor only.

# check an action against its documented usage
Use $tanaab-project-review to compare export/ with GitHub Action Advisor and README Advisor. Which examples would fail?

# follow a behavior through its implementation and tests
Use $tanaab-project-review to check the export action and its tests with GitHub Action Advisor and README Advisor. Which tests would catch a row order that contradicts the README?
```

## Direct invocation

Replace only `$tanaab-project-review` in a [Usage](#usage) prompt with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/project-review/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

For another revision, use the URL of [SKILL.md](./SKILL.md) at that revision. Give the agent read access to the target and identify the Canon skills directory at the same revision if the advisors aren't installed. If an advisor is unavailable, the report identifies what went unchecked. Other reviews can still run.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
