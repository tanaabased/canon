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

# Write a TypeScript or JavaScript function

**STANDARD:** [Coding](../standards/coding.md)

## Why

A caller needs to know what it can pass, what comes back and what might change. Writing a function around one decision makes it easier to handle unexpected inputs and keep existing callers working.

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

1. Read the closest caller, tests and public contract. Identify a normal result, a consequential edge case and any promised effects or failures. Resolve conflicting expectations before changing behavior.
2. Keep the language and conventions of the owning file or package. A new helper in a JavaScript module stays JavaScript. For a new independent implementation, prefer TypeScript unless plain JavaScript better fits the host or avoids an unnecessary build. Convert existing code only on an explicit migration request.
3. Choose any remaining [inventory](#inventory) rows needed for this task. Follow the templates using the project’s runtime, scripts and file patterns. Skip unneeded options.
4. Normalize inputs once, handle exceptional cases early and give intermediate decisions meaningful names. Keep the normal path easy to follow. Give an independent decision its own testable function. Keep details that only make sense together private.
5. Check the result through a real caller or a focused test. Check the original input too when callers depend on mutation or identity.

## Inventory

Use the package that owns the source file unless another target directory was specified. Select only the files needed here. Check inherited settings and equivalent local files first, including `.mjs` configurations. Root-only rows apply only when the selected package is the repository root. The root `Brewfile` reads the runtime files beside it.

| Destination          | Template                                                       | When needed                                                                                                                   | Ownership |
| -------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | Required at the root for Bun development.                                                                                     | `starter` |
| `.editorconfig`      | [.editorconfig](../templates/.editorconfig.mtpl.txt)           | Optional at the repository root when setting up consistent editing for source files.                                          | `starter` |
| `.gitattributes`     | [.gitattributes](../templates/.gitattributes.mtpl.txt)         | Optional at the repository root when source files need explicit checkout or line-ending rules.                                | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | Optional when new caches or generated files would otherwise appear in `git status`.                                           | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | Required at the root when developing or testing with Node.                                                                    | `starter` |
| `.prettierignore`    | [.prettierignore](../templates/.prettierignore.mtpl.txt)       | Optional when generated or literal files need to stay outside formatting checks.                                              | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools.                                                   | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | Required when using ESLint on owned source. Use `lintkit` for ESLint 10.                                                      | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required when the function needs a dependency or a missing check script.                                                      | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | Optional when the project uses Prettier for source files and lacks shared settings. Preserve local overrides after `lintkit`. | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | Required when the source is type-checked. Keep JavaScript checking opt-in.                                                    | `starter` |

## Rules

### Inputs and results

Distinguish missing values from valid values such as `0`, `false` or an empty string. Apply defaults only where the contract allows them. Preserve synchronous and asynchronous failure behavior, including rejection, cancellation and recovery where applicable.

In TypeScript, give public inputs and results explicit types. Narrow uncertain external values from `unknown` before use. Prefer inference for clear locals. In JavaScript, keep the same runtime checks and use [JSDoc](./docs-code-comments.md#api-comments) where the contract would otherwise be unclear. Types alone cannot validate data from a file or request.

### Effects and mutation

Prefer `const` and a short sequence of transformations. Preserve caller-owned values by default. Copy only what must change, including nested values if necessary. If callers rely on an in-place update or a returned reference, preserve that behavior and document it.

For deep merges with explicit array strategies, consider [`@tanaab/merge` 1.x](https://github.com/tanaabased/merge/blob/main/README.md). It mutates its target and `replace` merges arrays by index. Check those semantics against the caller's expectations. Use ordinary spread for shallow composition.

Keep filesystem, clock, network and environment access at the edge. Pass the relevant data into a decision when it can be tested independently. A small adapter can perform its own I/O. Introduce an extra abstraction only when it helps isolate an actual dependency.

## Examples

A request limit accepts whole numbers from zero through 100. Missing input uses the default. Invalid input must fail before the request leaves the process.

```ts
export function requestLimit(value: unknown = 20): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0 || value > 100) {
    throw new RangeError('Expected an integer from 0 through 100');
  }
  return value;
}
```

In a JavaScript module that accepts an already validated list, make a sorted copy so another caller can still use the original order.

```js
export function orderedNames(names) {
  return [...names].sort();
}
```

An async adapter can read a file once and pass the text to a separate transformation. The parser accepts ordinary strings in a unit test. Exercise the actual file read only when testing the adapter's filesystem behavior.

`parse-names.js`

```js
export function parseNames(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}
```

`report.js`

```js
import { readFile } from 'node:fs/promises';

import { parseNames } from './parse-names.js';

export async function loadNames(path) {
  return parseNames(await readFile(path, 'utf8'));
}
```

## Violations

`return options.retries || 3` silently enables retries when a caller explicitly asked for zero. If both `null` and `undefined` mean “use the default,” use a nullish fallback.

**Corrected:**

```js
return options.retries ?? 3;
```

## Verification

Compare local runtime requirements with CI and package support ranges. The starter selects the Node major and installs the current Bun formula. Use the project’s pinned setup when exact versions are required. Where a patch pin just repeats a development default, consider tracking the major to reduce maintenance. Preserve pins needed for reproducibility and change versions only on request.

Check that the project’s commands pick up the effective settings for the source file. Report missing required setup and any checks it prevents. Missing optional files are allowed.

Exercise normal, missing and invalid inputs where supported. Confirm callers see the promised result, error and side effects. For the limit example, omission gives 20, zero stays zero and the string `"0"` throws.

Run the owning project's focused tests and applicable lint and formatting checks. Run its type checker for TypeScript and for JavaScript included in the checked project. A passing build alone can miss type errors. For example, in a Bun project with Mocha, a combined lint and formatting script and a separate type check, run from the package root with dependencies installed. Substitute the actual spec and use the project's runner if it needs setup.

```sh
# should exercise the function through its focused spec
bun run --bun mocha request-limit.spec.ts

# should pass the package's lint and formatting checks
bun run lint

# should check types when this source belongs to a typed project
bun run typecheck
```

Report any unverified behavior or unavailable check. Keep project-wide tooling changes separate from a function edit.

## Related material

- To test the function’s decisions in isolation, see [Write a TypeScript or JavaScript unit test](https://github.com/tanaabased/canon/blob/main/guides/test-typescript-unit.md).
- To change imports, exports or responsibilities across modules, see [Design a TypeScript or JavaScript module](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-module.md).
