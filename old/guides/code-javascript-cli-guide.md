# JavaScript CLIs

Use this guide when building JavaScript and TypeScript CLI entrypoints, parsers, help, and package artifacts with Bun.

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

- Keep true CLI entrypoints in `bin/` when package metadata is in scope.
- Keep JavaScript or TypeScript CLI entrypoints friendly to `bun build` when the built artifact is the real product surface.
- Omit the hashbang and treat the file as an ordinary script when it does not expose normal CLI behavior.

## Implementation

- Put package CLI entrypoints in `bin/`, automation entrypoints in `scripts/`, orchestration in `lib/`, helpers in `utils/`, and flat tests in `test/` within the owning scope.
- Retain Bun source shebangs and let the build emit the consumer runtime shebang and target.
- Prefer static imports and avoid source-layout assumptions when the CLI is meant to ship as a `bun build` artifact.
- Preserve the existing source language unless the repo or user selects TypeScript; Bun may execute a `.ts` entrypoint directly, while shipped build artifacts should keep their declared JavaScript output contract.

Directly executed files need a shebang and the executable bit. Keep scripts without a shebang non-executable.

- In Bun CLIs, prefer one shared styling mechanism for both semantic colors and branded colors so calling code only deals with style names, not raw ANSI escapes.

## Version reporting

- For releasable or user-facing CLIs that may be stamped by release automation, keep one injection-friendly top-level `SCRIPT_VERSION` declaration or assignment line in the entrypoint.
- In Bun or JavaScript CLIs, prefer `let SCRIPT_VERSION;` plus fallback initialization from git metadata or a hardcoded default when unstamped source still needs a usable `--version` value.
- When help text mentions a version flag, describe that it reports the current script version rather than presenting the resolved version as a default.
- Treat `SCRIPT_VERSION` as internal release metadata rather than a documented environment contract unless a repo explicitly opts into that behavior.

## Usage example

For a repeatable option, select the source before normalizing the values. With `TANAAB_ITEM=a,b tool --item c --item d` the effective list is `["c", "d"]`. For a parser that leaves an absent option undefined:

```js
const items = values.item ?? env.TANAAB_ITEM?.split(',') ?? [];
```

## Documentation

- Change documentation when a reader needs it to install, configure, use, operate, or recover the product.
- Treat `--help`, `--version`, displayed defaults, and maintained examples as the CLI's primary user-facing documentation.
- Keep sparse inline comments around non-obvious parser behavior, option precedence, environment handling, build-artifact assumptions, or shell/runtime edge cases.
- Keep README-backed Leia scenarios in `## Testing` unless a repo explicitly treats them as durable user-facing examples.
- Do not duplicate the full CLI contract in prose when help output and examples already expose it clearly.

## Testing

- Prefer Leia-backed example scenarios when the main risk is observable CLI behavior such as help output, exit status, file effects, or release-shaped entrypoint behavior.
- Keep one example flow per `examples/<scenario>/README.md` and assert the user-facing CLI contract rather than internal parser details.
- Use a [Leia](https://github.com/lando/leia) scenario for observable behavior through the actual command or installed host. Keep setup local to the example and assert the effect a user depends on.
- Consider adding `examples/AGENTS.md` separately when the suite needs durable examples-local editing rules.
- Use the shared testing layers: keep parser decisions in units and command wiring with injected external services in bounded components. Leia owns installed CLI product flows; reuse the existing runner for internal coverage.
- When the CLI ships as a built artifact, run Leia against its executable entrypoint outside the checkout under the declared consumer runtime. For Node targets, avoid Bun overrides that redirect the executable’s shebang.
- Retain distinct option/precedence, stdin, exit-status, stream, and file-effect contracts after consolidation. Parser edge cases belong in cheaper focused tests; installed cases must expose an entrypoint, packaging, or consumer-runtime failure those tests cannot catch. Repeated help snapshots or an install per parser permutation add little evidence unless the rendered text or installation difference is itself contractual.

Minimal generic example:

```bash
# should print help output
my-cli --help | grep -F 'Usage: my-cli'

# should print a version string
test -n "$(my-cli --version)"
```

## GitHub Actions

- Use the preferred `run-leia` action after caller-owned preparation, with explicit scenarios, shell, retry, and stdin inputs.
- Run the tests above in the `.github/workflows/pr-examples-tests.yml` path when the CLI needs CI-backed scenario coverage.
- Keep the workflow centered on preparing the built CLI artifact, placing it on `PATH`, and running one Leia README per matrix entry. Use `setup-bun` for the harness and build; add `setup-node` when the CLI targets Node.
- Keep this as an automation projection of the package-level CLI test contract, not as general workflow-topology ownership.

## Verification

- Build the entrypoint, smoke help and version output, verify each scenario can run against the shipped command, run Leia-backed scenarios, and type-check when the repository owns TypeScript.

- Confirm source entrypoints use `#!/usr/bin/env bun`, built entrypoints use the declared consumer runtime shebang, and package `bin` resolves to the shipped artifact.
- Confirm any shipped JavaScript or TypeScript CLI remains `bun build`-friendly and does not depend on source-tree-only loading patterns.
- Confirm TypeScript CLI source passes the repo's type-check command before treating a successful Bun build as complete validation.
- Confirm help output, version output, and maintained examples remain the primary documentation surface for user-facing CLI behavior.
- Confirm help output, including dimmed optional usage placeholders and dimmed displayed default annotations, plus env precedence, repeatable-option behavior, and `SCRIPT_VERSION` shape match the help and stream conventions above when those surfaces changed.
- Confirm Leia-backed examples stay focused on observable CLI contract behavior and keep one scenario per README.
- Run each changed scenario using the repository’s installed Leia version.
