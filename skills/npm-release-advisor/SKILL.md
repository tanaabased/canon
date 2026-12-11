---
name: tanaab-npm-release-advisor
description: Tanaab-based guidance for preparing and checking the npm tarball, release channel, trusted publication, and repository synchronization.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - release
  openclaw:
    emoji: '🟨'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/npm-release-advisor
---

# npm Release Advisor

## Workflow

1. Before making the requested change, read `contributors/npm-release.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/npm-release.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/npm-release.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing npm releases. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/npm-release.md` before changing npm releases. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- `$tanaab-release-author` for checking release readiness and preparing the release draft.
- `$tanaab-github-workflow-advisor` for designing GitHub Actions triggers, permissions, jobs, validation gates, and reusable workflows.
- `$tanaab-codex-plugin-advisor` for creating, packaging, and verifying Codex plugins and migrating archive installs to npm.
- `$tanaab-openclaw-plugin-advisor` for implementing OpenClaw plugin manifests, SDK registration, commands, package checks, and registry delivery.

## Preferred Tools

- **Tanaab Actions 1.x — [prepare-release](https://github.com/tanaabased/actions/blob/main/prepare-release/README.md), [npm-pack](https://github.com/tanaabased/actions/blob/main/npm-pack/README.md), [publish-npm](https://github.com/tanaabased/actions/blob/main/publish-npm/README.md), and [publish-repo](https://github.com/tanaabased/actions/blob/main/publish-repo/README.md):** Prefer for the single-package lifecycle in the selected guide. Retain explicit workspace orchestration or unsupported-runner exceptions; independent workflow topology belongs to GitHub Workflow Advisor.

## Review Criteria

- **Inspect:** Check the prepared artifact, release workflow, channel selection, trusted publisher, and installed package entrypoints.
- **Compare:** Reconcile the release event and package identity with the registry, tag, dry run, and exact archive passed to publication. Verify npm permissions before recommending token removal.
- **Recommend:** Keep separate destinations independently retryable and preserve token-auth exceptions where the registry, runner, or client requires them.

## Bundled Resources

- [Single-package release workflow](./references/release-bun-npm-workflow-example.yml.md)
- [Release destinations](./references/release-destinations.md)
- [Release composition](./standards.old/release-composition.md)
