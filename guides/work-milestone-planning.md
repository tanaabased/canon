---
standard: work
owner: work
tags: [work, issues, milestones]
status: needs-review
version: null
---

# Plan a project milestone

**STANDARD:** [Work](https://github.com/tanaabased/canon/blob/main/standards/work.md)

## Why

Explicit completion conditions expose gaps and duplicates before work is assigned to a milestone.

## Rules

- Start from one exact existing milestone plus a bounded evidence manifest; do not search an unbounded backlog or infer a cross-project goal.
- Define traceable completion conditions before selecting work. Distinguish delivered evidence, reusable tasks, missing coverage, uncertainty, and overlap.
- Use observed Priority only as human- or policy-controlled evidence. An optional total Work size limit constrains a supported selection but does not authorize changing task metadata.
- Recommend existing tasks only from their supported current semantics, draft canonical tasks for genuine gaps, and route oversized existing work to Task Decomposer.
- On explicit authorization, invoke Task Author, Task Decomposer when needed, and Project Milestone Author sequentially. Each owner independently re-inspects, plans, digest-gates, writes, and verifies its surface.
- After a failure, preserve verified work, re-inspect, and prepare a fresh remaining proposal. Final membership verification confirms state, not task or milestone completion.

## Applies to

Use this guide when selecting work for a specific existing project milestone.

## Examples

A milestone requires CSV and JSON export. If a merged PR already delivered CSV and an open issue covers JSON, record the PR as delivery evidence and recommend the existing JSON issue. A new CSV task would duplicate delivered work.

## Verification

Re-read milestone membership after approved changes. Check each completion condition against the evidence and identify any outstanding delivery.

## Related material

[Task management contract](https://github.com/tanaabased/canon/blob/main/standards.old/task-management-contract.md) governs task semantics, authorization, publication, and verification.
