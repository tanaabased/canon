---
name: tanaab-javascript-advisor
description: Tanaab-based guidance for implementing JavaScript, TypeScript, and Bun modules and maintaining workspace, lint, formatting, and type-check baselines.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - code
  openclaw:
    emoji: '🟨'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/javascript-advisor
---

# JavaScript Advisor

## Workflow

1. Before making the requested change, read `contributors/javascript.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/javascript.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/javascript.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing JavaScript and TypeScript. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/javascript.md` before changing JavaScript and TypeScript. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- `$tanaab-javascript-cli-advisor` for building JavaScript and TypeScript CLI entrypoints, parsers, help, and package artifacts with Bun.
- `$tanaab-vue-advisor` for changing Vue 3 components, their behavior tests, playgrounds, and library exports.
- `$tanaab-npm-release-advisor` for preparing and checking the npm tarball, release channel, trusted publication, and repository synchronization.
- `$tanaab-github-workflow-advisor` for designing GitHub Actions triggers, permissions, jobs, validation gates, and reusable workflows.

## Preferred Tools

- **[@tanaab/merge 1.x](https://github.com/tanaabased/merge/blob/main/README.md):** Prefer for deep object merging that needs explicit array strategies, on supported Bun or Node runtimes. It mutates its target, and `replace` merges arrays by index rather than replacing the whole array; preserve existing semantics and avoid adding a dependency for shallow composition.
- **Tanaab Actions 1.x — [setup-bun](https://github.com/tanaabased/actions/blob/main/setup-bun/README.md) and [setup-node](https://github.com/tanaabased/actions/blob/main/setup-node/README.md):** Select runtimes through [Test Runtimes](./standards/code-stack-preferences.md#test-runtimes). Keep dependency installation and test commands in the caller.

## Review Criteria

- **Inspect:** Inspect owning scopes, entrypoints, libraries, utilities, types, imports, workspace manifests, tests, dependencies, scripts, and Bun metadata.
- **Compare:** Check behavior, module boundaries, merge semantics, test placement, and the applicable lint, format, and TypeScript layers against the adopted guide.
- **Recommend:** Preserve cohesive owners and justified flat layouts. Tighten a boundary, extract a helper, or remove dead code when the evidence warrants it. Refresh lockfiles from their owning manifests.

## Bundled Resources

- [./references/release-destinations.md](./references/release-destinations.md): shared product-surface-to-release-destination routing
- [./standards/code-stack-preferences.md](./standards/code-stack-preferences.md): Bun-first JavaScript and TypeScript runtime defaults
- [./standards/docs-inline-code-and-api.md](./standards/docs-inline-code-and-api.md): sparse inline-comment and public-contract doc guidance for code-bearing surfaces
- [./standards/code-javascript-repo-structure.md](./standards/code-javascript-repo-structure.md): owning scopes plus `bin/`, `lib/`, `scripts/`, `utils/`, `test/`, and hoisting rules
- [./standards/code-javascript-function-data-flow.md](./standards/code-javascript-function-data-flow.md): function shape, mutation discipline, and import grouping
- [./references/javascript-function-tests.md](./references/javascript-function-tests.md): local direct-test defaults for helper-shaped JavaScript and TypeScript code
- [./templates/transform-unit.js](./templates/transform-unit.js): starter shape for pure or mostly pure transformation helpers
- [./templates/async-boundary-unit.js](./templates/async-boundary-unit.js): starter shape for narrow boundary-reading helpers
- [./references/ci-bun-unit-test-workflow-example.yml.md](./references/ci-bun-unit-test-workflow-example.yml.md): starter `.github/workflows/pr-unit-tests.yml` for the canonical direct-test path
- [./references/release-bun-npm-workflow-example.yml.md](./references/release-bun-npm-workflow-example.yml.md): starter `release.yml` for trusted npm publication from a Bun-managed package

- [lint-format-baseline.md](./references/lint-format-baseline.md)
- [bun-workspace-baseline.md](./references/bun-workspace-baseline.md)
- [repo-agents-lines.md](./references/repo-agents-lines.md)
- [eslint.config.js](./templates/eslint.config.js)
- [prettier.config.js](./templates/prettier.config.js)
- [tsconfig.json](./templates/tsconfig.json)
- [typescript-eslint-layer.js](./templates/snippets/typescript-eslint-layer.js)
