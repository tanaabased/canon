---
author: pirog
created: 2026-12-21
updated: 2026-12-27
impact: high
standard: docs
tags: [onboarding, templating]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a repository’s `CONTRIBUTING.md`

**🔥 High impact** · By `pirog` · Created 2026-12-21 · Updated 2026-12-27

## Problem

A contributor can follow the installation docs and still have no idea how to run the project from source or submit a change.

## Proposal

A guide and template could help a new contributor install from source, run the project, test a change and submit it for review. Try the path from a clean checkout to identify missing prerequisites and useful troubleshooting.

Walk contributors through a change from issue to review.

- **File an issue.** Search the owning repository for duplicates. Add evidence to an existing report or choose the closest form. Describe one outcome, remove private details and use the private security channel for vulnerabilities.
- **Link the change.** Read the issue and discussion, resolve open decisions and agree on how to verify the outcome. Follow the [commit convention](../guides/work-commit-subject.md) and open a draft pull request. Use `Closes #42` for the default branch. For other targets, use `Refs #42`, link the issue manually and confirm closure after merge.
- **Show what changed.** Describe the outcome for the reporter and match each acceptance criterion to shareable evidence. For bugs, show the [failing and passing runs](../standards/testing.md#design), the environment and any approved test exception. Flag failures, deviations and unfinished work early. Request review when the evidence is ready. Check [completion](../standards/work.md#completion) after merge or after verifying work outside the repository.

For repositories with contributor guides, reuse the [Guides section](../templates/contributing-guides.md.mtpl.txt) with `{% include contributing-guides.md.mtpl.txt %}`. Check that contributors can find guidance by task or file and that existing entries survive an update.

## Deliverable

A contributor documentation advisor, guide and `CONTRIBUTING.md` starter checked by a first-time contributor who can go from a clean checkout to a tested pull request.
