---
name: tanaab-github-action-advisor
description: Tanaab-based guidance for building GitHub Actions, their metadata, committed runtime, smoke tests, and release refs.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - code
  openclaw:
    emoji: '⚡'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/github-action-advisor
---

# GitHub Action Advisor

## Workflow

1. Before making the requested change, read `contributors/github-action.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/github-action.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/github-action.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing GitHub Actions. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/github-action.md` before changing GitHub Actions. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- `$tanaab-github-workflow-advisor` for designing GitHub Actions triggers, permissions, jobs, validation gates, and reusable workflows.
- `$tanaab-javascript-advisor` for implementing JavaScript, TypeScript, and Bun modules and maintaining workspace, lint, formatting, and type-check baselines.
- `$tanaab-readme-advisor` for writing repository READMEs and companion guides around the primary user journey.

## Preferred Tools

- **Tanaab Actions 1.x — [setup-bun](https://github.com/tanaabased/actions/blob/main/setup-bun/README.md) and [publish-repo](https://github.com/tanaabased/actions/blob/main/publish-repo/README.md):** Prefer for smoke-workflow runtime setup and release-time repository publication. Retain action-local `uses: ./` smoke coverage; a repository-tag release does not imply npm publication. Use direct upstream setup when the shared wrapper cannot express required inputs.

## Review Criteria

For [Preferred Tools](#preferred-tools), apply the [shared adoption and version-freshness assessment](./standards.old/review-standard.md#preferred-tool-assessment).

- **Inspect:** Inventory `action.yml`, JavaScript or TypeScript source, generated `dist/`, the action README contract, smoke coverage, and action-local release wiring.
- **Compare:** Compare runtime setup and repository publication with [Preferred Tools](#preferred-tools), preserving action smoke behavior and moving-tag policy. Reconcile metadata, source, generated `dist/`, documentation, tests, and action-local workflow claims; identify duplicated logic, overloaded entrypoints, misplaced product wiring, and stale artifacts against local action conventions.
- **Recommend:** Keep aligned runtime output; deduplicate or consolidate repeated contracts; extract testable units; move misplaced action-owned material; split only genuinely independent actions; and tighten or remove stale surfaces without creating unrelated workflow work.

## Bundled Resources

- [./references/javascript-action-conventions.md](./references/javascript-action-conventions.md): local product-surface rules for Bun-backed actions authored in JavaScript or TypeScript
- [./references/action-input-helper-tests.md](./references/action-input-helper-tests.md): local pattern for focused GitHub Action input-helper tests
- [./references/bun-javascript-action-smoke-workflow-example.yml.md](./references/bun-javascript-action-smoke-workflow-example.yml.md): starter workflow for `uses: ./` smoke coverage
- [./references/bun-javascript-action-release-workflow-example.yml.md](./references/bun-javascript-action-release-workflow-example.yml.md): starter `release.yml` for action artifact and repository publication
- [./templates/get-inputs.spec.js](./templates/get-inputs.spec.js): starter Mocha spec for a focused action input helper
- [./references/release-destinations.md](./references/release-destinations.md): shared product-surface-to-release-destination routing
- [./guides.old/docs-readme-guide.md](./guides.old/docs-readme-guide.md): GitHub Action README mode rules
- [./standards.old/code-stack-preferences.md](./standards.old/code-stack-preferences.md): Bun-first runtime and action repo defaults
- [./guides.old/docs-inline-code-and-api.md](./guides.old/docs-inline-code-and-api.md): sparse inline-comment and public-contract doc guidance for action runtime code
- [./guides.old/code-javascript-guide.md#modules-and-functions](./guides.old/code-javascript-guide.md#modules-and-functions): shared helper-shape defaults when action runtime code is in scope
