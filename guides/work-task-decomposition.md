---
standard: work
owner: work
tags: [work, issues, milestones]
status: needs-review
version: null
---

# Decompose a task

**STANDARD:** [Work](https://github.com/tanaabased/canon/blob/main/standards/work.md)

## Why

Splitting helps when each child can deliver an observable result while the parent still accounts for the whole outcome.

## Rules

- Inspect one exact canonical parent plus its metadata, comments, linked work, existing sub-issues, dependencies, and repository task candidates before proposing a split.
- Work size `13` requires explicit review and Work size `21` normally recommends decomposition; neither threshold authorizes mutation or supports a milestone reframe by itself.
- Keep every recommendation read-only and return exactly one of keep intact, decompose, or reframe as a project milestone. Leave unsupported classification unresolved.
- Reframe only when non-size task evidence shows an aggregate outcome or timebox that requires task coverage or membership planning. Preserve exact source-task provenance, bounded milestone outcome, scope, completion conditions, constraints, open questions, and the still-unapproved source-task disposition; route milestone creation or revision to Project Milestone Author and begin Project Milestone Planner only after an exact milestone exists.
- A decomposition requires distinct independently completable canonical children, complete non-overlapping parent-criterion coverage, retained source constraints, one shallow acyclic native relationship graph, and an exact digest-gated plan.
- Reuse an existing exact task rather than creating a duplicate. Never move a child from another parent, create depth beyond one, or treat preferred ordering as a dependency.
- Create and verify missing children and relationships in resumable order, then revise the parent into an open outcome rollup without claiming acceptance or completion.
- Preserve partial success and report completed, failed, and remaining operations. Never delete or detach created work to simulate rollback.

## Applies to

Use this guide when assessing whether one existing task is independently deliverable or needs children or a milestone.

## Examples

A size-`21` issue asks for CSV and JSON export. If each format has independent acceptance criteria and can ship separately, map those criteria to two children. If the issue instead describes a release window spanning several outcomes, assess whether that timebox warrants a milestone.

## Verification

Trace every parent criterion to exactly one child or to the retained task. After approved writes, re-read the issues and relationships before updating the parent.

## Related material

[Task management contract](https://github.com/tanaabased/canon/blob/main/standards.old/task-management-contract.md) governs task semantics, authorization, publication, and verification.
