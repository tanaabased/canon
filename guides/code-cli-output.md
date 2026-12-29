---
standard: code
owner: code
tags: [code, cli]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Design command-line output

**STANDARD:** [Coding](../standards/coding.md)

## Why

People read help and progress messages in a terminal. Scripts consume results and exit codes. A command that keeps those audiences separate can offer clear diagnostics without breaking a pipeline.

## Steps

1. Identify which output belongs to the command and which belongs to a wrapped program. Preserve the wrapped program's contract.
2. List the supported flags, environment overrides and defaults. Show how to use them in [help](#help-output).
3. Choose the [streams](#logging-rules) and exit status for each outcome. Check [machine-readable output](#machine-readable-output) separately when supported.

## Rules

- Keep shell and Bun CLIs visually consistent where runtime conventions allow it.
- Color only the key action, target, or status word rather than whole sentences.
- Keep semantic status colors separate from brand accent colors.
- Preserve readable output when color is unavailable or disabled.

### Style surface

- `bold`: emphasis for the command name, important status words, or compact inline emphasis
- `dim`: supporting context such as defaults, parenthetical notes, optional usage placeholders, or secondary hints
- `green`: semantic success state such as `done`, `complete`, or `installed`
- `yellow`: semantic warning state such as `warn`
- `red`: semantic failure state such as `error`
- `tp`: Tanaab green `#00c88a` for section headers and key verbs such as `install`, `write`, `stow`, or `backup`
- `ts`: Tanaab pink `#db2777` for important targets, focal nouns, or resolved destinations such as filenames, package groups, directories, or tool names

### Human output

- Prefer concise lowercase action, status, and field labels in command-owned summaries.
- For multi-line summaries, align labels within that output block and pair each label with its focal target or value. Keep the width local to the command instead of imposing one repository-wide column width.
- Keep every summary understandable without color; styling should reinforce the owned action, status, target, or field rather than carry meaning by itself.

### Help output

- Keep the overview short. In each command’s help, explain which value wins when flags, environment variables and configuration overlap. Show a working example when the result could surprise a reader.
- Use uppercase headings for help sections the CLI controls. Show `USAGE`, `COMMANDS`, `OPTIONS`, `ENVIRONMENT VARIABLES` and `EXAMPLES` in that order when present. Keep command names, arguments and flags in their original case.
- Include `ENVIRONMENT VARIABLES` only when the CLI defines tool-specific or repo-specific env vars that are part of its documented contract.
- Use the `tp` style for section headings after `USAGE`.
- Render optional usage placeholders such as `[options]`, `[arguments...]`, or optional parameter groups in `dim` styling so the command name and required path stay primary.
- In usage lines, name unscoped control env vars directly when they are common shell or CI controls, such as `[NONINTERACTIVE=1]` or `[CI=1]`.
- When a CLI has multiple documented tool-scoped env vars, prefer a compact namespace placeholder such as `[AGENTBOX_*...]` in usage and document the exact names in `ENVIRONMENT VARIABLES`.
- For env vars that exactly mirror public options, prefer `same as --flag` instead of duplicating the option description.
- Use standalone env-var prose only when there is no exact option equivalent or the behavior is otherwise non-obvious.
- Back `--version` with a single `SCRIPT_VERSION` variable or an explicitly aligned equivalent rather than duplicating the reported version across helpers and help text.
- Treat `--version` / `-Version` as a reporting flag, not as an option with a displayed default value.
- Use the same precedence order across Bash, zsh, sh and Bun CLIs: explicit CLI option, environment variable override, then auto-detected or hardcoded default.
- For repeatable options, accept repeated CLI flags such as `--item a --item b` and represent environment defaults as comma-separated values such as `TANAAB_ITEM=a,b`.
- When a repeatable CLI option is provided at least once, it should replace the env-sourced list rather than append to it implicitly.
- When help output shows a computed or resolved default annotation, render the `[default: ...]` fragment in `dim` styling, but do not show a default annotation for version-reporting flags.
- Keep help text readable without color; color should reinforce structure, not carry it alone.

### Logging rules

- In Bash, zsh, sh and Bun CLIs, write normal command output to `stdout`.
- In Bash, zsh, sh and Bun CLIs, write warnings, debug output, and failures to `stderr` when they are diagnostic rather than primary tool output.
- In PowerShell CLIs, prefer native streams: `Write-Output` for primary output, `Write-Host` or `Write-Information` for display-only status text, `Write-Warning` for warnings, `Write-Debug` for debug output, and `Write-Error` plus `exit` or `throw` for failures.
- Use semantic colors for status labels such as `warn`, `error`, or `done`.
- Use `tp` on the key verb in an action message and `ts` on the key target or destination.
- Avoid coloring entire sentences unless the message is itself a compact status label.
- Prefer a small shared helper surface such as `log`, `note`, `success`, `warn`, `fail`, or their shell equivalents over ad hoc inline formatting.
- For subprocesses with potentially large output, drain log streams continuously and retain only bounded, redacted failure context. Keep structured results separate and complete within the declared output contract; do not silently truncate JSON to fit a diagnostic limit. Apply redaction across stream boundaries before displaying or retaining diagnostics.
- Failure diagnostics must work when setup is incomplete. Optional reporting failures must not replace the original command's failure or exit status. When changing this boundary, use focused checks for large output, incomplete setup, and diagnostic failure rather than requiring a separate stress suite.

### Machine-readable output

- When a command offers a JSON mode, emit only the requested JSON value plus a trailing newline to `stdout`. For streamed events, use JSONL with one complete JSON value per line.
- Do not mix human headings, status lines, hints, or ANSI styling into machine-readable `stdout`; send diagnostics to `stderr` or the owning platform's diagnostic logger.
- Derive human and machine renderers from the same normalized result so fields, ordering, and success or failure state do not drift between modes.
- Preserve the command's exit-status contract independently of output mode; machine-readable output must not turn failures into success or hide a child command's exit status.

### Multiple commands

Show global options in the main help and command options under their command. For example, `items --verbose add --name pen` passes the global verbosity setting to the `add` handler. Reject `items list --name pen` if only `add` accepts `--name`. Check each supported entrypoint on its target platforms. An unknown command should produce a useful error and exit nonzero without running a handler.

### Shell wrappers

When a shell wrapper delegates to another command, preserve argument boundaries, including quoted spaces and empty arguments, and forward the child’s output streams and exit status. Preserve these behaviors on each supported shell when changing the wrapper or its tests.

### Implementation notes

- For saved commands, use a stable launcher or the configured `PATH`. Respect deliberate executable pins and check runtime compatibility before accessing operational state.
- Files meant for direct execution should start with a shebang and be committed executable.
- Do not mark repo-authored files executable unless they actually start with a shebang.
- Respect terminal color controls such as `NO_COLOR` and `FORCE_COLOR` when the chosen helper layer supports them.
- Do not list generic terminal control or debug env vars such as `NO_COLOR`, `FORCE_COLOR`, `DEBUG`, or `RUNNER_DEBUG` in help text unless the CLI defines a non-obvious contract around them.

### Version surface

- For releasable or user-facing CLIs that may be stamped by release automation, keep one injection-friendly top-level `SCRIPT_VERSION` declaration or assignment line in the entrypoint.
- When help text mentions a version flag, describe that it reports the current script version rather than presenting the resolved version as a default.
- Treat `SCRIPT_VERSION` as internal release metadata rather than a documented environment contract unless a repo explicitly opts into that behavior.

## Examples

Show how a repeatable flag interacts with the environment.

```text
USAGE: report [options]

OPTIONS:
  --item <name>   include an item (repeatable)
  --version       print the current script version

ENVIRONMENT VARIABLES:
  TANAAB_ITEM     comma-separated defaults, replaced by any --item flags

EXAMPLES:
  # use only c and d
  TANAAB_ITEM=a,b report --item c --item d
```

## Verification

Run the command with and without color. Compare help with actual option and environment precedence. Capture output, diagnostics and exit status separately for a success and a failure. Parse any promised JSON or JSONL, including when debug logging is enabled.

## Related material

- To implement the output in a CLI that runs on Bun, see [Build a JavaScript or TypeScript CLI](https://github.com/tanaabased/canon/blob/main/guides/code-javascript-cli.md).
- To preserve output and exit status in a shell wrapper, see [Build a shell CLI](https://github.com/tanaabased/canon/blob/main/guides/code-shell-cli.md).
