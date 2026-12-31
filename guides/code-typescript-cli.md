---
standard: code
owner: code
tags: [code, cli, javascript, typescript, bun]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Build a TypeScript or JavaScript CLI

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

# should add styling when using the starter’s colors
bun add ansis

# should add diagnostics when using a debug namespace
bun add debug

# should add missing declarations for TYPESCRIPT commands that import debug
bun add --dev @types/debug

# should add type checking for a TYPESCRIPT CLI when missing
bun add --dev typescript @types/bun

# should add LEIA to a project that needs installed command scenarios
bun add --dev @lando/leia@^2
```

## Steps

1. Identify the public entrypoint, supported arguments, environment variables, streams and exit codes. Follow [Design a command-line interface](./code-cli-output.md) for option precedence, prompts, quick and full help, styles, diagnostics and machine output.
2. Reuse an existing command or adapt the [Bun starter](../templates/bun-cli.js). Keep only the options, environment variables, helpers and dependencies the command uses. For example, drop the sample `--item` flag and its list handling unless the command accepts repeated values.
3. Set the command name, version reporting, defaults and runner. Match help to the parser and any debug namespace to the command. For TypeScript, type the parser, environment and runtime boundaries without changing behavior.
4. [Build for the distribution target](#distribution) and [test the shipped command](#verification) outside the source tree.

## Inventory

Use the directory that owns the command unless another scope was requested. Reuse inherited settings. Root-only files belong at the repository root. Select only what this command needs.

| Destination          | Template                                                       | When needed                                                                                                                  | Ownership |
| -------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | At the root when the project uses Bun.                                                                                       | `starter` |
| `.editorconfig`      | [.editorconfig](../templates/.editorconfig.mtpl.txt)           | Optional at the repository root when setting up consistent editing for CLI files.                                            | `starter` |
| `.gitattributes`     | [.gitattributes](../templates/.gitattributes.mtpl.txt)         | Optional at the repository root when CLI files need explicit checkout or line-ending rules.                                  | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | Optional when untracked build outputs or compiler state would otherwise show up in `git`.                                    | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | Required at the root when developing or testing with Node.                                                                   | `starter` |
| `.prettierignore`    | [.prettierignore](../templates/.prettierignore.mtpl.txt)       | Optional when generated or literal files need to stay outside formatting checks.                                             | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools.                                                  | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | Required when using ESLint on CLI files. Respect existing ESM and CommonJS boundaries. Use `lintkit` for ESLint 10.          | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required at the project root for the namespaced name and version. Add entrypoints, dependencies and build scripts as needed. | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | Optional when the project uses Prettier for CLI files and lacks shared settings. Preserve local overrides after `lintkit`.   | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | Required when the command needs type checking. Keep existing emit and declaration configs separate.                          | `starter` |

## Rules

### Entrypoints

- Keep one thin source entrypoint per command in `bin/`. Put testable decisions beside their capability and specs. Use `scripts/` for automation.
- Give `bin/tool.ts` a `#!/usr/bin/env bun` shebang and executable permissions. Run it directly during development with `./bin/tool.ts` or `bun bin/tool.ts`. Build each distribution from that same file.
- Omit the hashbang and treat the file as an ordinary script when it does not expose normal CLI behavior.

For saved commands, use a stable launcher or the configured `PATH`. Honor deliberate runtime pins and check compatibility before accessing operational state.

### Implementation

- Prefer static imports and avoid source-layout assumptions when the CLI is meant to ship as a `bun build` artifact.
- Default to TypeScript on Bun for new CLIs. Use Bash or PowerShell for a simple single-platform command when that avoids a runtime dependency. Preserve the existing language unless a conversion is requested.
- In Bun CLIs, prefer one shared styling mechanism for both semantic colors and branded colors so calling code only deals with style names, not raw ANSI escapes.

When capturing a subprocess, drain both streams continuously. Keep only bounded failure context and redact secrets across chunk boundaries. Preserve complete structured results and the original failure even if setup or diagnostic reporting fails. Test these cases when changing the capture path.

### Command routing

Keep a single command flat. For several commands, register each command’s options, description, examples and handler together. Show quick usage on bare invocation. Route to the selected command before loading expensive services. Resolve `-h` and `--help` at that level before initializing the application. Keep global and local flags distinct. Do not introduce a `help` command.

Use `debug` with a lowercase namespace per capability. Resolve [debug selection](./code-cli-output.md#logging-rules) from parsed options before starting handlers. Limit bare `--debug` to the tool’s namespaces. Use the attached form `--debug=tool:config` for selectors so the next word stays available as a command.

Check the installed launcher with `tool exec -- --debug` and with a leading separator if supported. Bun 1.4.4 consumes a leading `--` when launching a script. When a wrapper must forward arbitrary leading flags, use a named command before the separator or a launcher that preserves it. Never recover lost separators by guessing from flag names.

### Distribution

Use Node for a typical `npm` command. Choose Bun when consumers already require it. For direct downloads, compile a standalone executable for each supported platform.

| Target     | Build from the repository root                            | Shipped command                                  |
| ---------- | --------------------------------------------------------- | ------------------------------------------------ |
| Node       | `bun build bin/tool.ts --target=node --outfile=dist/tool` | Executable JavaScript with `#!/usr/bin/env node` |
| Bun        | `bun build bin/tool.ts --target=bun --outfile=dist/tool`  | Executable JavaScript with `#!/usr/bin/env bun`  |
| Standalone | `bun build bin/tool.ts --compile --outfile=dist/tool`     | Native executable without a shebang              |

`--target=node` can retain the Bun shebang. Adding a banner can leave two. Replace the first line in the Node output only, as in [Codex Tools](https://github.com/tanaabased/codex-tools/blob/main/build/build-task.ts). Run this step after a successful bundle.

```ts
import { chmod, readFile, writeFile } from 'node:fs/promises';

const cli = 'dist/tool';
const body = (await readFile(cli, 'utf8')).replace(/^#![^\n]*\n/, '');
await writeFile(cli, `#!/usr/bin/env node\n${body}`);
await chmod(cli, 0o755);
```

For `npm`, include the built file in the package and map the command to it in `package.json`, for example `"bin": { "tool": "dist/tool" }`. Use paths relative to the package root.

On Windows, let [`npm`](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#bin) generate the `.cmd` and `.ps1` launchers. Ship the [compiled `.exe`](https://bun.com/docs/compiler/executables) directly for standalone downloads. Add a custom shim only when the installer leaves callers without a working command.

### Version reporting

Keep one top-level `const SCRIPT_VERSION = '';` in the entrypoint. Stamp the release copy before bundling or compiling. Never reassign the constant. Keep `SCRIPT_VERSION` internal unless callers already rely on it. Print exactly one leading `v`. Follow the [version rules](./code-cli-output.md#version-reporting) for source and installed commands.

### Documentation

Follow the [help layout](./code-cli-output.md#help-output) for both views. Lead with the preferred form. Group equivalent inputs and give distinct operations separate `# should` comments and flag lists.

- Change documentation when a reader needs it to install, configure, use, operate, or recover the product.
- Treat `--help`, `--version`, displayed defaults, and maintained examples as the CLI's primary user-facing documentation.
- Keep sparse inline comments around non-obvious parser behavior, option precedence, environment handling, build-artifact assumptions, or shell/runtime edge cases.
- Do not duplicate the full CLI contract in prose when help output and examples already expose it clearly.

For a published reference, compare the installed command’s full help with the parser, including examples and environment overrides. Update the reference from that evidence. Keep quickstarts focused on first use.

### Testing

Test parser decisions and option precedence in units. Use component tests for command wiring with injected services. Keep the existing runner for those checks.

Use Leia to catch failures specific to the entrypoint, packaging or runtime. Run built executables outside the checkout under the declared consumer runtime. For Node, avoid Bun overrides that redirect the shebang. Cover distinct stdin, stream, help, exit status and file effects. Repeat installations or snapshot help only when those differences matter to callers.

For [multiple commands](./code-cli-output.md#multiple-commands), check routing and option scope. Keep one observable flow per `examples/<scenario>/README.md`. Follow [Write a Leia scenario](./test-leia-scenario.md) for local setup, assertions and [invocation](./test-leia-scenario.md#run-leia). Run machine-changing scenarios in isolated CI by default.

### GitHub Actions

For CI-backed scenarios, render the [workflow template](../templates/pr-examples-tests.yml.mtpl.txt) into `.github/workflows/pr-examples-tests.yml`. Follow [Leia’s GitHub Actions guidance](./test-leia-scenario.md#github-actions) for the matrix, action inputs and cleanup. Build the executable, put it on `PATH` and use `setup-bun` for the build and harness. Add `setup-node` for Node targets.

## Examples

### Repeatable options

For a repeatable option, select the source before normalizing the values. With `TANAAB_ITEM=a,b tool --item c --item d` the effective list is `["c", "d"]`. For a parser that leaves an absent option undefined:

```js
const items =
  values.item ??
  (env.TANAAB_ITEM ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
```

### Command checks

Use the shipped command name and path in the scenario.

```bash
# should print help output
my-cli --help | grep -Fx 'USAGE:'

# should print the release version with one leading v
my-cli --version | grep -E '^v[0-9]'
```

## Verification

- Run the source with Bun and type-check TypeScript separately. Build, then invoke the installed command or standalone executable directly outside the checkout. An explicit `node` or `bun` can hide a broken launcher. For Windows support, check the installed command in the supported shell, including an argument with spaces and a failing exit status.
- Try `-h`, `--help`, version and maintained examples. Check changed defaults, optional placeholders, repeatable flags, environment precedence and `SCRIPT_VERSION` against the [output conventions](./code-cli-output.md).
- Run relevant scenarios, including each changed README, against the shipped command with the project's installed Leia. Check one observable flow per README.

For a project with a `leia` script, substitute the changed scenario’s path and run it only in an appropriate environment.

```sh
# should check the selected scenario against the prepared executable
bun run leia examples/command/README.md
```

## Related material

- To extract a standalone parser or handler, see [Write a TypeScript or JavaScript function](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-function.md).
- To test an option or argument parser in isolation, see [Write a TypeScript or JavaScript unit test](https://github.com/tanaabased/canon/blob/main/guides/test-typescript-unit.md).
- To separate command registration from shared logic, see [Design a TypeScript or JavaScript module](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-module.md).
- To write a shell wrapper that forwards arguments and exit status, see [Build a shell CLI](https://github.com/tanaabased/canon/blob/main/guides/code-shell-cli.md).
- To check readiness and prepare a GitHub Release draft, see [Prepare a GitHub Release](https://github.com/tanaabased/canon/blob/main/guides/release-preparation.md).
- To check the packaged executable and configure `npm` publishing, see [Configure `npm` releases](https://github.com/tanaabased/canon/blob/main/guides/release-npm-package.md).
- To run CLI checks or synchronize the repository on release, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
