---
standard: work
owner: work
tags: [work, issues]
status: needs-review
version: null
---

# Normalize an incoming task

**STANDARD:** [Work](https://github.com/tanaabased/canon/blob/main/standards/work.md)

## Why

A consistent issue body lets the next person act on the evidence already supplied and see what still needs clarification.

## Rules

- Preserve useful original evidence.
- Treat form responses and arbitrary external headings as intake evidence rather than a pre-normalized task.
- Keep a clear, actionable report intact. Fill missing metadata first. Reshape the body only when doing so clarifies the work or its completion conditions.
- Treat suggested work size and complexity as input. Check the scope and uncertainty before proposing values. Preserve existing native fields unless a reassessment was requested.
- Apply `needs triage` when essential classification or actionability remains unresolved.
- Remove `needs triage` only after the normalized task has a supported kind, actionable scope, and checkable acceptance criteria.

## Applies to

Use this guide for issue forms, agent drafts, or externally submitted tasks that need normalization.

## Examples

For a report that says only “export is broken,” keep the original report and identify the missing behavior and reproduction evidence. If the reporter later supplies a CSV whose last row disappears on export, use that input and the expected row count to write a checkable criterion.

## Verification

Compare the original report with the normalized body. Verify that evidence survived, open questions are visible, and each proposed field or label has support.

## Related material

[Task management contract](https://github.com/tanaabased/canon/blob/main/old/standards/task-management-contract.md) governs task semantics, authorization, publication, and verification.
