# Maintaining tasks and planning milestones

Apply the [task management contract](../standards.old/task-management-contract.md) for task semantics, authorization, publication safety, and verification.

## Draft and Create

- Drafting is read-only and does not require a complete GitHub capability set.
- A creation preview includes the complete task and every planned native, fallback, label, relationship, and comment mutation.
- If a canonical native field is unavailable, create safely with the corresponding fallback key rather than mutating organization schema.
- If a requested canonical label definition is absent, report it as unapplied; do not create it opportunistically.

## Revise

Revise the body to represent the current task rather than accumulating an inline changelog. For a material change to outcome, scope, acceptance criteria, constraints, task kind, or execution assumptions:

1. Show the exact semantic diff;
2. Update the current body after authorization; and
3. Post a concise comment summarizing what changed and why.

Minor wording, formatting, or typo corrections do not require a history comment. Never erase earlier comments or claim that previously delivered work satisfied newly added criteria without evidence.

## Normalize

- Preserve useful original evidence.
- Treat form responses and arbitrary external headings as intake evidence rather than a pre-normalized task.
- Move evidence into the canonical shape without manufacturing missing facts or requiring one-to-one heading correspondence.
- Propose metadata and labels only when supported.
- Apply `needs triage` when essential classification or actionability remains unresolved.
- Remove `needs triage` only after the normalized task has a supported kind, actionable scope, and checkable acceptance criteria.

## Decompose

- Inspect one exact canonical parent plus its metadata, comments, linked work, existing sub-issues, dependencies, and repository task candidates before proposing a split.
- Work size `13` requires explicit review and Work size `21` normally recommends decomposition; neither threshold authorizes mutation or supports a milestone reframe by itself.
- Keep every recommendation read-only and return exactly one of keep intact, decompose, or reframe as a project milestone. Leave unsupported classification unresolved.
- Reframe only when non-size task evidence shows an aggregate outcome or timebox that requires task coverage or membership planning. Preserve exact source-task provenance, bounded milestone outcome, scope, completion conditions, constraints, open questions, and the still-unapproved source-task disposition; route milestone creation or revision to Project Milestone Author and begin Project Milestone Planner only after an exact milestone exists.
- A decomposition requires distinct independently completable canonical children, complete non-overlapping parent-criterion coverage, retained source constraints, one shallow acyclic native relationship graph, and an exact digest-gated plan.
- Reuse an existing exact task rather than creating a duplicate. Never move a child from another parent, create depth beyond one, or treat preferred ordering as a dependency.
- Create and verify missing children and relationships in resumable order, then revise the parent into an open outcome rollup without claiming acceptance or completion.
- Preserve partial success and report completed, failed, and remaining operations. Never delete or detach created work to simulate rollback.

## Plan a Project Milestone

- Start from one exact existing milestone plus a bounded evidence manifest; do not search an unbounded backlog or infer a cross-project goal.
- Define traceable completion conditions before selecting work. Distinguish delivered evidence, reusable tasks, missing coverage, uncertainty, and overlap.
- Use observed Priority only as human- or policy-controlled evidence. An optional total Work size limit constrains a supported selection but does not authorize changing task metadata.
- Recommend existing tasks only from their supported current semantics, draft canonical tasks for genuine gaps, and route oversized existing work to Task Decomposer.
- On explicit authorization, invoke Task Author, Task Decomposer when needed, and Project Milestone Author sequentially. Each owner independently re-inspects, plans, digest-gates, writes, and verifies its surface.
- After a failure, preserve verified work, re-inspect, and prepare a fresh remaining proposal. Final membership verification confirms state, not task or milestone completion.

## Fallback Migration

When a canonical native representation becomes available:

1. Inspect the current fallback and native values;
2. Treat a conflicting native value as authoritative and report the conflict;
3. Preview the exact native write and capsule removal;
4. Write and re-read the native value;
5. Remove only the verified fallback key; and
6. Remove the capsule when empty.
