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

# Build a shell CLI

**STANDARD:** [Coding](../standards/coding.md)

## Why

A wrapper can change what runs by dropping an empty argument or hiding a failing exit status. Keep the command predictable in interactive shells, pipelines and automation.

## Before you start

Identify the supported runtimes, callers, existing commands and shipped files. Reuse the project's tooling and [setup files](#inventory). For Bash and `sh`, add `brew "shellcheck"` to the root `Brewfile` unless the project already supplies ShellCheck. Run only the commands needed for this change.

```sh
# should install missing system tools from the repository root
brew bundle install --file=./Brewfile --no-upgrade

# should add LEIA to a project that needs installed command scenarios
bun add --dev @lando/leia@^2
```

For PowerShell changes use the supported `pwsh` version where available. A shell command does not require Bun just because the test harness uses it.

## Steps

1. Identify the public entrypoint, supported arguments, environment variables, streams and exit codes. Follow [Design command-line output](./code-cli-output.md) for help, colors, logging, version reporting, option precedence and machine-readable results.
2. For `sh` and `zsh`, use the target shell’s syntax and built-ins. For Bash and PowerShell, adapt the [Bash starter](../templates/bash-cli.sh) or the [PowerShell example](../references/powershell-cli-example.ps1.md). Keep only the options, environment variables, helpers and dependencies the command uses. Match the name, description, version fallback, help and runner to the actual command.
3. Preserve quoting, empty arguments and child status through wrappers. Validate destructive targets before performing any action. Keep platform-specific paths distinct when their behavior differs.
4. [Verify the shipped command](#verification) on the shells the project supports.

## Inventory

Use the directory that owns the command unless another scope was requested. Reuse inherited settings. Root-only files belong at the repository root. Select only what this command needs.

| Destination      | Template                                               | When needed                                                                                 | Ownership |
| ---------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`   | [.bun-version](../templates/.bun-version.mtpl.txt)     | At the root when the project uses Bun.                                                      | `starter` |
| `.editorconfig`  | [.editorconfig](../templates/.editorconfig.mtpl.txt)   | Optional at the repository root when setting up consistent editing for CLI files.           | `starter` |
| `.gitattributes` | [.gitattributes](../templates/.gitattributes.mtpl.txt) | Optional at the repository root when CLI files need explicit checkout or line-ending rules. | `starter` |
| `.gitignore`     | [.gitignore](../templates/.gitignore.mtpl.txt)         | Optional when untracked build outputs or compiler state would otherwise show up in Git.     | `starter` |
| `Brewfile`       | [Brewfile](../templates/Brewfile.mtpl.txt)             | Required at the repository root for core and project-specific system tools.                 | `starter` |
| `package.json`   | [package.json](../templates/package.json.mtpl.txt)     | Only when this project owns the Leia harness.                                               | `starter` |

## Rules

### Entrypoints

- Keep changes on the maintained shell contract and preserve supported platform behavior unless the request changes it.

### Implementation

- Prefer shell for simple, single-command scripts and wrappers targeting one operating system. For new complex, multi-command or cross-platform CLIs, prefer TypeScript. Move complex structured data handling into testable code when the shell no longer fits the implementation.
- Directly executed files need a shebang and the executable bit. Keep scripts without a shebang non-executable.
- In shell, prefer `tty_*` helpers or variables such as `tty_tp`, `tty_ts`, `tty_dim`, `tty_bold`, `tty_green`, `tty_red`, and `tty_yellow`.
- In PowerShell CLIs, prefer one small local helper layer that exposes the shared style names `bold`, `dim`, `green`, `red`, `yellow`, `tp`, and `ts` while still using conventional PowerShell parameters such as `-Force` and `-Help`.
- In PowerShell CLIs, normalize `-Debug`, repo-specific debug env vars, and an already-enabled `$DebugPreference` into native `Write-Debug` output instead of inventing a second debug channel.
- Preserve the distinction between an omitted switch and an explicit `-Force:$false`. An explicit `-Item` list replaces the environment list.

### Version reporting

For [release stamping](./code-cli-output.md#version-surface), use one top-level `SCRIPT_VERSION=...` or `$SCRIPT_VERSION = ...` assignment. Prefer an environment override, then Git metadata, then a fallback such as `0.0.0-unreleased`.

### Documentation

- Change documentation when a reader needs it to install, configure, use, operate, or recover the product.
- Treat help output, version output, logging text, and error text as the maintained shell CLI's user-facing documentation.
- Keep sparse inline comments around shell safety, quoting, platform differences, destructive operations, environment assumptions, and other non-obvious shell edge cases.
- Keep comments sparse; do not narrate ordinary shell syntax or duplicate help output in the source.

### Testing

Test pure decisions locally. Check syntax with the target shell. Exercise the shipped command in Leia for quoting, argument forwarding, streams, exit status, file effects, permissions and cleanup. Test PowerShell output in a pipeline. Repeat a flow across shells or platforms when their behavior differs. Avoid incidental help snapshots.

For [multiple commands](./code-cli-output.md#multiple-commands), check routing and option scope. Keep one observable flow per `examples/<scenario>/README.md`. Follow [Write a Leia scenario](./test-leia-scenario.md) for local setup, assertions and [invocation](./test-leia-scenario.md#run-leia). Run machine-changing scenarios in isolated CI by default.

### GitHub Actions

For CI-backed scenarios, use the [workflow example](../examples/ci-good-leia-pr-workflow.yml.md) in `.github/workflows/pr-examples-tests.yml`. Follow [Leia’s GitHub Actions guidance](./test-leia-scenario.md#github-actions) for the matrix, action inputs and cleanup. Put the shipped entrypoint on `PATH`. Add a Windows runner when behavior depends on Windows, such as reading the registry, or when the project requires it. A PowerShell command alone doesn't require Windows CI.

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
./dist/my-script.sh --help | grep -F 'USAGE: my-script.sh'

# should print a version string
test -n "$(./dist/my-script.sh --version)"
```

## Verification

- Run the applicable syntax and static checks below. Try help and version output. Verify changed placeholders, defaults, streams, logs and version reporting against the [output conventions](./code-cli-output.md).
- Check that failures explain what to do and reject invalid or destructive targets before acting.
- Run relevant scenarios, including each changed README, against the shipped command with the project's installed Leia. Check one observable flow per README.
- When reviewing scenario tooling, [assess Leia and `run-leia`](./code-tool-updates.md) where they apply.
- Verify Windows-specific behavior on a pinned Windows runner. Run portable PowerShell checks with `pwsh` on the existing runner.

When PowerShell is available, parse the changed script and run `PSScriptAnalyzer` if the project uses it. Exercise `-Help`, `-Version`, `-Debug` and explicit overrides with `pwsh -NoProfile`.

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

- To build a CLI the wrapper runs with Bun, see [Build a JavaScript or TypeScript CLI](https://github.com/tanaabased/canon/blob/main/guides/code-javascript-cli.md).
- To run the wrapper in a GitHub Actions job, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
