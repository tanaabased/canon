---
name: tanaab-shell-cli-advisor
description: Tanaab-based guidance for changing Bash and PowerShell commands, wrappers, argument handling, streams, and shell safety.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - code
  openclaw:
    emoji: '🐚'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/shell-cli-advisor
---

# Shell CLI Advisor

## Workflow

1. Before making the requested change, read `contributors/shell-cli.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/shell-cli.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/shell-cli.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing shell CLIs. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/shell-cli.md` before changing shell CLIs. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- `$tanaab-javascript-cli-advisor` for building JavaScript and TypeScript CLI entrypoints, parsers, help, and package artifacts with Bun.
- `$tanaab-github-workflow-advisor` for designing GitHub Actions triggers, permissions, jobs, validation gates, and reusable workflows.

## Preferred Tools

- **[Leia 2.x](https://github.com/lando/leia/blob/main/README.md):** Prefer for observable CLI scenarios; see [Tanaab's usage policy and optional agent-plugin guidance](./guides.old/test-writing-leia-scenarios.md).
- **Tanaab Actions 1.x — [run-leia](https://github.com/tanaabased/actions/blob/main/run-leia/README.md):** Prefer in scenario CI after runtime, dependency, and artifact preparation. It owns temporary state and cleanup, not scenario setup or sandboxing; retain caller behavior that its inputs cannot express.

## Review Criteria

For [Preferred Tools](#preferred-tools), apply the [shared adoption and version-freshness assessment](./standards.old/review-standard.md#preferred-tool-assessment).

- **Inspect:** Inventory Bash or PowerShell entrypoints, wrappers, help, version, logging, streams, precedence rules, safety guards, Leia scenarios, and their packaging.
- **Compare:** Compare scenario CI with [Preferred Tools](#preferred-tools), preserving artifact targets, shell, retry, stdin, setup, and cleanup behavior. Reconcile implementation, wrappers, help, version, stream behavior, safety claims, and Leia scenarios; identify duplicated branches, overloaded entrypoints, misplaced internals, stale paths, and scenario packaging drift.
- **Recommend:** Keep aligned platform behavior; deduplicate or consolidate repeated branches; split materially different platform paths; extract testable shell units; move internal machinery behind wrappers; tighten safety guards; and remove stale paths without style-only rewrites.

## Bundled Resources

- [./guides.old/code-cli-style.md](./guides.old/code-cli-style.md): shared CLI help, color, logging, and `SCRIPT_VERSION` rules
- [./guides.old/docs-inline-code-and-api.md](./guides.old/docs-inline-code-and-api.md): sparse inline-comment and public-contract doc guidance for code-bearing surfaces
- [./standards.old/code-stack-preferences.md](./standards.old/code-stack-preferences.md): shell-as-exception boundary and Bun-wrapper defaults
- [./references/repo-agents-lines.md](./references/repo-agents-lines.md): optional copyable repo `AGENTS.md` lines for durable shell CLI policy
- [./references/shell-cli-templates.md](./references/shell-cli-templates.md): local notes for the bundled Bash and PowerShell CLI starters
- [./templates/bash-cli.sh](./templates/bash-cli.sh): starter for Bash CLI entrypoints
- [./references/powershell-cli-example.ps1.md](./references/powershell-cli-example.ps1.md): starter for PowerShell CLI entrypoints
- [./guides.old/test-writing-leia-scenarios.md](./guides.old/test-writing-leia-scenarios.md): shared Leia scenario rules for end-to-end shell CLI validation
- [./references/ci-leia-pr-workflow-example.yml.md](./references/ci-leia-pr-workflow-example.yml.md): shared workflow example for running packaged CLI scenarios
- [./templates/leia-markdown-example-readme.md](./templates/leia-markdown-example-readme.md): shared starter README for one executable Leia scenario
- [./templates/leia-examples-agents.md](./templates/leia-examples-agents.md): shared starter for examples-level Leia editing policy
