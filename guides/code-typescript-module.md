---
standard: code
owner: code
tags: [code, typescript, javascript]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Design a TypeScript or JavaScript module

**STANDARD:** [Coding](../standards/coding.md)

## Why

A module gives callers one place to reach a capability without learning how its parts fit together. A clear interface lets you change the implementation without breaking imports, loading an unrelated host or maintaining the same decision in multiple places.

## Before you start

Reuse a working environment. For local setup, put [Homebrew](https://brew.sh/) on `PATH`. Prepare the root `Brewfile` and applicable runtime files from [Inventory](#inventory) first. Run the following command at the repository root. For nested packages, reuse shared tools and request root changes separately.

```sh
# should install missing development tools from the root Brewfile
brew bundle install --file=./Brewfile --no-upgrade
```

For a Bun project with a committed lockfile, run this at the lockfile root if dependencies are missing.

```sh
# should install locked dependencies
bun install --frozen-lockfile
```

For new tooling, prepare `package.json` first. Add only missing dependencies for the selected tools at the owning package.

```sh
# should install the dependencies for the shared lint and format configuration
bun add -d @tanaab/canon eslint@10 prettier@3

# should add the compiler for TYPESCRIPT
bun add -d typescript

# should provide runtime declarations for TYPESCRIPT targeting BUN
bun add -d @types/bun
```

## Steps

1. Pick a real caller. Trace its import through any re-exports to the implementation. Identify the names, types, defaults, effects and errors the caller relies on. For a new module, sketch the smallest useful call first.
2. Find the nearest owner. For layout changes, [map the migration](#migrate-an-existing-layout). Check existing implementations, tests, package entrypoints and local conventions. Keep the owner's language, including for a new file in a JavaScript package. Prefer TypeScript and ES modules for an independent implementation unless the host or distribution favors plain JavaScript. Convert existing code only on explicit request.
3. Choose any remaining [inventory](#inventory) rows needed for this task. Follow the templates using the project’s runtime, scripts and file patterns. Skip unneeded options.
4. As a capability grows, move decisions and transformations out of long methods and into small functions you can test with plain inputs and outputs. Keep classes, components and entrypoints thin by composing those functions and handling effects at the boundary.
5. Update affected imports, re-exports and type references together. Preserve supported names and paths unless a breaking change was authorized. Check callers through their normal entrypoints.

## Inventory

Use the package that owns the module unless another target directory was specified. Select only the files needed here. Check inherited settings and equivalent local files first, including `.mjs` configurations. Root-only rows apply only when the selected package is the repository root. The root `Brewfile` reads the runtime files beside it.

| Destination          | Template                                                       | When needed                                                                                                                   | Ownership |
| -------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | Required at the root for Bun development.                                                                                     | `starter` |
| `.editorconfig`      | [.editorconfig](../templates/.editorconfig.mtpl.txt)           | Optional at the repository root when setting up consistent editing for module files.                                          | `starter` |
| `.gitattributes`     | [.gitattributes](../templates/.gitattributes.mtpl.txt)         | Optional at the repository root when module files need explicit checkout or line-ending rules.                                | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | Optional when untracked build outputs or compiler state would otherwise appear in `git status`.                               | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | Required at the root when developing or testing with Node.                                                                    | `starter` |
| `.prettierignore`    | [.prettierignore](../templates/.prettierignore.mtpl.txt)       | Optional when generated or literal files need to stay outside formatting checks.                                              | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools.                                                   | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | Required when using ESLint on modules. Respect existing ESM and CommonJS boundaries. Use `lintkit` for ESLint 10.             | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required when dependencies, public exports, entrypoints or build scripts need setup.                                          | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | Optional when the project uses Prettier for module files and lacks shared settings. Preserve local overrides after `lintkit`. | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | Required when the module needs type checking. Keep existing emit and declaration configs separate.                            | `starter` |

## Rules

### Project checks

Configure checks at the package or workspace that owns them. For ESLint 10 and Prettier 3.5 or later in major 3, use `lintkit` from `@tanaab/canon` 1.1.0 or later. Re-export the defaults from `@tanaab/canon/lint/eslint` and `@tanaab/canon/lint/prettier`. TypeScript and Vue support apply by file. Keep type checking separate.

When migrating, compare the old and new file lists and effective settings for representative files. Replace copied defaults, retain custom scripts and remove a dependency only after checking its other uses. Keep incompatible toolchains in place. Flag unexplained differences for review. Repeat the migration and verify it produces no further changes.

Match file patterns and globals to the sources and tests it maintains. Preserve local exclusions and exceptions. For example, a Vue snippet in documentation alone doesn’t require a Vue lint configuration. Use `.mjs` for ES module configs in a CommonJS package.

Point editors and CI at the same configuration. For gradual adoption, use `allowJs` to include JavaScript alongside TypeScript. Check types explicitly even when the build succeeds.

Use the root `.bun-version` and `.node-version` files for development and CI. Record the major of each runtime in use by default. Preserve intentional pins. Declare dependencies in the owning `package.json`. Commit configuration, manifest and lockfile changes together, including `bun.lock` for Bun projects. Keep existing `.tool-versions` entries aligned with the project’s runtime files. CI can pin a compatible release.

### Placement

- Start at the repository root. A small merge package needs only `index.ts`, `merge.ts`, `merge.spec.ts`, `merge-arrays.ts` and `merge-arrays.spec.ts` for its runtime and unit tests. Skip the extra `merge/` or `src/` layer.
- Group by capability as the code grows. In a catalog, treat each independently usable component as a root. Split larger capabilities again, as in `delivery/review/` and `delivery/publish/`. Add `lib/` or `utils/` inside a capability only when the distinction helps.
- Reserve `bin/` for thin command launchers and `scripts/` for automation at the owning root. Keep import-only modules out of both. Put command logic and its specs together outside `bin/`. Give executables a shebang and executable mode. Where root scripts distinguish internal commands from automation, use `-cli` and `-task` respectively before the extension.
- Trace callers before sharing. Two GitHub commands that parse SSH keys can keep the parser in `tools/github/`. A path check used across capabilities might belong in `paths/`. Prefer `shared/` or `common/` over root `lib/` or `utils/` only when there’s no clearer common owner.
- Keep unit specs beside the implementation and component specs beside the entry point. For example, `delivery/review/submit.ts` can have both `submit.spec.ts` and `submit.component.spec.ts`. Reserve `test/` for shared fixtures, harnesses or checks without one owner.

### Migrate an existing layout

1. Map each file to the behavior it owns. Trace imports, callers and tests. Recommend moving detached tests and regrouping role-first directories. Show old and proposed paths. Flag ambiguous owners before moving anything. For a layout-only migration, recommend function extractions separately.
2. Check what the destination inherits. A nested `package.json` can change module loading. For example, an ES module test moving into a CommonJS package may need `.spec.mts`. Check compiler settings and scoped agent instructions too.
3. Move an approved capability together with its tests. Preserve public imports and required host paths. Update imports, re-exports, file URLs, fixtures, suite names, local instructions and scripts together. Check that script globs still select only executable commands.
4. Compare the files each runner and CI job selects before and after. Account for every spec once per intended suite, including platform variants. Exclude dependencies and generated output. Check for collisions when CI groups by parent directory.
5. Check that type checking still covers the tests, production scans inspect only runtime code and builds keep specs out of published files. Verify public imports and rerun the affected suites.

### Dependencies

- Prefer one independently testable function per module when a decision stands on its own, even with a single caller. Export it for direct use inside the package. Keep tightly coupled details private and avoid splitting trivial expressions into files.
- Let the outer layer choose host services and pass them into reusable code. Importing a parser should not start a command, read credentials or require a plugin host.
- Use declared dependencies and public exports across package boundaries. Within a package, use direct local imports when routing them back through the public entrypoint would create a cycle. Investigate cycles for actual initialization failures or coupling before proposing a split.
- Use existing lint rules for consequential import boundaries. Allow narrow exceptions where an entrypoint wires independent modules together. Use `node:` for supported Node built-ins.
- Prefer static imports for dependencies the build must include. Follow the package's resolution conventions. Unless tooling specifies otherwise, group built-ins, third-party and local imports in that order, separating groups with a blank line and sorting each by binding name.

### Public interface

- Keep types with their owner. Use `import type` and `export type` for type-only references. Check that types crossing a package boundary are available to consumers. A type reference can couple packages without loading code at runtime.
- Use the documented contract, release policy and explicit decisions to assess compatibility. A version label alone cannot establish it. Preserve supported behavior unless the breaking change and migration are authorized. For experimental interfaces, update callers together and drop abandoned aliases.
- Keep public exports deliberate. For example, a runtime call to `merge()` can succeed even when removing the exported `Merge` type breaks downstream TypeScript callers. Re-export the underlying implementation where appropriate. Preserve return identity, mutation, error handling and option forwarding across wrappers. Trace an explicit nondefault value all the way to the receiving module. A caller using only defaults can hide a dropped option. Keep existing build workarounds until a consumer check shows they can be removed.
- In JavaScript, preserve the same runtime contract. Use JSDoc for non-obvious public behavior when it helps callers.

## Examples

A report reader accepts a function that loads text. Keep parsing independent of the filesystem so a CLI and a browser can share it. This TypeScript package supports explicit `.ts` imports.

`parse-names.ts`

```ts
export function parseNames(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}
```

`report.ts`

```ts
import { parseNames } from './parse-names.ts';

export type ReadText = (path: string) => Promise<string>;

export async function loadNames(path: string, read: ReadText): Promise<string[]> {
  return parseNames(await read(path));
}
```

A unit test in `parse-names.spec.ts` can cover blank lines with a string. A component test in `report.component.spec.ts` can check that the reader receives the requested path and its result reaches the parser. Only `loadNames` needs to appear in the package’s public exports.

## Violations

A JavaScript consumer imports a sibling package's private reader. Moving that file would break the consumer even if the package kept its public API unchanged.

```js
import { loadNames } from '../../reports/lib/report.js';
```

**Corrected:**

When the reports package declares this export and the consumer declares the dependency, use the package name.

```js
import { loadNames } from '@example/reports';
```

## Verification

Compare local runtime requirements with CI and package support ranges. The starter selects the Node major and installs the current Bun formula. Use the project’s pinned setup when exact versions are required. Where a patch pin just repeats a development default, consider tracking the major to reduce maintenance. Preserve pins needed for reproducibility and change versions only on request.

Check that the project’s commands pick up the effective settings for the module. Report missing required setup and any checks it prevents. Missing optional files are allowed.

When changing check coverage, test a disposable copy with one deliberate fault at a time, such as an undefined name, a formatting error or a type mismatch. Confirm the intended check catches the fault in that file and passes after the correction.

Exercise the same import and call as a consumer. Confirm the expected values exist at runtime, inputs reach their intended collaborators and importing the module doesn't start unrelated work. Check the affected callers and any stale paths after a move.

For the example above, run this in the module directory with Bun.

```sh
# should read and parse names through the public module
bun -e 'import { loadNames } from "./report.ts"; import assert from "node:assert/strict"; assert.deepEqual(await loadNames("names", async () => " Jo\n\nSam "), ["Jo", "Sam"])'
```

Run the project's applicable checks with dependencies installed. For example, from a Bun package with these scripts, use the focused test selection where available.

```sh
# should exercise affected consumers
bun run test

# should check code and formatting
bun run lint

# should check types when the project includes these files
bun run typecheck
```

If the change affects what ships, build the artifact and check the supported import from an isolated consumer under the promised runtime. Verify declarations for typed consumers. Report any unverified formats or unavailable checks. A source test alone cannot establish that a package ships the right exports.

## Related material

- To change the behavior of a single function, see [Write a TypeScript or JavaScript function](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-function.md).
- To test collaboration across the module boundary, see [Write a TypeScript or JavaScript component test](https://github.com/tanaabased/canon/blob/main/guides/test-typescript-component.md).
- To run lint and type checks on pull requests, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
- To prepare a GitHub Release for a separately published package, see [Prepare a GitHub Release](https://github.com/tanaabased/canon/blob/main/guides/release-preparation.md).
- To configure `npm` publishing for a separately packaged module, see [Configure `npm` releases](https://github.com/tanaabased/canon/blob/main/guides/release-npm-package.md).
