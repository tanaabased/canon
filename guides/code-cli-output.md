---
standard: code
owner: code
tags: [code, cli]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Design a command-line interface

**STANDARD:** [Coding](../standards/coding.md)

## Why

People should be able to learn a command at the terminal. Agents and scripts need the same answers without a prompt, and results they can consume without parsing a progress bar.

## Steps

1. Name the job, the people and scripts that call it, and the runtimes they have. Keep one command flat. Add subcommands when the jobs differ.
2. Identify who owns each entrypoint. Use [`clikit`](https://github.com/tanaabased/clikit) for standalone commands with hand-written option handling, including maintainer scripts. Start with a command definition for JavaScript or TypeScript and the native starters for Bash or PowerShell.
3. Write the full help alongside the behavior. Check the installed command at a terminal and through a pipe.

## Rules

### Command ownership

Keep an existing framework or host in control of registration, parsing, help and execution. Style only the human output your code owns. For example, Agent System’s standalone Codex CLI can use the whole kit. Its OpenClaw subcommands keep OpenClaw’s registrar and can use `renderTerminal` for a summary passed to the host. Never parse the host’s arguments again.

When ownership is unclear, show the operator the affected entrypoints and ask which parts to migrate before changing them.

### Options

Choose the inputs, permitted values and safe defaults. In a kit definition, declare options, environment mappings and validation once. Let `clikit` parse them and render both help views. Add configuration sources only when callers need them. Choose their order explicitly and document which value wins.

Give each boolean one switch. Omit it to inherit the configured value, use `--json` to enable it or `--json=false` to override an inherited true value. Use native syntax such as `-Json:$false` in PowerShell. Don’t add a second switch just to negate the first.

Reserve negative names for distinct operations. For example, `--no-cache` bypasses the cache for one run. Setting `--no-cache=false` cancels that bypass and leaves the configured cache policy in effect.

During migration, inventory package scripts, CI, wrappers and direct callers. Preserve explicit false values, empty arguments, list replacement and forwarded arguments. Reject newly recognized spellings that would authorize a write. Test write controls with fake targets before running a migrated command against real data.

### Interaction

Ask only for unresolved choices. Offer `--auto` when a command prompts. Without an interactive terminal, use safe defaults or explain which input is missing and exit nonzero. Neither automation nor a missing terminal grants destructive consent.

### Help output

Full help is the source of truth for command documentation. Make it available offline before setup, credentials or prompts. In `clikit`, use `-h` for quick usage and `--help` for the full reference at each level. Respect native switches such as PowerShell’s `-Help`.

Lead with the preferred invocation. Describe the result, important defaults, side effects and recovery steps. Give each example an expected outcome. Use real aliases only for equivalent operations. Keep warnings beside the action that needs them.

For commands defined with `clikit`, generate published Markdown from the same definitions with [renderMarkdown](https://github.com/tanaabased/clikit/blob/main/docs/api.md#rendermarkdown). Check it against the installed command. Keep quickstarts focused on first use.

### Multiple commands

Keep global settings at the root and local options with the command that accepts them. Load expensive handlers only after routing and validation. Check that a neighboring command rejects another command’s options.

### Version reporting

Let `clikit` resolve the source version from the entrypoint. Stamp the release version into distributed commands. Check for exactly one leading `v` and verify the installed command outside the checkout.

### Style surface

Use lowercase action and status labels. Align labels within each summary. Emphasize only the key words. Respect terminal color controls and keep every message understandable without color.

| Style                         | Use                                                    |
| ----------------------------- | ------------------------------------------------------ |
| `bold`                        | Executable, item titles and important status           |
| `dim`                         | Optional groups, defaults, inline code and comments    |
| `action` · `#00c88a`          | All section headings, including `USAGE`, and key verbs |
| `target` · `#db2777`          | Targets and destinations                               |
| `success`, `warning`, `error` | Green, yellow and red status labels, respectively      |

Use the kit’s theme and semantic styles. Keep native shell output consistent with the same roles.

### Logging rules

Send results to stdout and diagnostics to stderr or the corresponding native streams. Preserve child output and exit status. Use the kit’s scoped debug output. Redact secrets before logging and avoid raw argument or environment dumps.

### Machine-readable output

Derive human and machine output from the same result. For JSON, write one value and a newline. For JSONL, write one complete value per line. Keep ANSI, progress, prompts and debug messages out of machine output. Preserve exit status in every format.

## Examples

A command that looks up sites can share `--file` across subcommands. Only listing needs a prefix. Help should work even when the inventory is missing.

```sh
# should list sites starting with doc
sites --file preview.json list --prefix doc

# should explain how to look up one site without reading preview.json
sites url --help
```

## Verification

Compare both help views with actual behavior. Run each input form. Check that equivalent forms agree and that flags specific to one operation appear only there. Try competing inputs, a missing required answer without a terminal and a disabled debug override. Capture results, diagnostics and exit status separately for success and failure. Run the source and packaged commands from an unrelated checkout and check each version. Check terminal and redirected output with and without color. Parse promised JSON or JSONL with debugging enabled.

## Related material

- To implement a CLI with Bun, see [Build a TypeScript or JavaScript CLI](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-cli.md).
- To implement a shell command or wrapper, see [Build a shell CLI](https://github.com/tanaabased/canon/blob/main/guides/code-shell-cli.md).
- To publish a command reference, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md#link-commands-and-settings).
