---
author: pirog
created: 2026-12-21
updated: 2026-12-25
impact: high
standard: docs
tags: [contributors, onboarding, templating]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a repository’s `CONTRIBUTING.md`

**🔥 High impact** · By `pirog` · Created 2026-12-21 · Updated 2026-12-25

## Problem

A contributor can follow the installation docs and still have no idea how to run the project from source or submit a change.

## Proposal

A guide and template could help a new contributor install from source, run the project, test a change and submit it for review. Try the path from a clean checkout to identify missing prerequisites and useful troubleshooting.

For repositories with contributor guides, reuse the [Guides section](../templates/contributing-guides.md.mtpl.txt) with `{% include contributing-guides.md.mtpl.txt %}`. Check that contributors can find guidance by task or file and that existing entries survive an update.

## Deliverable

A guide and starter checked by a first-time contributor who can go from a clean checkout to a tested pull request.
