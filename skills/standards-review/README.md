<!--
model-template: readme.md.mtpl.txt
model-template-partials: [readme-skill.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

<h1 align="center">🔎 Standards Review</h1>

<p align="center">
  <img src="./assets/icon-small.svg" alt="Standards Review icon" width="180" />
</p>

<p align="center">
  Find where a shared decision got lost between a standard, a guide and the template people actually use.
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

Standards Review checks Canon’s content against the decisions that apply to it. It reports the evidence and where to make corrections, leaving the checkout unchanged.

- [Select a domain or path](./SKILL.md#select-standards) and keep global standards in the review.
- [Check each standard’s scope](./SKILL.md#check-scope) and see where misplaced instructions belong.
- [Trace a decision](./SKILL.md#individual-review) through a guide, skill or template.
- [Compare consumers](./SKILL.md#collective-review) to find contradictory instructions and missing handoffs.
- [See sample reports](./examples/cards.md) with findings and coverage gaps.

<!-- model-template-partial: readme-skill.md.mtpl.txt -->

## Usage

[Install Canon](https://github.com/tanaabased/canon/blob/main/docs/installation.md) for Codex or OpenClaw, or use [direct invocation](#direct-invocation). Open the Canon checkout you want to review, including its `standards/` directory.

Try one prompt at a time.

```text
# check the complete catalog
Use $tanaab-standards-review to check this Canon checkout against all standards. Show any coverage gaps.

# check the standards themselves
Use $tanaab-standards-review to check only the non-global standards in standards/ against every global standard.

# follow one decision across consumers
Use $tanaab-standards-review to check Work’s completion rules across guides and skills.

# limit the files while keeping global checks
Use $tanaab-standards-review to check skills/task-author/ only. Show which standards apply.

# distinguish maintenance from governance
Use $tanaab-standards-review to check guides owned by docs and tagged standards.
```

## Direct invocation

Replace only `$tanaab-standards-review` in a [Usage](#usage) prompt with the text below. Keep `Use` and `to` in place.

```text
the skill at https://github.com/tanaabased/canon/blob/main/skills/standards-review/SKILL.md (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

For another revision, use the URL of [SKILL.md](./SKILL.md) at that revision. Give the agent access to the checkout and its full standards catalog.

<!-- /model-template-partial -->

## Contributors

<a href="https://github.com/tanaabased/canon/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tanaabased/canon" alt="Contributors" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
