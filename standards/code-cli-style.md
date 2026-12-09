# CLI Style Rules

Use these rules when shaping human or machine-readable CLI output in Tanaab-managed repos.

- Treat this file as the shared CLI contract layer. Runtime- or shell-specific skills should add only local deltas instead of restating the whole surface.
- Pair this reference with [code-stack-preferences.md](./code-stack-preferences.md) for runtime defaults and with the owning surface skill for implementation details.

## Goals

- Keep Bash, PowerShell, and Bun CLIs visually consistent where runtime conventions allow it.
- Color only the key action, target, or status word rather than whole sentences.
- Keep semantic status colors separate from brand accent colors.
- Preserve readable output when color is unavailable or disabled.

## Style Surface

- `bold`: emphasis for the command name, important status words, or compact inline emphasis
- `dim`: supporting context such as defaults, parenthetical notes, optional usage placeholders, or secondary hints
- `green`: semantic success state such as `done`, `complete`, or `installed`
- `yellow`: semantic warning state such as `warn`
- `red`: semantic failure state such as `error`
- `tp`: Tanaab green `#00c88a` for section headers and key verbs such as `install`, `write`, `stow`, or `backup`
- `ts`: Tanaab pink `#db2777` for important targets, focal nouns, or resolved destinations such as filenames, package groups, directories, or tool names

## Human Output

- Prefer concise lowercase action, status, and field labels in command-owned summaries.
- For multi-line summaries, align labels within that output block and pair each label with its focal target or value. Keep the width local to the command instead of imposing one repository-wide column width.
- Keep every summary understandable without color; styling should reinforce the owned action, status, target, or field rather than carry meaning by itself.

## Help Output

- Print help sections in this order when present: `Usage`, `Options`, `Environment Variables`.
- Include `Environment Variables` only when the CLI defines tool-specific or repo-specific env vars that are part of its documented contract.
- Wrap `Options` and `Environment Variables` section headers in the `tp` style when those sections are present.
- Render optional usage placeholders such as `[options]`, `[arguments...]`, or optional parameter groups in `dim` styling so the command name and required path stay primary.
- In usage lines, name unscoped control env vars directly when they are common shell or CI controls, such as `[NONINTERACTIVE=1]` or `[CI=1]`.
- When a CLI has multiple documented tool-scoped env vars, prefer a compact namespace placeholder such as `[AGENTBOX_*...]` in usage and document the exact names in `Environment Variables`.
- For env vars that exactly mirror public options, prefer `same as --flag` instead of duplicating the option description.
- Use standalone env-var prose only when there is no exact option equivalent or the behavior is otherwise non-obvious.
- Back `--version` with a single `SCRIPT_VERSION` variable or an explicitly aligned equivalent rather than duplicating the reported version across helpers and help text.
- Treat `--version` / `-Version` as a reporting flag, not as an option with a displayed default value.
- Use the same precedence order across Bash and Bun CLIs: explicit CLI option, environment variable override, then auto-detected or hardcoded default.
- For repeatable options, accept repeated CLI flags such as `--item a --item b` and represent environment defaults as comma-separated values such as `TANAAB_ITEM=a,b`.
- When a repeatable CLI option is provided at least once, it should replace the env-sourced list rather than append to it implicitly.
- When help output shows a computed or resolved default annotation, render the `[default: ...]` fragment in `dim` styling, but do not show a default annotation for version-reporting flags.
- Keep help text readable without color; color should reinforce structure, not carry it alone.

## Logging Rules

- In Bash and Bun CLIs, write normal command output to `stdout`.
- In Bash and Bun CLIs, write warnings, debug output, and failures to `stderr` when they are diagnostic rather than primary tool output.
- In PowerShell CLIs, prefer native streams: `Write-Output` for primary output, `Write-Host` or `Write-Information` for display-only status text, `Write-Warning` for warnings, `Write-Debug` for debug output, and `Write-Error` plus `exit` or `throw` for failures.
- Use semantic colors for status labels such as `warn`, `error`, or `done`.
- Use `tp` on the key verb in an action message and `ts` on the key target or destination.
- Avoid coloring entire sentences unless the message is itself a compact status label.
- Prefer a small shared helper surface such as `log`, `note`, `success`, `warn`, `fail`, or their shell equivalents over ad hoc inline formatting.
- For subprocesses with potentially large output, drain log streams continuously and retain only bounded, redacted failure context. Keep structured results separate and complete within the declared output contract; do not silently truncate JSON to fit a diagnostic limit. Apply redaction across stream boundaries before displaying or retaining diagnostics.
- Failure diagnostics must work when setup is incomplete. Optional reporting failures must not replace the original command's failure or exit status. When changing this boundary, use focused checks for large output, incomplete setup, and diagnostic failure rather than requiring a separate stress suite.

## Machine-Readable Output

- When a command offers a JSON mode, emit only the requested JSON value plus a trailing newline to `stdout`. For streamed events, use JSONL with one complete JSON value per line.
- Do not mix human headings, status lines, hints, or ANSI styling into machine-readable `stdout`; send diagnostics to `stderr` or the owning platform's diagnostic logger.
- Derive human and machine renderers from the same normalized result so fields, ordering, and success or failure state do not drift between modes.
- Preserve the command's exit-status contract independently of output mode; machine-readable output must not turn failures into success or hide a child command's exit status.

## Shell wrappers

When a shell wrapper delegates to another command, preserve argument boundaries, including quoted spaces and empty arguments, and propagate the command’s exit status. Preserve these behaviors on each supported shell when changing the wrapper or its tests.

## Implementation Notes

- Files meant for direct execution should start with a shebang and be committed executable.
- Do not mark repo-authored files executable unless they actually start with a shebang.
- In shell, prefer `tty_*` helpers or variables such as `tty_tp`, `tty_ts`, `tty_dim`, `tty_bold`, `tty_green`, `tty_red`, and `tty_yellow`.
- In PowerShell CLIs, prefer one small local helper layer that exposes the shared style names `bold`, `dim`, `green`, `red`, `yellow`, `tp`, and `ts` while still using conventional PowerShell parameters such as `-Force` and `-Help`.
- In PowerShell CLIs, normalize `-Debug`, repo-specific debug env vars, and an already-enabled `$DebugPreference` into native `Write-Debug` output instead of inventing a second debug channel.
- In Bun CLIs, prefer one shared styling mechanism for both semantic colors and branded colors so calling code only deals with style names, not raw ANSI escapes.
- Respect terminal color controls such as `NO_COLOR` and `FORCE_COLOR` when the chosen helper layer supports them.
- Do not list generic terminal control or debug env vars such as `NO_COLOR`, `FORCE_COLOR`, `DEBUG`, or `RUNNER_DEBUG` in help text unless the CLI defines a non-obvious contract around them.

## Version Surface

- For releasable or user-facing CLIs that may be stamped by release automation, keep one injection-friendly top-level `SCRIPT_VERSION` declaration or assignment line in the entrypoint.
- In Bun or JavaScript CLIs, prefer `let SCRIPT_VERSION;` plus fallback initialization from git metadata or a hardcoded default when unstamped source still needs a usable `--version` value.
- In shell CLIs, prefer a single top-level `SCRIPT_VERSION=...` or `$SCRIPT_VERSION = ...` assignment that resolves environment override first, then git metadata, then an unreleased fallback such as `0.0.0-unreleased`.
- When help text mentions a version flag, describe that it reports the current script version rather than presenting the resolved version as a default.
- Treat `SCRIPT_VERSION` as internal release metadata rather than a documented environment contract unless a repo explicitly opts into that behavior.
