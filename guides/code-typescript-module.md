---
standard: code
owner: code
tags: [code, typescript, javascript, modules]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
-->

# Design a TypeScript or JavaScript module

**STANDARD:** [Coding](../standards/coding.md)

## Why

A module gives callers one place to reach a capability without learning how its parts fit together. A clear interface lets you change the implementation without breaking imports, loading an unrelated host or maintaining the same decision in multiple places.

## Steps

1. Pick a real caller. Trace its import through any re-exports to the implementation. Identify the names, types, defaults, effects and errors the caller relies on. For a new module, sketch the smallest useful call first.
2. Find the nearest owner. Check existing implementations, tests, package entrypoints and local conventions. Keep the owner's language, including for a new file in a JavaScript package. Prefer TypeScript and ES modules for an independent implementation unless the host or distribution favors plain JavaScript. Convert existing code only on explicit request.
3. If setup is missing, choose the applicable [inventory](#inventory) rows. Follow the templates using the project’s runtime, scripts and file patterns. Skip unneeded options.
4. Decide what stays private and what callers need. Trace how collaborators pass values and options, including failure paths. Keep a cohesive implementation together. Extract a collaborator when it isolates an effect, removes conflicting implementations or gives independent consumers a shared owner.
5. Update affected imports, re-exports and type references together. Preserve supported names and paths unless a breaking change was authorized. Check callers through their normal entrypoints.

## Inventory

Use the package that owns the module unless another target directory was specified. Select only the files needed here. Check inherited settings and equivalent local files first, including `.mjs` configurations. Root-only options apply only when this package is the repository root.

| Destination          | Template                                                       | When needed                                                                                        | Ownership |
| -------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | Optional for a package that selects its own Bun runtime.                                           | `starter` |
| `.editorconfig`      | [.editorconfig](../templates/.editorconfig.mtpl.txt)           | Optional at the repository root when setting up consistent editing for module files.               | `starter` |
| `.gitattributes`     | [.gitattributes](../templates/.gitattributes.mtpl.txt)         | Optional at the repository root when module files need explicit checkout or line-ending rules.     | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | Optional when untracked build outputs or compiler state would otherwise show up in Git.            | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | Optional for a package that selects its own Node runtime.                                          | `starter` |
| `.prettierignore`    | [.prettierignore](../templates/.prettierignore.mtpl.txt)       | Optional when generated or literal files need to stay outside formatting checks.                   | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | Required when using ESLint on modules. Respect existing ESM and CommonJS boundaries.               | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required when dependencies, public exports, entrypoints or build scripts need setup.               | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | Optional when the project uses Prettier for module files and lacks shared settings.                | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | Required when the module needs type checking. Keep existing emit and declaration configs separate. | `starter` |

## Rules

### Placement

- Keep small capabilities flat. A single-purpose package can own its implementation and tests at the root. Preserve paths required by frameworks, package exports and established callers. TypeScript alone doesn't require a new `src/` directory.
- Add role directories only when useful. Use `bin/` for user commands, `scripts/` for automation, `lib/` for orchestration, `utils/` for independent helpers and a local `test/` for grouped suites. A focused spec can live next to the source.
- Move shared code only as far as its nearest common owner. Look for independent consumers or a shared contract that benefits from one implementation. Similar-looking code with different reasons to change can stay separate.

### Dependencies

- Keep entrypoints thin. Let the outer layer choose host services and pass them into reusable code. Importing a parser should not start a command, read credentials or require a plugin host.
- Use declared dependencies and public exports across package boundaries. Within a package, use direct local imports when routing them back through the public entrypoint would create a cycle. Investigate cycles for actual initialization failures or coupling before proposing a split.
- Prefer static imports for dependencies the build must include. Follow the package's resolution conventions. Unless tooling specifies otherwise, group built-ins, third-party and local imports in that order, separating groups with a blank line and sorting each by binding name.

### Public interface

- Keep types with their owner. Use `import type` and `export type` for type-only references. Check that types crossing a package boundary are available to consumers. A type reference can couple packages without loading code at runtime.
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

Only the reader needs to know about the parser. Another package can import `loadNames` through the supported entrypoint. Expose `parseNames` separately only if callers need it.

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

Check that the project’s commands pick up the effective settings for the module. Report missing required setup and any checks it prevents. Skip absent optional files.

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
