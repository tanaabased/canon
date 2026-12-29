---
standard: work
owner: work
tags: [work, issues, planning]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Split an issue into sub-issues

**STANDARD:** [Work](../standards/work.md)

## Why

Keep one issue responsible for the outcome while giving people smaller pieces they can own and verify independently.

## Steps

1. Read the issue, its discussion, linked work and existing relationships. Identify the outcome, completion conditions and constraints in the author's own words. Look for answers in prose and custom questions as well as checklists. Keep unrelated checklists separate.
2. Decide whether splitting helps. Consider effort, complexity, coordination and whether each piece has a useful result. Keep a single outcome intact when the proposed pieces only describe steps in one fix. Consider a milestone for a release or timebox spanning separate outcomes.
3. Search for existing issues that deliver each piece. Check their scope, progress, parent and children before proposing reuse. Resolve ambiguous matches. For each gap, choose an available repository form and issue type that fit the work.
4. Map each completion condition to a child or a check retained on the parent. Give each child a clear result, smaller scope and the constraints it needs. Keep completed work visible. Resolve gaps and overlapping responsibilities.
5. [Check issue dependencies](./work-issue-dependencies.md) across existing and proposed work. Show the children to reuse or create, any parent edits and the required links. Stop here for a plan.
6. For an agreed split, create only missing issues using the selected forms. On the parent, add each verified issue as a sub-issue under **Relationships**. Record the agreed dependencies and make any necessary parent edits last.

## Rules

- Any issue type can be a parent. Review Work size 13 explicitly and normally split size 21, especially at High complexity. Size alone never authorizes a split.
- Keep one level of children. Check the parent of every candidate, including the issue you want to split. Never move an issue from another parent or nest an existing group. Keep the parent open and preserve its evidence, assignee and milestone. Use GitHub’s sub-issue list instead of copying it into the body.

## Examples

Finance needs a draft cost report and an independent reconciliation. Reuse the issue for preparing the report. Create a task for checking the totals against the invoice, blocked by the draft. Keep approval on the parent and leave the report unsent.

A difficult bug needs investigation and a regression test for one fix. Keep it intact if neither step delivers a useful outcome on its own.

## Verification

Reopen the parent and each child. Confirm membership in both directions, one level of work, coverage of every completion condition, preserved constraints and the [dependency checks](./work-issue-dependencies.md#verification). If a write was interrupted, reconcile saved issues and links before resuming. Leave verified work in place.

## Related material

- To plan a milestone across independently useful issues, see [Plan and create a GitHub milestone](https://github.com/tanaabased/canon/blob/main/guides/work-milestone-authoring.md).
- To inspect issue definitions or align supported fields and labels, see [Set up a GitHub project repository](https://github.com/tanaabased/canon/blob/main/guides/work-project-authoring.md).
