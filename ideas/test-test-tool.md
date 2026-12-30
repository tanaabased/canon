---
author: pirog
created: 2026-12-29
updated: 2026-12-29
impact: low
standard: test
tags: [test, agents]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Test Tool

**🌱 Low impact** · By `pirog` · Created 2026-12-29 · Updated 2026-12-29

## Problem

[Leia](https://github.com/lando/leia) can run every command in an example successfully even when a reader can’t follow the instructions. CI might supply an undocumented prerequisite or the example might never demonstrate the result it promises.

## Proposal

Keep deterministic Leia runs. Try an optional mode where a model follows the same README from the example directory, records what it tried and shows evidence for the promised result. Give it a disposable environment and only the access approved for the example. Report missing steps and blocked actions instead of silently filling gaps or overriding a failed check.

## Deliverable

Compare both modes on a working example, one with a missing prerequisite and one with a misleading assertion. Repeat the runs to see which problems the model catches reliably and what the extra time and cost buy us.

## Open questions

Can we build this on Leia’s existing interface? Consider a fork called Test Tool only if the experiment demonstrates a need for changes to the runner.
