---
standard: code
owner: code
tags: [code, cli, shell, powershell]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
-->

# Build a Bash or PowerShell CLI

**STANDARD:** [Coding](../standards/coding.md)

## Why

A wrapper can change what runs by dropping an empty argument or hiding a failing exit status. Keep the command predictable in interactive shells, pipelines and automation.

## Before you start

Identify the supported runtimes, callers, existing commands and shipped files. Reuse the project's tooling and [setup files](#inventory). Run only the commands needed for this change.

```sh
# should install missing system tools from the repository root
brew bundle install --file=./Brewfile --no-upgrade

# should install ShellCheck for Bash development on Homebrew
brew install shellcheck

# should add Leia to a project that needs installed command scenarios
bun add --dev @lando/leia@^2
```

For PowerShell changes use the supported `pwsh` version where available. A shell command does not require Bun just because the test harness uses it.

## Steps

1. Identify the public entrypoint, supported arguments, environment variables, streams and exit codes. Follow [Design command-line output](./code-cli-output.md) for help, colors, logging, version reporting, option precedence and machine-readable results.
2. Adapt the [Bash starter](../templates/bash-cli.sh) or copy the fenced source from the [PowerShell starter](../references/powershell-cli-example.ps1.md). Set the name, description, version fallback, help, environment mapping, argument handling and main runner for the actual command.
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
| `Brewfile`       | [Brewfile](../templates/Brewfile.mtpl.txt)             | Required at the repository root for local setup through Homebrew.                           | `starter` |
| `package.json`   | [package.json](../templates/package.json.mtpl.txt)     | Only when this project owns the Leia harness.                                               | `starter` |

## Rules

### Entrypoints

- Keep changes on the maintained shell contract and preserve supported platform behavior unless the request changes it.

### Implementation

- Keep thin process wrappers in shell. Move complex structured data handling into testable code when the shell no longer fits the implementation.
- Directly executed files need a shebang and the executable bit. Keep scripts without a shebang non-executable.
- In shell, prefer `tty_*` helpers or variables such as `tty_tp`, `tty_ts`, `tty_dim`, `tty_bold`, `tty_green`, `tty_red`, and `tty_yellow`.
- In PowerShell CLIs, prefer one small local helper layer that exposes the shared style names `bold`, `dim`, `green`, `red`, `yellow`, `tp`, and `ts` while still using conventional PowerShell parameters such as `-Force` and `-Help`.
- In PowerShell CLIs, normalize `-Debug`, repo-specific debug env vars, and an already-enabled `$DebugPreference` into native `Write-Debug` output instead of inventing a second debug channel.
- Preserve the distinction between an omitted switch and an explicit `-Force:$false`. An explicit `-Item` list replaces the environment list.

### Version reporting

- For releasable or user-facing CLIs that may be stamped by release automation, keep one injection-friendly top-level `SCRIPT_VERSION` declaration or assignment line in the entrypoint.
- In shell CLIs, prefer a single top-level `SCRIPT_VERSION=...` or `$SCRIPT_VERSION = ...` assignment that resolves environment override first, then git metadata, then an unreleased fallback such as `0.0.0-unreleased`.
- When help text mentions a version flag, describe that it reports the current script version rather than presenting the resolved version as a default.
- Treat `SCRIPT_VERSION` as internal release metadata rather than a documented environment contract unless a repo explicitly opts into that behavior.

### Documentation

- Change documentation when a reader needs it to install, configure, use, operate, or recover the product.
- Treat help output, version output, logging text, and error text as the maintained shell CLI's user-facing documentation.
- Keep sparse inline comments around shell safety, quoting, platform differences, destructive operations, environment assumptions, and other non-obvious shell edge cases.
- Keep README-backed Leia scenarios in `## Testing` unless a repo explicitly treats them as durable user-facing examples.
- Keep comments sparse; do not narrate ordinary shell syntax or duplicate help output in the source.

### Testing

- Prefer Leia-backed example scenarios when the main risk is observable shell CLI behavior such as output, file mutation, permissions, exit status, or wrapper behavior.
- Keep one README scenario per observable shell flow and assert the user-facing contract instead of internal implementation details.
- Use a [Leia](https://github.com/lando/leia) scenario for observable behavior through the actual command or installed host. Keep setup local to the example and assert the effect a user depends on.
- Consider adding `examples/AGENTS.md` separately when the suite needs durable examples-local editing rules.
- Use the shared testing layers to keep isolated decisions and bounded subsystems below installed shell CLI flows in Leia. Retain `shellcheck` and PowerShell parse checks for their named static invariants; they do not establish runtime behavior.
- Preserve distinct quoting, argument forwarding, exit propagation, permissions, cleanup, and supported-shell behavior when consolidating scenarios. Test pure decisions cheaply; justify installed or platform runs by shell/OS behavior fakes cannot establish. Replaying the same wrapper path without a different contract or snapshotting incidental help formatting is low value; parser correctness and host-shell guarantees are not substitutes for the wrapper's own effects.

Follow [Writing a Leia scenario](../old/guides/test-writing-leia-scenarios.md) for Leia 2.x setup and [invocation](../old/guides/test-writing-leia-scenarios.md#leia-version-script-and-invocation). Start with the [scenario README](../templates/leia-markdown-example-readme.md) and optional [editing guidance](../templates/leia-examples-agents.md). Keep machine-changing scenarios in isolated CI by default.

### GitHub Actions

- Use the preferred `run-leia` action after caller-owned preparation, with explicit scenarios, shell, retry, and stdin inputs.
- Run the tests above in the `.github/workflows/pr-examples-tests.yml` path when the shell CLI needs CI-backed scenario coverage.
- Keep the workflow centered on preparing the shipped entrypoint, exposing it on `PATH`, and running one Leia README per matrix entry.
- Do not infer Windows CI support from a PowerShell entrypoint, wrapper, or template. Add a Windows runner only when the user or repository policy explicitly requests it, and then use a supported versioned label rather than `windows-latest`.
- Keep this as an automation projection of the shell CLI test contract, not as general workflow-topology ownership.

Use the [scenario workflow example](../old/examples/ci-good-leia-pr-workflow.yml.md) with [run-leia v1](https://github.com/tanaabased/actions/blob/main/run-leia/README.md). The action manages temporary state and cleanup. The caller provides setup, artifacts and isolation. Preserve any behavior the action's inputs cannot express.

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
./dist/my-script.sh --help | grep -F 'Usage: my-script.sh'

# should print a version string
test -n "$(./dist/my-script.sh --version)"
```

## Verification

- Run available static or parse checks, smoke help and version output, verify each scenario can run against the shipped command, and execute the relevant Leia scenarios.
- Confirm help output, version output, logging text, and error text remain the primary documentation surface for user-facing shell behavior.
- Confirm help output, including dimmed optional usage placeholders and dimmed displayed default annotations, plus stream usage and version-reporting shape match [the output conventions](./code-cli-output.md) when those surfaces changed.
- Run targeted `shellcheck` or the closest equivalent when the repo maintains shell as a real surface.
- Confirm failures are actionable and destructive or nonsensical targets are rejected early.
- Confirm Leia-backed examples stay focused on observable shell contract behavior and keep one scenario per README.
- Run each changed scenario using the repository’s installed Leia version.
- Confirm PowerShell coverage remains portable or opportunistic unless Windows CI was explicitly requested; if requested, confirm the workflow uses a versioned Windows runner label rather than `windows-latest`.

When PowerShell is available, parse the changed script and run `PSScriptAnalyzer` if the project uses it. Exercise `-Help`, `-Version`, `-Debug` and explicit overrides with `pwsh -NoProfile`.

For a Bash command, substitute its path and run the applicable static checks.

```sh
# should check Bash syntax and common shell mistakes
bash -n bin/command.sh && shellcheck bin/command.sh
```

For a project with a `leia` script, substitute the changed scenario’s path and run it only in an appropriate environment.

```sh
# should check the selected scenario against the prepared executable
bun run leia examples/command/README.md
```
