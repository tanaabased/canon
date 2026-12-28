---
author: pirog
created: 2026-10-28
updated: 2026-12-28
impact: medium
standard: ci
tags: [ci, test, pull-requests]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Selective Testing Advisor

**🟡 Medium impact** · By `pirog` · Created 2026-10-28 · Updated 2026-12-28

## Problem

Running every expensive test on every pull request can waste time. Splitting a fast suite can cost more than it saves. Maintainers need a way to tell the difference and check that a migration preserves coverage.

## Proposal

Adapt [TEMENOS’s migration planner](https://github.com/tanaabased/temenos/tree/main/skills/pr-labeling-migration-plan) for Canon. Use the project’s timings and module boundaries to decide which suites to keep together. Show how to map expensive tests to PR labels, verify the selected files and fall back to a full run when coverage is uncertain.

## Deliverable

A [Selective Testing Advisor](../skills/selective-testing-advisor/README.md) and [portable guide](../guides/ci-selective-testing.md) in [Canon #144](https://github.com/tanaabased/canon/issues/144). Check that they can recommend keeping a fast suite intact, plan a component or Leia migration and catch a stale selection after a push. Choosing and applying labels on individual PRs stays with the reviewer.
