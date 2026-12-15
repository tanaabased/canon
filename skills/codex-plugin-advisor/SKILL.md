---
name: tanaab-codex-plugin-advisor
description: Tanaab-based guidance for creating, packaging, and verifying Codex plugins and migrating archive installs to npm.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - code
  openclaw:
    emoji: '🔌'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/codex-plugin-advisor
---

# Codex Plugin Advisor

## Workflow

1. Before making the requested change, read `contributors/codex-plugin.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/codex-plugin.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/codex-plugin.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing Codex plugins. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/codex-plugin.md` before changing Codex plugins. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- `$tanaab-skill-advisor` for creating and validating bundled skills.
- `$tanaab-npm-release-advisor` for preparing and checking the npm tarball, release channel, trusted publication, and repository synchronization.
- `$tanaab-github-workflow-advisor` for designing GitHub Actions triggers, permissions, jobs, validation gates, and reusable workflows.

## Preferred Tools

- **[Codex Tools 1.0.2+](https://github.com/tanaabased/codex-tools/blob/main/PLUGINS.md):** Prefer this complementary project for setup, maintenance, local/npm installation, inspection, and cache refresh. It provisions a verified Codex CLI; follow its [runtime requirements](https://github.com/tanaabased/codex-tools/blob/main/CLI.md) instead of prescribing a separate CLI version. Verify manifest compatibility and preserve supported native-host alternatives. Do not require consumers to install this development tool merely to use a plugin.
- **[validate-codex-plugin 1.x](https://github.com/tanaabased/actions/blob/main/validate-codex-plugin/README.md):** Prefer generic ingestion checks on the extracted package; retain product-specific runtime and resource checks.
- **[npm-pack](https://github.com/tanaabased/actions/blob/main/npm-pack/README.md) and [publish-npm](https://github.com/tanaabased/actions/blob/main/publish-npm/README.md), 1.x:** Prefer the tested-tarball publication path in npm Release Advisor. Reserve archive delivery for a named consumer requirement, such as offline distribution; do not add a second publisher by habit.

## Review Criteria

For [Preferred Tools](#preferred-tools), apply the [shared adoption and version-freshness assessment](./old/standards/review-standard.md#preferred-tool-assessment).

- **Inspect:** Read manifests, npm file selection, resource imports, install/upgrade instructions, and archive/npm release jobs without changing the repository or installed state.
- **Compare:** Assess [Preferred Tools](#preferred-tools), host support, and migration cost. Check extracted-package usability, materialized resources, version agreement, cache upgrade coverage, native skill discovery, hook boundaries where owned, and whether archive publication serves a real consumer. For runtime surfaces, apply [Plugin Runtime Contracts](./old/standards/plugin-runtime-contracts.md) to duplicated host behavior, bookkeeping gates, and model-supplied binding fields.
- **Recommend:** Reconcile conflicting install paths, repair missing runtime resources, and replace redundant archive jobs with the existing npm lifecycle when parity is demonstrable. Keep justified exceptions and aligned implementations.

## Bundled Resources

- [./references/release-destinations.md](./references/release-destinations.md): package identity and destination defaults
- [./references/release-bun-npm-workflow-example.yml.md](./references/release-bun-npm-workflow-example.yml.md): shared npm publication workflow
