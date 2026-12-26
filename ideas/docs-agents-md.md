---
author: pirog
created: 2026-12-21
updated: 2026-12-25
impact: high
standard: docs
tags: [agents, instructions, templating]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a repository’s `AGENTS.md`

**🔥 High impact** · By `pirog` · Created 2026-12-21 · Updated 2026-12-25

## Problem

When should instructions apply to the whole repo, and when does a component need its own? Unclear boundaries leave agents guessing which guidance to follow.

## Proposal

A guide and template could help maintainers scope instructions to a directory and its descendants.

Include a short pointer to the repository’s [documentation rules](../standards/documentation.md#how-much-to-document) and name the local entry points for users, contributors and agents. Identify where readers look up commands and settings, where worked examples live and which examples Leia runs.

Try the routing on three changes. An internal refactor should leave product docs alone. A new public command should have a first example and discoverable help. A rare setup that takes several steps should keep any essential warning inline and link to a walkthrough in the owning component’s `examples/`. A person should be able to follow it whether or not Leia runs it.

For repositories with contributor guides, reuse the [Making changes section](../templates/agents-guides.md.mtpl.txt) with `{% include agents-guides.md.mtpl.txt %}`. Test both an applicable guide and a task with no matching guide.

## Deliverable

A root starter and a nested example that route all three changes to the right resources. Show what the component inherits and what it overrides.
