---
standard: skill
owner: skill
tags: [skill, discovery, adoption]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
-->

# Choose a skill type

**STANDARD:** [Skills](../standards/skills.md)

## Why

A skill saves you from explaining the same job to an agent every time. Choose the type by what callers expect the skill to do, then follow that guide for the skill and its companion files.

## Rules

| Type ID        | Guide                                                      | Template                                             | Choose it when the agent should                                                         |
| -------------- | ---------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 🦉 `advisor`   | [Write an advisor skill](./skill-advisor-authoring.md)     | [SKILL.md](../templates/skill-advisor.md.mtpl.txt)   | Apply a guide to writing, reviewing or correcting one kind of artifact.                 |
| 🤖 `operation` | [Write an operation skill](./skill-operation-authoring.md) | [SKILL.md](../templates/skill-operation.md.mtpl.txt) | Deliver a specific result for a target, such as filing or summarizing an issue.         |
| 🔎 `review`    | [Write a review skill](./skill-review-authoring.md)        | [SKILL.md](../templates/skill-review.md.mtpl.txt)    | Investigate a question with its own method or combine findings across several concerns. |
| 🧩 `generic`   | [Write a generic skill](./skill-generic-authoring.md)      | [SKILL.md](../templates/skill-generic.md.mtpl.txt)   | Provide another reusable behavior, such as adopting a voice during a conversation.      |

## Examples

To check a changelog entry against its guide, use the `review` mode of the changelog advisor. Checking whether the changelog, release notes and published package agree calls for a `review`. Publishing the release is an `operation`.
