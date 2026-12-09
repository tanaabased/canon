---
name: tanaab-changelog-advisor
description: Tanaab-based guidance for writing and verifying unreleased changelog entries against release history.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - docs
  openclaw:
    emoji: '🗒️'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/changelog-advisor
---

# Changelog Advisor

## Workflow

1. Before making the requested change, read `contributors/changelog.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/changelog.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/changelog.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing changelog entries. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/changelog.md` before changing changelog entries. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- `$tanaab-release-author` for checking release readiness and preparing the release draft.

## Review Criteria

- **Inspect:** Inventory the changelog, its leading unreleased block, the relevant tag or commit evidence, and the preserved release history.
- **Compare:** Reconcile the unreleased heading and bullets with tag or commit evidence, then identify contradictions, duplicate or fragmented entries, weak ordering, missing links, omitted component identities, unformatted machine names or versions, and low-signal content against the changelog canon.
- **Recommend:** Keep evidence-backed entries; correct contradictions; deduplicate or consolidate related bullets; split overloaded bullets; move entries into justified subsections; and tighten or remove low-signal wording without manufacturing changes.

## Bundled Resources

- [./standards/docs-changelog-format-and-examples.md](./standards/docs-changelog-format-and-examples.md): exact `prepare-release` unreleased heading and canonical bullet examples
