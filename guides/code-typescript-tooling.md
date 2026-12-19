---
standard: code
owner: code
tags: [code, typescript, javascript, bun]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
-->

# Configure JavaScript and TypeScript checks

**STANDARD:** [Coding](../standards/coding.md)

## Why

A shared setup lets contributors reproduce the same failures they see in CI. Separate commands tell them whether to fix a programming mistake, reformat a file or correct a type.

## Before you start

Find the package or project root that supplies the tools. Inspect its manifests, source extensions, test runner and existing checks. Keep working overrides and equivalent commands. Ignore generated files, vendored code and documentation examples when deciding which languages the project owns.

Reuse a working environment. For local setup, put [Homebrew](https://brew.sh/) on `PATH`. Prepare the root `Brewfile` and applicable runtime files from [Inventory](#inventory) first. Run only the commands you need at the repository root. For nested packages, reuse shared tools and request root changes separately.

```sh
# should install missing development tools from the root Brewfile
brew bundle install --file=./Brewfile --no-upgrade

# should show the active Bun version when the project uses Bun
bun --version

# should show the active Node version when the project uses Node
node --version
```

The starter selects the Node major and installs the current Bun formula. Check the versions against local requirements. If your shell picks another runtime, try `brew bundle exec --` before the command. If a required pin still differs, use the project’s pinned setup before running dependent checks.

## Steps

1. Run the base command at the tooling root. Omit dependencies already supplied by the project. Add the second set only for TypeScript projects targeting Bun. For another host, use its declarations in place of `@types/bun`.

   ```sh
   # should install the linter, formatter and shared configuration dependencies
   bun add -d eslint @eslint/js globals eslint-config-prettier prettier

   # should add the compiler, typescript lint rules and bun declarations
   bun add -d typescript typescript-eslint @types/bun
   ```

2. Follow the instructions in [eslint.config.js.mtpl.txt](../templates/eslint.config.js.mtpl.txt) and [prettier.config.js.mtpl.txt](../templates/prettier.config.js.mtpl.txt) to create or update `eslint.config.js` and `prettier.config.js` at that root. Use `.mjs` when the package treats `.js` as CommonJS. Select the TypeScript rules for owned TypeScript files and Mocha globals only where tests use them. Match the file patterns and runtime globals to the actual source and tests.
3. For TypeScript, follow [tsconfig.json.mtpl.txt](../templates/tsconfig.json.mtpl.txt) to set up `tsconfig.json`. Adapt the Bun defaults to the runtime, libraries and source directories. For Mocha globals in TypeScript tests, install `@types/mocha` and include `mocha` in the test project's `types`. Check that the runner discovers the TypeScript specs.
4. Merge the applicable patterns below into `.prettierignore`. Preserve local exclusions and their exceptions. Compare ESLint's ignores with the generated directories in the project.
5. Add the check scripts below to `package.json`. Point the editor and CI at the same configs. Commit the manifests, root lockfile and configuration together.

## Inventory

Select only the missing prerequisites for local setup at the repository root. Reuse existing configuration when it meets the project’s requirements.

| Destination     | Template                                             | When needed                                | Ownership |
| --------------- | ---------------------------------------------------- | ------------------------------------------ | --------- |
| `.bun-version`  | [.bun-version](../templates/.bun-version.mtpl.txt)   | Required for Bun development.              | `starter` |
| `.node-version` | [.node-version](../templates/.node-version.mtpl.txt) | Required when checks run on Node.          | `starter` |
| `Brewfile`      | [Brewfile](../templates/Brewfile.mtpl.txt)           | Required for local setup through Homebrew. | `starter` |

## Rules

- Keep ESLint responsible for code quality and run Prettier separately. Put `eslint-config-prettier` last so framework presets can't reintroduce formatting conflicts.
- Run type checking separately from lint and build. Keep the initial TypeScript lint rules independent of type analysis unless the project needs type-aware rules.
- Preserve JavaScript sources. `allowJs` lets TypeScript include JavaScript files. Enable `checkJs` only where the project intends to check them.
- Keep owned source and tests in scope. Limit overrides to the files that need them.

## Examples

A Bun project can expose these scripts. Add `typecheck` only for a project with a type-checking configuration.

```json
{
  "scripts": {
    "lint:eslint": "bun run --bun eslint .",
    "format:check": "bun run --bun prettier . --check --ignore-unknown",
    "format:write": "bun run --bun prettier . --write --ignore-unknown",
    "lint": "bun run lint:eslint && bun run format:check",
    "typecheck": "bun run --bun tsc --noEmit"
  }
}
```

A project with a VitePress site can start its `.prettierignore` with these entries.

```text
node_modules
dist
coverage
temp
.temp
cache
_site
.vitepress/cache
.vitepress/dist
bun.lock
```

## Violations

Running the write command in CI can hide formatting drift by fixing the checkout.

```json
{ "lint": "bun run lint:eslint && bun run format:write" }
```

**Corrected:**

```json
{ "lint": "bun run lint:eslint && bun run format:check" }
```

## Verification

Preserve CI pins and supported ranges. If aligning with Bun `1` or Node `26` would help, report the benefit as an optional update. Change versions only on request.

Compare the finished configs with the selected template branches and any local overrides. Check that every imported package is declared. From the tooling root, run the following commands or their local equivalents. Skip the final command when the project has no type checker.

```sh
# should reproduce the installation from the committed lockfile
bun install --frozen-lockfile

# should check code quality and formatting without writing files
bun run lint

# should check the configured sources without emitting build output
bun run typecheck
```

On a disposable copy, introduce an undefined JavaScript name, a formatting change or a type mismatch, one at a time. Confirm the corresponding check fails on the intended file and passes after you undo the change. A clean run that skipped the file leaves coverage unverified.

## Exceptions

When the project lints Vue components, add `eslint-plugin-vue` and `vue-eslint-parser`. Select the [Vue partial](../templates/eslint-vue.js.mtpl.txt) in the ESLint template. Keep one configuration file. For TypeScript scripts in Vue components, include `typescript-eslint` and keep the project's framework-specific type checker. A sample outside the lint scope doesn't require Vue tooling.
