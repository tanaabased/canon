---
author: pirog
created: 2026-12-10
updated: 2026-12-25
impact: medium
standard: code
tags: [cli, typescript, tooling, kit]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# CLI Kit

**🟡 Medium impact** · By `pirog` · Created 2026-12-10 · Updated 2026-12-25

## Problem

Several CLIs implement the same output rules differently. A change to a flag can also leave terminal help and the published manual disagreeing.

## Proposal

`@tanaab/cli-kit` could give JavaScript and TypeScript command authors a common implementation of Tanaab’s [CLI conventions](../guides/code-cli-output.md). A command could use the kit to write human status messages to the appropriate stream and keep JSON output free of color and status text. Each CLI would still own its verbs, flags, help examples, and exit behavior.

Start with color handling. [Canon’s CLI helpers](../lib/bun-cli-support.js) and [Agent System](https://github.com/tanaabased/openclaw-agent-system/blob/main/cli/output.ts) check whether `NO_COLOR` exists. [Codex Tools](https://github.com/tanaabased/codex-tools/blob/main/cli/presentation.ts) checks its value. Decide what an empty value should do, then try the same helper in two callers. Compare terminal, piped, and JSON output. Removing both local implementations while preserving the intended output would justify sharing the helper. Shell CLIs can follow the same conventions independently.

### Self-documenting commands

Borrow the [Git help pattern](https://git-scm.com/docs/git-help). Let people and agents ask for more detail as they need it.

| Request                                          | What to show                                                                                                                        |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `tool --help`                                    | Short overview, common commands, global options and how to get more help.                                                           |
| `tool help <command>` or `tool <command> --help` | The same full reference with usage, arguments, options, defaults, environment variables, precedence, examples and failure behavior. |
| `tool help <topic>`                              | A shared topic such as configuration when it spans several commands.                                                                |

Keep help available offline without credentials, prompts or side effects. Print plain text when piped. A single-command tool can go straight to the reference.

#### One source, two outputs

Read flags, accepted values and defaults from the command definitions. Keep explanations and examples beside them. Render that information as terminal help or [Markdown](../guides/docs-readme.md#link-commands-and-settings). A build could run `tool help --all --format markdown > docs/cli.md` to publish the full reference. Render Markdown directly so terminal colors, wrapping and local environment values never leak into the page.

Pilot one command where `--port` overrides `PORT` and both override the configuration file. Change the default once. Verify the installed command and both help paths agree, rebuild the page and check that the published default changed too.

## Deliverable

Two commands sharing the same color behavior and one working example of terminal help and Markdown generated from the same command definition.
