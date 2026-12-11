---
name: tanaab-openclaw-plugin-advisor
description: Tanaab-based guidance for implementing OpenClaw plugin manifests, SDK registration, commands, package checks, and registry delivery.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - code
  openclaw:
    emoji: '🦞'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/openclaw-plugin-advisor
---

# OpenClaw Plugin Advisor

## Workflow

1. Before making the requested change, read `contributors/openclaw-plugin.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/openclaw-plugin.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/openclaw-plugin.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing OpenClaw plugins. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/openclaw-plugin.md` before changing OpenClaw plugins. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- `$tanaab-javascript-advisor` for implementing JavaScript, TypeScript, and Bun modules and maintaining workspace, lint, formatting, and type-check baselines.
- `$tanaab-npm-release-advisor` for preparing and checking the npm tarball, release channel, trusted publication, and repository synchronization.
- `$tanaab-github-workflow-advisor` for designing GitHub Actions triggers, permissions, jobs, validation gates, and reusable workflows.

## Preferred Tools

- **Tanaab Actions 1.x — [setup-openclaw](https://github.com/tanaabased/actions/blob/main/setup-openclaw/README.md) and [run-leia](https://github.com/tanaabased/actions/blob/main/run-leia/README.md):** Prefer for justified installed-plugin or Gateway scenarios on isolated supported runners. Keep direct unit tests fake-backed; request Agent System, credentials, SSH fixtures, or unattended policy only when the scenario requires them.
- **Tanaab Actions 1.x — [npm-pack](https://github.com/tanaabased/actions/blob/main/npm-pack/README.md) and [publish-clawhub](https://github.com/tanaabased/actions/blob/main/publish-clawhub/README.md):** Prefer for code-plugin artifact packing and ClawHub delivery. The publisher applies to code plugins. Use `$tanaab-npm-release-advisor` for npm delivery.

## Review Criteria

For [Preferred Tools](#preferred-tools), apply the [shared adoption and version-freshness assessment](./standards.old/review-standard.md#preferred-tool-assessment).

Use the shared operation lenses—**keep**, **reconcile**, **deduplicate**, **consolidate/merge**, **split**, **extract**, **move**, **tighten**, and **remove**—only where they fit this plugin surface; do not manufacture changes to satisfy the list.

- **Inspect:** Inventory plugin and package identities, manifest/config contracts, SDK imports and injected runtime calls, plugin trust and installation class, source/runtime entries, registration, plugin-owned commands, runtime modules, documentation, direct tests, operational scenarios, package contents, CI, and npm/ClawHub delivery. Identify external-response assumptions and whether fixtures are observed, deliberately derived, or unsupported.
- **Compare:** Assess [Preferred Tools](#preferred-tools) against isolated runtime setup, existing fixtures, registry destinations, and exact-tarball validation. Reconcile manifest, package, runtime, command tree, human and machine output, docs, tests, built output, and registry metadata. Check each SDK or runtime surface against the pinned installed contract and current official guidance for stability, intended audience, trust requirements, and lifecycle semantics; type visibility alone is insufficient. Identify protected or private calls, repository-owned duplicates of available host primitives, duplicated registration, overloaded entrypoints, command-placement or output drift, stale compatibility, missing artifact proof, and divergent publication artifacts.
- **Recommend:** Apply [Plugin Runtime Contracts](./standards.old/plugin-runtime-contracts.md) to host ownership, bookkeeping gates, and model-supplied binding fields. Keep aligned platform behavior, deduplicate repeated contracts, split overloaded runtime owners, extract testable logic, move misplaced modules or metadata, tighten boundaries, and remove proven stale paths while routing generic baseline work to its owner. Prioritize response captures by consequence, interface-change risk, and expected fidelity gain; adequate coverage is a valid keep finding, without fixtures for every dependency or a new framework.

## Bundled Resources

- `$tanaab-javascript-advisor` for JS/TS implementation and direct tests.
- `$tanaab-javascript-advisor`: Bun, TypeScript, lint, format, package identity, and repository baseline
- `$tanaab-github-workflow-advisor`: independent workflow graph, permission, job, matrix, and reusable-workflow ownership
- `$tanaab-readme-advisor`: repository entry-surface selection and authoring
- [Release destinations](./references/release-destinations.md): shared product-surface-to-release-destination routing
- [JavaScript repo structure](./guides.old/code-javascript-repo-structure.md): owning scopes, role directories, test placement, and hoisting
- [Coding stack preferences](./standards.old/code-stack-preferences.md): Bun-first runtime and npm identity defaults
- [JavaScript function data flow](./guides.old/code-javascript-guide.md#modules-and-functions): function shape and mutation boundaries
- [Inline code and API documentation](./guides.old/docs-inline-code-and-api.md): public-contract and comment guidance
- [Leia Markdown scenarios](./guides.old/test-writing-leia-scenarios.md): conditional end-to-end scenario contract
