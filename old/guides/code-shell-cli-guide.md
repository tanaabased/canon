# Shell CLIs

Use this guide when changing Bash and PowerShell commands, wrappers, argument handling, streams, and shell safety.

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

## Entrypoints

- Keep changes on the maintained shell contract and preserve supported platform behavior unless the request changes it.

## Implementation

- Keep thin process wrappers in shell. Move complex structured data handling into testable code when the shell no longer fits the implementation.

Directly executed files need a shebang and the executable bit. Keep scripts without a shebang non-executable.

- In shell, prefer `tty_*` helpers or variables such as `tty_tp`, `tty_ts`, `tty_dim`, `tty_bold`, `tty_green`, `tty_red`, and `tty_yellow`.
- In PowerShell CLIs, prefer one small local helper layer that exposes the shared style names `bold`, `dim`, `green`, `red`, `yellow`, `tp`, and `ts` while still using conventional PowerShell parameters such as `-Force` and `-Help`.
- In PowerShell CLIs, normalize `-Debug`, repo-specific debug env vars, and an already-enabled `$DebugPreference` into native `Write-Debug` output instead of inventing a second debug channel.

## Version reporting

- For releasable or user-facing CLIs that may be stamped by release automation, keep one injection-friendly top-level `SCRIPT_VERSION` declaration or assignment line in the entrypoint.
- In shell CLIs, prefer a single top-level `SCRIPT_VERSION=...` or `$SCRIPT_VERSION = ...` assignment that resolves environment override first, then git metadata, then an unreleased fallback such as `0.0.0-unreleased`.
- When help text mentions a version flag, describe that it reports the current script version rather than presenting the resolved version as a default.
- Treat `SCRIPT_VERSION` as internal release metadata rather than a documented environment contract unless a repo explicitly opts into that behavior.

## Usage example

A Bash wrapper forwards quoted spaces and empty arguments and returns the child status.

```bash
#!/usr/bin/env bash
exec project-cli "$@"
```

Exercise `./wrapper --item "two words" ""` with a child that records its arguments and exits with a known nonzero status.

## Documentation

- Change documentation when a reader needs it to install, configure, use, operate, or recover the product.
- Treat help output, version output, logging text, and error text as the maintained shell CLI's user-facing documentation.
- Keep sparse inline comments around shell safety, quoting, platform differences, destructive operations, environment assumptions, and other non-obvious shell edge cases.
- Keep README-backed Leia scenarios in `## Testing` unless a repo explicitly treats them as durable user-facing examples.
- Keep comments sparse; do not narrate ordinary shell syntax or duplicate help output in the source.

## Testing

- Prefer Leia-backed example scenarios when the main risk is observable shell CLI behavior such as output, file mutation, permissions, exit status, or wrapper behavior.
- Keep one README scenario per observable shell flow and assert the user-facing contract instead of internal implementation details.
- Use a [Leia](https://github.com/lando/leia) scenario for observable behavior through the actual command or installed host. Keep setup local to the example and assert the effect a user depends on.
- Consider adding `examples/AGENTS.md` separately when the suite needs durable examples-local editing rules.
- Use the shared testing layers to keep isolated decisions and bounded subsystems below installed shell CLI flows in Leia. Retain `shellcheck` and PowerShell parse checks for their named static invariants; they do not establish runtime behavior.
- Preserve distinct quoting, argument forwarding, exit propagation, permissions, cleanup, and supported-shell behavior when consolidating scenarios. Test pure decisions cheaply; justify installed or platform runs by shell/OS behavior fakes cannot establish. Replaying the same wrapper path without a different contract or snapshotting incidental help formatting is low value; parser correctness and host-shell guarantees are not substitutes for the wrapper's own effects.

Minimal generic example:

```bash
# should print help output
./dist/my-script.sh --help | grep -F 'Usage: my-script.sh'

# should print a version string
test -n "$(./dist/my-script.sh --version)"
```

## GitHub Actions

- Use the preferred `run-leia` action after caller-owned preparation, with explicit scenarios, shell, retry, and stdin inputs.
- Run the tests above in the `.github/workflows/pr-examples-tests.yml` path when the shell CLI needs CI-backed scenario coverage.
- Keep the workflow centered on preparing the shipped entrypoint, exposing it on `PATH`, and running one Leia README per matrix entry.
- Do not infer Windows CI support from a PowerShell entrypoint, wrapper, or template. Add a Windows runner only when the user or repository policy explicitly requests it, and then use a supported versioned label rather than `windows-latest`.
- Keep this as an automation projection of the shell CLI test contract, not as general workflow-topology ownership.

## Verification

- Run available static or parse checks, smoke help and version output, verify each scenario can run against the shipped command, and execute the relevant Leia scenarios.

- Confirm help output, version output, logging text, and error text remain the primary documentation surface for user-facing shell behavior.
- Confirm help output, including dimmed optional usage placeholders and dimmed displayed default annotations, plus stream usage and version-reporting shape match the help and stream conventions above when those surfaces changed.
- Run targeted `shellcheck` or the closest equivalent when the repo maintains shell as a real surface.
- Confirm failures are actionable and destructive or nonsensical targets are rejected early.
- Confirm Leia-backed examples stay focused on observable shell contract behavior and keep one scenario per README.
- Run each changed scenario using the repository’s installed Leia version.
- Confirm PowerShell coverage remains portable or opportunistic unless Windows CI was explicitly requested; if requested, confirm the workflow uses a versioned Windows runner label rather than `windows-latest`.
