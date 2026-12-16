---
name: tanaab-changelog-advisor
description: Write, review or normalize unreleased CHANGELOG.md entries against a change, pull request or release history.
license: MIT
metadata:
  type: advisor
  org: tanaab
  standard: docs
  owner: docs
  tags: [docs, changelog]
  status: needs-review
  openclaw:
    emoji: '🦉'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/changelog-advisor
---

# Changelog Advisor

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Workflow

If `contributors/changelog.md` exists in the target repository, select it instead of the bundled guide. If absent, offer adoption only during a non-preview write with an installed skill and its built portable copy. Continue if declined. When invoked from GitHub or unbuilt source, use the available guidance without offering, seeding or refreshing a copy.

1. Read the selected guide in full. If none was selected, read [Write a changelog entry](./guides/changelog.md). Stop if the selected guide cannot be read.
2. For `review` or `normalize`, follow the linked instructions above. For `write`, follow the guide and verify the result. In `preview`, show the proposed changes and stop before writing.

## Search criteria

Find the unreleased section of the target project's `CHANGELOG.md`. Match entries to the requested change, pull request or release range. Check for missing entries and duplicates. Include released entries as review targets only for an explicit correction to history.

## Review

1. Read the full guidance for each selected concern. Within the requested scope, use the search criteria to find matches and identify required items that are missing. Report what you inspected and any gaps in coverage.
2. Check each match against **Why** and **Rules**. Compare it with **Examples** and **Violations**. Account for exceptions, caveats and local decisions. Run only read-only verification.
3. When several artifacts or concerns are in scope, compare them after reviewing each one. Look for duplication, conflicting guidance, gaps and unclear ownership. Recommend consolidation only when it preserves distinct behavior.
4. Give evidence, impact and a suggested correction for each finding. Separate demonstrated problems from preferences. Leave the target unchanged.

## Normalize

Run [Review](#review) first. Resolve unclear choices before editing. In `preview`, show the proposed corrections and stop. Otherwise apply only authorized corrections, verify the result and report any remaining findings or checks you couldn't run.

## Adopt the guide

On request or acceptance, copy the installed skill's complete `portable/changelog.md` into the missing contributor path. If the artifact is unavailable, skip adoption and explain why. Preserve existing content. Link the guide from `CONTRIBUTING.md` with the source release or commit. Add a direct read instruction to `AGENTS.md`. Reuse matching entries and create missing root files as needed.

## Update the guide

On request, compare the recorded baseline, local guide and installed portable copy. If the portable copy is unavailable, skip the refresh. Preserve local decisions. Surface conflicts or a missing baseline before overwriting changes. Reconcile links and version after applying agreed updates. Leave an aligned repository untouched.

## Related skills

- `$tanaab-release-author` for checking release readiness and preparing a release draft.
