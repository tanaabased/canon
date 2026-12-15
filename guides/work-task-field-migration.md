---
standard: work
owner: work
tags: [work, issues]
status: needs-review
version: null
---

# Migrate a fallback task field

**STANDARD:** [Work](https://github.com/tanaabased/canon/blob/main/standards/work.md)

## Why

Verifying a native field before removing its fallback preserves task metadata during migration.

## Rules

Keep the native value when it conflicts with the fallback. Report the conflict and preserve unrelated fields, body content, and discussion.

## Steps

When a canonical native representation becomes available:

1. Inspect the current fallback and native values;
2. Treat a conflicting native value as authoritative and report the conflict;
3. Preview the exact native write and capsule removal;
4. Write and re-read the native value;
5. Remove only the verified fallback key; and
6. Remove the capsule when empty.

## Applies to

Use this guide when metadata in an issue body can move into a newly available native GitHub field.

## Examples

An issue stores Complexity `Medium` and Impact `High` in its fallback capsule. If both native fields become available and are unset, preview the writes, set and re-read each field, then remove its verified key. If only Complexity moves, keep Impact in the capsule.

## Verification

Read back the native fields and issue body. Each removed key should have its verified native value, and any remaining fallback keys should still be present.

## Related material

[Task management contract](https://github.com/tanaabased/canon/blob/main/old/standards/task-management-contract.md) governs task semantics, authorization, publication, and verification.
