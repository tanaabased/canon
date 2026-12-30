---
author: pirog
created: 2026-12-10
updated: 2026-12-30
impact: high
standard: code
tags: [cli, typescript, tooling, kit]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# CLI Kit

**🔥 High impact** · By `pirog` · Created 2026-12-10 · Updated 2026-12-30

## Problem

Our commands reimplement parsing, output and help. The same flags can produce different results across starters. A change to a default can also leave the terminal and published manual disagreeing.

## Proposal

Build `@tanaab/clikit` as a standalone project implementing the [shared CLI conventions](../guides/code-cli-output.md). Let authors opt into only the capabilities they need. Commands own their verbs, input definitions, examples, effects and exit behavior.

### Levels

| Level                 | Target                   | Capabilities                                                                                                                                                                            |
| --------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 · Single command    | Bun, Bash and PowerShell | Options, environment overrides, defaults, `--auto`, debug, version, progressive help and human and machine output. Ship self-contained shell starters with native switches and streams. |
| 2 · Multiple commands | Bun                      | Add command files, global and local options, aliases, nested routes, plugin contributions and lazy handler loading.                                                                     |
| 3 · Application       | Bun                      | Add configuration discovery, layering, validation and injection into the CLI, the application it wraps or both. The application owns its schema and business rules.                     |

Keep the path from defining a command to writing its `run` function short. Default to Tanaab’s theme. Allow overrides for individual colors or an entire theme without changing how handlers express actions, targets and status. Compare [Canon](../lib/bun-cli-support.js), [Agent System](https://github.com/tanaabased/openclaw-agent-system/blob/main/cli/output.ts) and [Codex Tools](https://github.com/tanaabased/codex-tools/blob/main/cli/presentation.ts) on empty `NO_COLOR`, pipes and JSON.

For Bun, evaluate [core-next’s debug wrapper](https://github.com/lando/core-next/blob/main/_new/lib/debug.js) for managing lowercase namespaces. Respect explicit off and runner debugging. Keep shell debugging boolean and use native PowerShell diagnostics.

### Distribution

Make [distribution](../guides/code-typescript-cli.md#distribution) independent of the CLI level. Build a Node or Bun script or a standalone executable from one TypeScript entrypoint. Keep the Bun source runnable throughout development. Let `npm` generate Windows launchers.

Aim for direct downloads of compiled executables, including signed and notarized macOS builds. Keep signing and notarization in the release workflow.

### Self-documenting commands

Borrow [Git’s short usage](https://git-scm.com/docs/gitcli) and [full reference](https://git-scm.com/docs/git-help). At each command, `-h` shows quick usage and `--help` gives the full local reference, including immediate children. A bare multi-command tool shows quick usage. Avoid a `help` subcommand. Keep help available offline before initialization, prompts or credentials.

Use the [CLI help layout](../guides/code-cli-output.md#help-output) for both views. Record the preferred invocation, equivalent input forms and the outcome and flags of each distinct operation. Keep descriptions, accepted values, defaults, environment mappings, examples and caveats with command definitions. Expose a build-time renderer, for example `renderMarkdown(cli)` from `@tanaab/clikit/docs`. Generate plain Markdown directly for a [companion reference](../guides/docs-readme.md#link-commands-and-settings) or [VitePress](../guides/docs-vitepress.md). Leave navigation and site presentation to the site. Exclude terminal styling, wrapping and local values. Until then, use the installed full help and the [CLI partial](../templates/readme-companion-cli.md.mtpl.txt) to maintain references.

### Startup and configuration

For level 2 and above, measure startup before adding a cache. Prefer a build-time manifest for known commands. For dynamic plugins, evaluate [Lando’s task cache](https://github.com/lando/core-next/blob/main/hooks/lando-generate-tasks-cache.js). Cache routing, discovery and help metadata with module paths. Import only the selected handler. Check plugin changes, cold starts and the tradeoff of refreshing after a run.

For level 3, compare [devtool’s configuration sources](https://github.com/tanaabased/devtool/blob/main/lib/config.ts) and per-revision resolution with Lando’s application configuration. Keep configuration resolution independent of command discovery.

## Deliverable

Pilot level 1 in two commands. Remove duplicate helpers, compare output with and without color and exercise unattended runs across all three starters. Change a port default once and verify both help views and the generated manual. Then try an external command and a layered application in Bun. Check that `--port` wins over `PORT`, configuration and defaults in that order.
