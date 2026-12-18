---
name: tanaab-javascript-cli-advisor
description: Tanaab-based guidance for building JavaScript and TypeScript CLI entrypoints, parsers, help, and package artifacts with Bun.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - code
  openclaw:
    emoji: '⌨️'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/javascript-cli-advisor
---

# JavaScript CLI Advisor

## Workflow

1. Before making the requested change, read `contributors/javascript-cli.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/javascript-cli.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/javascript-cli.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing JavaScript CLIs. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/javascript-cli.md` before changing JavaScript CLIs. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- `$tanaab-typescript-function-advisor` for standalone JavaScript or TypeScript helpers.
- `$tanaab-typescript-unit-test-advisor` for isolated helper tests.
- `$tanaab-typescript-module-advisor` for shared module interfaces and dependency direction.
- `$tanaab-javascript-advisor` for Bun workspace and tooling configuration.
- `$tanaab-shell-cli-advisor` for changing Bash and PowerShell commands, wrappers, argument handling, streams, and shell safety.
- `$tanaab-npm-release-advisor` for preparing and checking the npm tarball, release channel, trusted publication, and repository synchronization.

## Preferred Tools

- **[Leia 2.x](https://github.com/lando/leia/blob/main/README.md):** Prefer for observable CLI scenarios; see [Tanaab's usage policy and optional agent-plugin guidance](./old/guides/test-writing-leia-scenarios.md).
- **Tanaab Actions 1.x — [run-leia](https://github.com/tanaabased/actions/blob/main/run-leia/README.md):** Prefer in scenario CI after runtime, dependency, and artifact preparation. It owns temporary state and cleanup, not scenario setup or sandboxing; retain caller behavior that its inputs cannot express.

## Review Criteria

For [Preferred Tools](#preferred-tools), apply the [shared adoption and version-freshness assessment](./old/standards/tool-selection.md#preferred-tool-assessment).

- **Inspect:** Inventory source and shipped entrypoints, their shebangs and runtime contracts, parser, help, version, environment precedence, build output, packaging metadata, scenarios, and observable CLI tests.
- **Compare:** Compare scenario CI with [Preferred Tools](#preferred-tools), preserving artifact targets, shell, retry, stdin, setup, and cleanup behavior. Reconcile source/build runtime selection, parser behavior, help, version, precedence, package metadata, examples, build output, and tests; identify duplicated option logic, overloaded entrypoints, misplaced internals, stale public claims, and scenario packaging drift.
- **Recommend:** Keep aligned behavior; deduplicate or consolidate command contracts; extract parsers and renderers; split overloaded commands only when their public surfaces are distinct; move internal machinery out of the entrypoint; and tighten or remove stale API without widening into general cleanup.

## Bundled Resources

- [./references/bun-cli-template.md](./references/bun-cli-template.md): local notes for the bundled Bun CLI starter
- [./references/repo-agents-lines.md](./references/repo-agents-lines.md): optional copyable repo `AGENTS.md` lines for durable JS/TS CLI policy
- [./templates/bun-cli.js](./templates/bun-cli.js): reusable JavaScript starter for true Bun CLI entrypoints; preserve its contract when adapting it to TypeScript
- [./old/guides/code-cli-style.md](./old/guides/code-cli-style.md): shared CLI help, color, stream, and version rules
- [./old/guides/docs-inline-code-and-api.md](./old/guides/docs-inline-code-and-api.md): sparse inline-comment and public-contract doc guidance for code-bearing surfaces
- [./old/guides/code-javascript-repo-structure.md](./old/guides/code-javascript-repo-structure.md): public `bin/`, internal `scripts/`, `lib/`, `utils/`, scoped `test/`, and hoisting rules
- [./old/standards/code-stack-preferences.md](./old/standards/code-stack-preferences.md): Bun development and consumer runtime contracts
- [./old/guides/test-writing-leia-scenarios.md](./old/guides/test-writing-leia-scenarios.md): shared Leia scenario rules for end-to-end CLI validation
- [./references/ci-leia-pr-workflow-example.yml.md](./references/ci-leia-pr-workflow-example.yml.md): shared workflow example for running packaged CLI scenarios
- [./templates/leia-markdown-example-readme.md](./templates/leia-markdown-example-readme.md): shared starter README for one executable Leia scenario
- [./templates/leia-examples-agents.md](./templates/leia-examples-agents.md): shared starter for examples-level Leia editing policy
