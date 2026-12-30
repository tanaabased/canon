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

# Build a shell CLI

**STANDARD:** [Coding](../standards/coding.md)

## Why

A wrapper can change what runs by dropping an empty argument or hiding a failing exit status. Keep the command predictable in interactive shells, pipelines and automation.

## Before you start

Identify the supported runtimes, callers, existing commands and shipped files. Reuse the project's [setup files](#inventory). From the repository root, run `brew bundle list --formula --file=./Brewfile`. Record only missing project dependencies, even if you already have them installed locally. Repeating `brew bundle add` can duplicate entries.

| When the project needs                      | Update the root `Brewfile`                                   |
| ------------------------------------------- | ------------------------------------------------------------ |
| Bash beyond what the target systems provide | `brew bundle add --file=./Brewfile --no-describe bash`       |
| PowerShell (`pwsh`)                         | `brew bundle add --file=./Brewfile --no-describe powershell` |
| Linting for Bash or `sh`                    | `brew bundle add --file=./Brewfile --no-describe shellcheck` |

Install from the updated file and check each shell the command supports.

```sh
# should install missing system tools
brew bundle install --file=./Brewfile --no-upgrade

# should verify the BASH version on PATH
bash --version

# should verify the POWERSHELL version on PATH
pwsh -NoProfile -Version

# should add LEIA to a project that needs installed command scenarios
bun add --dev @lando/leia@^2
```

A shell command does not require Bun just because the test harness uses it.

## Steps

1. Identify the public entrypoint, supported arguments, environment variables, streams and exit codes. Follow [Design a command-line interface](./code-cli-output.md) for option precedence, prompts, quick and full help, styles, diagnostics and machine output.
2. Default to Bash for new shell commands. Keep existing `sh` and `zsh` scripts native to their interpreter. For Bash and PowerShell, adapt the [Bash starter](../templates/bash-cli.sh) or the [PowerShell example](../references/powershell-cli-example.ps1.md). Keep only the options, environment variables, helpers and dependencies the command uses. Match the name, description, version reporting, help and runner to the actual command.
3. Preserve quoting, empty arguments and child status through wrappers. Validate destructive targets before performing any action. Keep platform-specific paths distinct when their behavior differs.
4. [Verify the shipped command](#verification) on the shells the project supports.

## Inventory

Use the directory that owns the command unless another scope was requested. Reuse inherited settings. Root-only files belong at the repository root. Select only what this command needs.

| Destination      | Template                                               | When needed                                                                                                                   | Ownership |
| ---------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`   | [.bun-version](../templates/.bun-version.mtpl.txt)     | At the root when the project uses Bun.                                                                                        | `starter` |
| `.editorconfig`  | [.editorconfig](../templates/.editorconfig.mtpl.txt)   | Optional at the repository root when setting up consistent editing for CLI files.                                             | `starter` |
| `.gitattributes` | [.gitattributes](../templates/.gitattributes.mtpl.txt) | Optional at the repository root when CLI files need explicit checkout or line-ending rules.                                   | `starter` |
| `.gitignore`     | [.gitignore](../templates/.gitignore.mtpl.txt)         | Optional when untracked build outputs or compiler state would otherwise show up in `git`.                                     | `starter` |
| `Brewfile`       | [Brewfile](../templates/Brewfile.mtpl.txt)             | Required at the repository root for core and project-specific system tools.                                                   | `starter` |
| `package.json`   | [package.json](../templates/package.json.mtpl.txt)     | Required at the project root for the namespaced name and version. Add Leia dependencies only if the project owns the harness. | `starter` |

## Rules

### Entrypoints

- Use shell for small single-platform commands or bootstrap wrappers. Prefer Bash unless the environment calls for PowerShell. For complex or cross-platform work, recommend TypeScript on Bun. Preserve existing interfaces unless migration is requested.
- Use `#!/usr/bin/env bash` to select Bash from `PATH` when the command needs Homebrew’s version. A script starting with `#!/bin/bash` still runs the system copy. Test the executable directly.

For saved commands, use a stable launcher or the configured `PATH`. Honor deliberate runtime pins and check compatibility before accessing operational state.

### Implementation

- Forward quoted spaces, empty arguments, streams and child status intact. Use `exec command "$@"` for a direct Bash wrapper.
- Directly executed files need a shebang and the executable bit. Keep scripts without a shebang non-executable.
- In shell, prefer `tty_*` helpers or variables such as `tty_tp`, `tty_ts`, `tty_dim`, `tty_bold`, `tty_green`, `tty_red`, and `tty_yellow`.
- In PowerShell CLIs, prefer one small local helper layer that exposes the shared style names `bold`, `dim`, `green`, `red`, `yellow`, `tp`, and `ts` while still using conventional PowerShell parameters such as `-Force` and `-Help`.
- Support boolean debugging without namespace parsing. In PowerShell, honor explicit `-Debug` and `-Debug:$false` first. Use native `$DebugPreference` and `Write-Debug`. Apply environment defaults only when the switch is absent. Use native success, information, warning and error streams and preserve failure status.
- Preserve the distinction between an omitted switch and an explicit `-Force:$false`. An explicit array such as `-Item a,b` replaces the environment list.

When capturing a subprocess, drain both streams continuously. Keep only bounded failure context and redact secrets across chunk boundaries. Preserve complete structured results and the original failure even if setup or diagnostic reporting fails. Test these cases when changing the capture path.

Use `-h` and `--help` in Bash. In PowerShell, expose quick usage with `-Usage` (alias `-h`) and full documentation with `-Help`. Use `-Auto` only for commands with routine prompts and keep `-Force` independent. Check interactive input before prompting, including when a command receives pipeline input.

### Version reporting

Use one top-level `SCRIPT_VERSION=""` or `$SCRIPT_VERSION = ''` assignment. Stamp the distributed script. Keep `SCRIPT_VERSION` internal unless callers already rely on it. Print exactly one leading `v`. Follow the [version rules](./code-cli-output.md#version-reporting) for source and installed commands.

### Documentation

Follow the [help layout](./code-cli-output.md#help-output) for both views. Lead with the preferred form. Group equivalent inputs and give distinct operations separate `# should` comments and flag lists.

- Change documentation when a reader needs it to install, configure, use, operate, or recover the product.
- Treat help output, version output, logging text, and error text as the maintained shell CLI's user-facing documentation.
- Keep sparse inline comments around shell safety, quoting, platform differences, destructive operations, environment assumptions, and other non-obvious shell edge cases.
- Keep comments sparse; do not narrate ordinary shell syntax or duplicate help output in the source.

For a published reference, compare the installed command’s full help with the parser, including examples and environment overrides. Update the reference from that evidence. Keep quickstarts focused on first use.

### Testing

Test pure decisions locally. Check syntax with the target shell. Exercise the shipped command in Leia for quoting, argument forwarding, streams, exit status, file effects, permissions and cleanup. Test PowerShell output in a pipeline. Repeat a flow across shells or platforms when their behavior differs. Avoid incidental help snapshots.

For [multiple commands](./code-cli-output.md#multiple-commands), check routing and option scope. Keep one observable flow per `examples/<scenario>/README.md`. Follow [Write a Leia scenario](./test-leia-scenario.md) for local setup, assertions and [invocation](./test-leia-scenario.md#run-leia). Run machine-changing scenarios in isolated CI by default.

### GitHub Actions

For CI-backed scenarios, render the [workflow template](../templates/pr-examples-tests.yml.mtpl.txt) into `.github/workflows/pr-examples-tests.yml`. Follow [Leia’s GitHub Actions guidance](./test-leia-scenario.md#github-actions) for the matrix, action inputs and cleanup. Put the shipped entrypoint on `PATH`. Add a Windows runner when behavior depends on Windows, such as reading the registry, or when the project requires it. A PowerShell command alone doesn't require Windows CI.

## Examples

### Argument forwarding

A Bash wrapper forwards quoted spaces and empty arguments and returns the child status.

```bash
#!/usr/bin/env bash
exec project-cli "$@"
```

Exercise `./wrapper --item "two words" ""` with a child that records its arguments and exits with a known nonzero status.

### Command checks

Use the shipped command name and path in the scenario.

```bash
# should print help output
./dist/my-script.sh --help | grep -Fx 'USAGE:'

# should print the release version with one leading v
./dist/my-script.sh --version | grep -E '^v[0-9]'
```

## Verification

- Run the applicable syntax and static checks below. Check quick help, full help and version output. Verify changed placeholders, defaults, streams, logs and version reporting against the [output conventions](./code-cli-output.md).
- Check that failures explain what to do and reject invalid or destructive targets before acting.
- Run relevant scenarios, including each changed README, against the shipped command with the project's installed Leia. Check one observable flow per README.
- Verify Windows-specific behavior on a pinned Windows runner. Run portable PowerShell checks with `pwsh` on the existing runner.

When PowerShell is available, parse the changed script and run `PSScriptAnalyzer` if the project uses it. Exercise `-Usage`, `-Help`, `-Version`, `-Debug` and explicit overrides with `pwsh -NoProfile`. For JSON output, also launch `pwsh -File` from the caller’s shell with `-Debug` and parse stdout. Native debug messages can reach stdout at that boundary.

Run the syntax check for the command’s interpreter. Use ShellCheck for Bash and `sh`.

```sh
# should check BASH syntax and common shell mistakes
bash -n bin/command.sh && shellcheck bin/command.sh

# should check POSIX shell syntax and portability
sh -n bin/command.sh && shellcheck -s sh bin/command.sh

# should check zsh syntax
zsh -n bin/command.zsh
```

For a project with a `leia` script, substitute the changed scenario’s path and run it only in an appropriate environment.

```sh
# should check the selected scenario against the prepared executable
bun run leia examples/command/README.md
```

## Related material

- To build a CLI the wrapper runs with Bun, see [Build a TypeScript or JavaScript CLI](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-cli.md).
- To run the wrapper in a GitHub Actions job, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
