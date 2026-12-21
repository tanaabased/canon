---
standard: code
owner: code
tags: [code, cli, javascript, typescript, bun]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
-->

# Build a JavaScript or TypeScript CLI

**STANDARD:** [Coding](../standards/coding.md)

## Why

A command can work from source and still fail after installation. Design the public interface and check the executable that users actually receive.

## Before you start

Identify the supported runtimes, callers, existing commands and shipped files. Reuse the project's tooling and [setup files](#inventory). Run only the commands needed for this change.

```sh
# should install missing system tools from the repository root
brew bundle install --file=./Brewfile --no-upgrade

# should restore the project's dependencies at the lockfile root
bun install --frozen-lockfile

# should add the libraries used by the Bun starter to the owning package
bun add ansis debug yargs-parser

# should add type checking for a TypeScript CLI when missing
bun add --dev typescript @types/bun

# should add Leia to a project that needs installed command scenarios
bun add --dev @lando/leia@^2
```

## Steps

1. Identify the public entrypoint, supported arguments, environment variables, streams and exit codes. Follow [Design command-line output](./code-cli-output.md) for help, colors, logging, version reporting, option precedence and machine-readable results.
2. Adapt the [Bun starter](../templates/bun-cli.js) when creating a command. For TypeScript, add types at parser, environment and runtime boundaries while keeping the same observable behavior. Reuse existing commands where possible.
3. Set the command name, debug namespace, version fallback, defaults, environment mapping, repeatable options and runner. Keep help aligned with the parser. Use `package.json` to point `bin` at the executable consumers receive.
4. Build for the declared runtime and [test the shipped command](#verification) outside the source tree.

## Inventory

Use the directory that owns the command unless another scope was requested. Reuse inherited settings. Root-only files belong at the repository root. Select only what this command needs.

| Destination          | Template                                                       | When needed                                                                                         | Ownership |
| -------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | At the root when the project uses Bun.                                                              | `starter` |
| `.editorconfig`      | [.editorconfig](../templates/.editorconfig.mtpl.txt)           | Optional at the repository root when setting up consistent editing for CLI files.                   | `starter` |
| `.gitattributes`     | [.gitattributes](../templates/.gitattributes.mtpl.txt)         | Optional at the repository root when CLI files need explicit checkout or line-ending rules.         | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | Optional when untracked build outputs or compiler state would otherwise show up in Git.             | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | Required at the root when developing or testing with Node.                                          | `starter` |
| `.prettierignore`    | [.prettierignore](../templates/.prettierignore.mtpl.txt)       | Optional when generated or literal files need to stay outside formatting checks.                    | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for local setup through Homebrew.                                   | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | Required when using ESLint on CLI files. Respect existing ESM and CommonJS boundaries.              | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required when dependencies, public exports, entrypoints or build scripts need setup.                | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | Optional when the project uses Prettier for CLI files and lacks shared settings.                    | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | Required when the command needs type checking. Keep existing emit and declaration configs separate. | `starter` |

## Rules

### Entrypoints

- Keep true CLI entrypoints in `bin/` when package metadata is in scope.
- Keep JavaScript or TypeScript CLI entrypoints friendly to `bun build` when the built artifact is the real product surface.
- Omit the hashbang and treat the file as an ordinary script when it does not expose normal CLI behavior.

### Implementation

- Put package CLI entrypoints in `bin/`, automation entrypoints in `scripts/`, orchestration in `lib/`, helpers in `utils/`, and flat tests in `test/` within the owning scope.
- Retain Bun source shebangs and let the build emit the consumer runtime shebang and target.
- Prefer static imports and avoid source-layout assumptions when the CLI is meant to ship as a `bun build` artifact.
- Preserve the existing source language unless the repo or user selects TypeScript; Bun may execute a `.ts` entrypoint directly, while shipped build artifacts should keep their declared JavaScript output contract.
- Directly executed files need a shebang and the executable bit. Keep scripts without a shebang non-executable.
- In Bun CLIs, prefer one shared styling mechanism for both semantic colors and branded colors so calling code only deals with style names, not raw ANSI escapes.

### Version reporting

- For releasable or user-facing CLIs that may be stamped by release automation, keep one injection-friendly top-level `SCRIPT_VERSION` declaration or assignment line in the entrypoint.
- In Bun or JavaScript CLIs, prefer `let SCRIPT_VERSION;` plus fallback initialization from git metadata or a hardcoded default when unstamped source still needs a usable `--version` value.
- When help text mentions a version flag, describe that it reports the current script version rather than presenting the resolved version as a default.
- Treat `SCRIPT_VERSION` as internal release metadata rather than a documented environment contract unless a repo explicitly opts into that behavior.

Set the build target explicitly. Use Node for a typical npm executable or Bun when promised to consumers. The build must emit the matching shebang and executable permissions without changing the source.

### Documentation

- Change documentation when a reader needs it to install, configure, use, operate, or recover the product.
- Treat `--help`, `--version`, displayed defaults, and maintained examples as the CLI's primary user-facing documentation.
- Keep sparse inline comments around non-obvious parser behavior, option precedence, environment handling, build-artifact assumptions, or shell/runtime edge cases.
- Keep README-backed Leia scenarios in `## Testing` unless a repo explicitly treats them as durable user-facing examples.
- Do not duplicate the full CLI contract in prose when help output and examples already expose it clearly.

### Testing

- Prefer Leia-backed example scenarios when the main risk is observable CLI behavior such as help output, exit status, file effects, or release-shaped entrypoint behavior.
- Keep one example flow per `examples/<scenario>/README.md` and assert the user-facing CLI contract rather than internal parser details.
- Use a [Leia](https://github.com/lando/leia) scenario for observable behavior through the actual command or installed host. Keep setup local to the example and assert the effect a user depends on.
- Consider adding `examples/AGENTS.md` separately when the suite needs durable examples-local editing rules.
- Use the shared testing layers: keep parser decisions in units and command wiring with injected external services in bounded components. Leia owns installed CLI product flows; reuse the existing runner for internal coverage.
- When the CLI ships as a built artifact, run Leia against its executable entrypoint outside the checkout under the declared consumer runtime. For Node targets, avoid Bun overrides that redirect the executable’s shebang.
- Retain distinct option/precedence, stdin, exit-status, stream, and file-effect contracts after consolidation. Parser edge cases belong in cheaper focused tests; installed cases must expose an entrypoint, packaging, or consumer-runtime failure those tests cannot catch. Repeated help snapshots or an install per parser permutation add little evidence unless the rendered text or installation difference is itself contractual.

Follow [Writing a Leia scenario](../old/guides/test-writing-leia-scenarios.md) for Leia 2.x setup and [invocation](../old/guides/test-writing-leia-scenarios.md#leia-version-script-and-invocation). Start with the [scenario README](../templates/leia-markdown-example-readme.md) and optional [editing guidance](../templates/leia-examples-agents.md). Keep machine-changing scenarios in isolated CI by default.

### GitHub Actions

- Use the preferred `run-leia` action after caller-owned preparation, with explicit scenarios, shell, retry, and stdin inputs.
- Run the tests above in the `.github/workflows/pr-examples-tests.yml` path when the CLI needs CI-backed scenario coverage.
- Keep the workflow centered on preparing the built CLI artifact, placing it on `PATH`, and running one Leia README per matrix entry. Use `setup-bun` for the harness and build; add `setup-node` when the CLI targets Node.
- Keep this as an automation projection of the package-level CLI test contract, not as general workflow-topology ownership.

Use the [scenario workflow example](../old/examples/ci-good-leia-pr-workflow.yml.md) with [run-leia v1](https://github.com/tanaabased/actions/blob/main/run-leia/README.md). The action manages temporary state and cleanup. The caller provides setup, artifacts and isolation. Preserve any behavior the action's inputs cannot express.

## Examples

### Repeatable options

For a repeatable option, select the source before normalizing the values. With `TANAAB_ITEM=a,b tool --item c --item d` the effective list is `["c", "d"]`. For a parser that leaves an absent option undefined:

```js
const items = values.item ?? env.TANAAB_ITEM?.split(',') ?? [];
```

### Command checks

Use the shipped command name and path in the scenario.

```bash
# should print help output
my-cli --help | grep -F 'Usage: my-cli'

# should print a version string
test -n "$(my-cli --version)"
```

## Verification

- Build the entrypoint, smoke help and version output, verify each scenario can run against the shipped command, run Leia-backed scenarios, and type-check when the repository owns TypeScript.
- Confirm source entrypoints use `#!/usr/bin/env bun`, built entrypoints use the declared consumer runtime shebang, and package `bin` resolves to the shipped artifact.
- Confirm any shipped JavaScript or TypeScript CLI remains `bun build`-friendly and does not depend on source-tree-only loading patterns.
- Confirm TypeScript CLI source passes the repo's type-check command before treating a successful Bun build as complete validation.
- Confirm help output, version output, and maintained examples remain the primary documentation surface for user-facing CLI behavior.
- Confirm help output, including dimmed optional usage placeholders and dimmed displayed default annotations, plus env precedence, repeatable-option behavior, and `SCRIPT_VERSION` shape match [the output conventions](./code-cli-output.md) when those surfaces changed.
- Confirm Leia-backed examples stay focused on observable CLI contract behavior and keep one scenario per README.
- Run each changed scenario using the repository’s installed Leia version.

For a project with a `leia` script, substitute the changed scenario’s path and run it only in an appropriate environment.

```sh
# should check the selected scenario against the prepared executable
bun run leia examples/command/README.md
```
