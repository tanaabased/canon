---
name: piro-issue-summary
description: Summarize the scope and blockers in supplied GitHub issue text.
license: MIT
metadata:
  type: generic
  org: pirog
  tags: [work, issues]
  status: needs-review
  openclaw:
    emoji: '🧩'
    homepage: https://example.org/skills/issue-summary
---

<!--
model-template: skill-generic.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Issue Summary

## Modes

| Mode        | Effect                      | Instructions          |
| ----------- | --------------------------- | --------------------- |
| `summarize` | Summarize a supplied issue. | [Workflow](#workflow) |

## Workflow

Read the issue text the user supplied. State the requested outcome and list explicit blockers. If the text names none, say so. Keep the summary in chat.
