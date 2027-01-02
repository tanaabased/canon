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

# should add the runtime only for a new unbundled standalone CLI
bun add @tanaab/clikit

# should add a lintkit-compatible compiler for a TYPESCRIPT CLI
bun add --dev typescript@6 @types/bun

# should add LEIA to a project that needs installed command scenarios
bun add --dev @lando/leia@^2
```

## Steps

1. Identify existing callers, inputs, results and exit codes. Follow [Design a command-line interface](./code-cli-output.md) for the decisions a command owns.
2. Use [`clikit`](https://github.com/tanaabased/clikit/blob/main/docs/authoring.md) for standalone commands with custom option handling, including small scripts. Keep an existing framework or host in charge of its interface. For those commands, consider the kit only for project-owned output and keep the existing documentation path. Adapt the [Bun starter](../templates/bun-cli.js). Choose a runtime dependency for unbundled consumers or a development dependency when the tool runs only during development or ships bundled.
3. A standalone script can pass its definition directly to `run`. Export an import-safe definition when generating documentation, sharing a command or testing its definition directly. Importing it must not parse arguments or start services. In the launcher, assign the returned status to `process.exitCode`. Keep job-specific validation and side effects in the handler.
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
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | Required for Tanaab projects. Seed `lintkit` at the owning root unless inherited.                                            | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required at the project root for the namespaced name and version. Add entrypoints, dependencies and build scripts as needed. | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | Required for Tanaab projects. Seed `lintkit` at the owning root unless inherited.                                            | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | Required when the command needs type checking. Keep existing emit and declaration configs separate.                          | `starter` |

## Rules

### Entrypoints

- Name installed commands and multi-command CLIs without a file extension, even when the entrypoint is JavaScript. Use `slug` for an installed single command and `sites` for `sites list`.
- Keep `.js` in the command name when callers run a single-purpose script by filename, such as `bun validate-skill.js --help`. When a CLI ships only as a script, show the actual launcher and filename in examples, such as `bun repository-policy.js inspect tanaabased/canon`.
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

For one job, use `{ name, command }`. Use a [command tree](https://github.com/tanaabased/clikit/blob/main/docs/commands.md) for separate jobs. Declare options and examples with their handler. Use the kit’s lazy loading for costly services. Let the kit handle help, parsing, environment overrides and diagnostics.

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

Pass the stamped release version to `clikit`. Leave it empty during development. Follow the [version rules](./code-cli-output.md#version-reporting).

### Documentation

Maintain descriptions, defaults, examples and warnings in the command definition. Review the installed [full help](./code-cli-output.md#help-output). For a published `clikit` manual, use `renderMarkdown(cli)` from `@tanaab/clikit/docs` for the root and pass a command path for each additional page. Keep generation separate from ordinary execution.

### Testing

Test the command’s decisions, including failure before a write. Check representative inputs through the real parser and verify output, diagnostics and exit status separately. Use [Leia](./test-leia-scenario.md) for installed launchers, argument forwarding and differences between runtimes. Run machine-changing scenarios only in isolated CI.

## Examples

### A single command

```ts
import { defineCommand, run } from '@tanaab/clikit';

const command = defineCommand({
  description: 'list the selected files.',
  options: {
    input: { type: 'list', env: true, default: [], description: 'add a file' },
  },
  run: ({ options }) => options.input.join('\n'),
});

export const cli = { name: 'files', command };
if (import.meta.main) process.exitCode = await run(cli);
```

With `FILES_INPUT=a,b files --input c --input d`, the command prints only `c` and `d`.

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
- Try `-h`, `--help`, version and maintained examples. Check changed defaults, optional placeholders, repeatable flags, environment precedence and release stamps against the [output conventions](./code-cli-output.md).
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
