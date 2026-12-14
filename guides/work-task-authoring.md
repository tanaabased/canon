---
standard: work
owner: work
tags: [work, issues]
status: needs-review
version: null
---

# Draft or revise a task

**STANDARD:** [Work](https://github.com/tanaabased/canon/blob/main/standards/work.md)

## Why

The issue gives implementers and reviewers one current statement of what the work should deliver.

## Rules

- Drafting is read-only and does not require a complete GitHub capability set.
- A creation preview includes the complete task and every planned native, fallback, label, relationship, and comment mutation.
- If a canonical native field is unavailable, create safely with the corresponding fallback key rather than mutating organization schema.
- If a requested canonical label definition is absent, report it as unapplied; do not create it opportunistically.

### Revise a task

Revise the body to represent the current task rather than accumulating an inline changelog. For a material change to outcome, scope, acceptance criteria, constraints, task kind, or execution assumptions:

1. Show the exact semantic diff;
2. Update the current body after authorization; and
3. Post a concise comment summarizing what changed and why.

Minor wording, formatting, or typo corrections do not require a history comment. Never erase earlier comments or claim that previously delivered work satisfied newly added criteria without evidence.

## Applies to

Use this guide when drafting, creating, or revising a GitHub task.

## Examples

A task to consolidate health checks might start with the following body.

```markdown
## Context

Maintainers run the same checks separately to learn whether a repository is healthy. Provide one summary of the existing check results.

## Acceptance criteria

- [ ] One summary reports the result of each existing check.
```

## Verification

After an authorized write, re-read the issue and its managed metadata. Check that the current body, fields, and any revision comment match the preview.

## Related material

[Task management contract](https://github.com/tanaabased/canon/blob/main/old/standards/task-management-contract.md) governs task semantics, authorization, publication, and verification.
