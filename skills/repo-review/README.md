<!--
canon-template: readme.md.txt
canon-partials: [readme-skill.md.txt]
-->

<h1 align="center">🔎 Repo Review</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Repo Review icon" width="180" />
</p>

<p align="center">
  Catch conflicts that look fine in isolation, like a working command and a README that tells users to run it with the wrong flags.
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

Repo Review checks a repository or selected paths against the available Canon advisors. It reports findings in chat and leaves the checkout unchanged.

- [Narrow the review](./SKILL.md#select-advisors) to a subject, a directory or named advisors.
- [Review a single concern](./SKILL.md#individual-review) using the selected advisor’s own checks.
- [Inspect architecture or tests](./SKILL.md#direct-review) even when no advisor covers the behavior.
- [Compare related work](./SKILL.md#collective-review) to find contradictions and decide where to fix them.
- [See sample reports](./examples/cards.md) for findings and incomplete coverage.

<!-- canon-partial: readme-skill.md.txt -->

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw. Open the checkout you want to inspect. The agent needs access to the files and the advisors you select.

Try one request at a time. Replace the sample directory and advisor names as needed.

```text
# compare documentation across the repository
Use $tanaab-repo-review to review this repository with the documentation advisors. Show conflicts and coverage gaps.

# inspect the implementation
Use $tanaab-repo-review to trace the export architecture. What happens if writing the file fails?

# assess test coverage
Use $tanaab-repo-review to check which export tests would catch missing rows and which checks overlap.

# check a single component
Use $tanaab-repo-review to check export/ with README Advisor only.

# check an action against its documented usage
Use $tanaab-repo-review to compare export/ with GitHub Action Advisor and README Advisor. Which examples would fail?

# follow a behavior through its implementation and tests
Use $tanaab-repo-review to check the export action and its tests with GitHub Action Advisor and README Advisor. Which tests would catch a row order that contradicts the README?
```

## Direct invocation

Replace only `$tanaab-repo-review` in a [Usage](#usage) prompt with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/repo-review/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

For another revision, use the URL of [SKILL.md](./SKILL.md) at that revision. Give the agent read access to the target and identify the Canon skills directory at the same revision if the advisors aren't installed. Unavailable advisors leave gaps in the report.

<!-- /canon-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
