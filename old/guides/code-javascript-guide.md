# JavaScript and TypeScript

Use this guide when implementing JavaScript, TypeScript, and Bun modules and maintaining workspace, lint, formatting, and type-check baselines.

## Modules and functions

These rules apply most strongly to `utils/` and other low-coupling helpers, but they are also a good default for ordinary repo-authored modules. Use them as a default shape, not as a reason to force unnatural refactors when existing local structure is already clearer.

Keep small scopes flat. A focused spec can sit beside the module it exercises. Add role folders when they make the scope easier to navigate. Use `bin/` for commands people run, `scripts/` for automation entrypoints, `lib/` for orchestration, `utils/` for independent helpers, and a flat `test/` when grouping the scope’s tests helps. Preserve framework and package layouts and keep public entrypoints thin.

- Normalize raw input and options near the top of the function.
- Prefer early returns for empty, invalid, or trivial edge cases.
- Let data move forward through a small sequence of named constants.
- Default to `const` and keep mutable working variables rare.
- Clone before mutating arrays or objects that originated outside the current function.
- Keep side effects at the boundary. Read from the filesystem, environment, network, or child processes near the edge, then pass parsed data into smaller helpers.
- Keep cohesive functions together. Extract a module when that improves ownership, effect isolation, reuse, or independent testing.

- Add explicit types at public APIs and at external, stateful, or uncertain-data boundaries.
- Prefer inference for clear local constants and implementation details instead of annotating every value.
- Accept `unknown` at untrusted boundaries and narrow it before use; do not replace uncertainty with unconstrained `any`.
- Use `import type` for dependencies used only by the type system.
- Keep types with the module that owns them by default. Export shared types deliberately instead of creating a catch-all type bucket.

```ts
import type { Repository } from '../lib/repository.js';

export function repositorySlug(repository: Repository): string {
  return `${repository.owner}/${repository.name}`;
}
```

- Group imports in this order when they are present:
  1. Node built-ins
  2. third-party packages
  3. local or repo-provided modules
- Separate present import groups with a single blank line.
- Sort imports alphabetically within each group by imported binding name.
- Keep type-only imports within the appropriate group and use `import type` rather than creating a separate type-import group.

## Workspaces and development tools

Keep a private coordinator root with workspaces, one pinned Bun version, and one committed lockfile. Give each workspace its own exports, runtime dependencies, tests, and scripts that run from its directory. Declare sibling packages as workspace dependencies. Reserve root tests for intentional cross-package behavior.

From the root, use `bun run --workspaces --if-present test` to run every workspace’s test script where one exists. For a subset, use a filter such as `bun run --filter '@tanaab/one-utility' test`. Run the coordinator’s own lint and format checks explicitly.

When standardizing package contents, run `bun pm pack` from each publishable workspace and inspect its tarball for the intended runtime files, declarations, README, license, and package metadata. Stop at local inspection or a publication dry run.

When standardizing a JavaScript, TypeScript, or Bun repository, apply the shared baseline. Use the same Prettier configuration in editors, CI, and the CLI.

- Use flat ESLint config at the repo root.
- Run Prettier with `prettier --check` or `prettier --write` instead of routing formatting through ESLint.
- Use one shared JS/TS/Bun base, then add narrow overrides for CJS, tests, templates, TS, or Vue only when the repo actually needs them.
- Keep `typecheck` separate from `lint`; a successful Bun execution or build does not replace static type validation.
- Prefer `eslint-config-prettier` over `eslint-plugin-prettier` for shared repo defaults.
- Prefer `.js` config filenames in ESM repos; only fall back to `.mjs` when the repo cannot mark itself as ESM.

```json
{
  "scripts": {
    "lint:eslint": "bun run --bun eslint .",
    "format:check": "bun run --bun prettier . --check --ignore-unknown",
    "format:write": "bun run --bun prettier . --write --ignore-unknown",
    "lint": "bun run lint:eslint && bun run format:check"
  }
}
```

Use this shape by default when standardizing a repo. If an existing repo already exposes equivalent scripts, keep the names aligned unless there is a strong repo-specific reason not to.

When the repo owns TypeScript source, add this separate script without composing it into `lint`:

```json
{
  "scripts": {
    "typecheck": "bun run --bun tsc --noEmit"
  }
}
```

Report each missing item as baseline drift instead of treating this reference as an optional recommendation:

- files: `eslint.config.js`, `prettier.config.js`, and `.prettierignore`
- scripts: `lint:eslint`, `format:check`, `format:write`, and the composed `lint`
- development dependencies: `@eslint/js`, `eslint`, `eslint-config-prettier`, `globals`, and `prettier`
- Bun metadata: `packageManager`, `.bun-version`, and a committed `bun.lock`

When a selected layer imports more packages, report those packages too. The Vue layer requires `eslint-plugin-vue` and `vue-eslint-parser`.

When the repo owns `.ts` or `.tsx` source, excluding generated output, vendored code, and documentation templates, also report these missing items as drift:

- file: `tsconfig.json`
- script: `typecheck` using `bun run --bun tsc --noEmit`
- development dependencies: `typescript`, `typescript-eslint`, and `@types/bun`
- the TypeScript ESLint layer for `.ts` and `.tsx`
- test discovery that includes `.spec.ts` when the repo owns TypeScript tests

Use standalone Prettier with `printWidth: 100`, single quotes, semicolons, trailing commas, bracket spacing, parenthesized arrow parameters, preserved prose wrapping, and LF endings. For VitePress config JS/TS, use width 140 and `objectWrap: 'collapse'`. Put Prettier compatibility last in ESLint. Keep the TypeScript layer on non-type-aware recommended rules until the project accepts type-aware analysis costs.

## Implementation

- Identify the nearest owning scope and place modules with their callers and keep dependency direction explicit. Preserve cohesive local modules when a split offers no concrete benefit.
- In a workspace repo, treat each package as an owning scope, consume sibling packages through declared dependencies and public exports, and avoid relative imports into another package's private implementation.
- Keep aggregate packages thin: depend on leaf workspaces and re-export their public APIs instead of copying their utility implementations.
- Treat broader package, module, and Bun-runtime edits as support work for the owned JS or TS surface instead of the default authored pattern.
- Prefer Bun for a new JS implementation. Preserve the existing scope’s language during maintenance. Use TypeScript for new work when the repository already uses it, an external contract requires it, or the user selects it. Converting existing JavaScript is a separate decision.

- **[@tanaab/merge 1.x](https://github.com/tanaabased/merge/blob/main/README.md):** Prefer for deep object merging that needs explicit array strategies, on supported Bun or Node runtimes. It mutates its target, and `replace` merges arrays by index rather than replacing the whole array; preserve existing semantics and avoid adding a dependency for shallow composition.

## Documentation

- Change documentation when a reader needs it to install, configure, use, operate, or recover the product.
- Prefer JSDoc in JavaScript and contract-focused documentation in TypeScript for exported helpers, public wrappers, side effects, failure behavior, and non-obvious invariants when the code alone does not make the contract clear.
- Keep inline comments sparse and focused on surprising runtime behavior, mutation boundaries, integration assumptions, or failure modes.
- Do not add comments that merely restate names, obvious control flow, or local implementation details.

## Testing and usage example

- Run focused Mocha tests with Bun and check behavior under the declared consumer runtime when it differs.
- Keep a test when it would fail for a plausible regression in the behavior it claims to protect. Test coherent subsystem wiring through its boundary as a component; Mocha may run both layers. Keep units and components separately selectable when useful, without requiring a new suite for ordinary function composition.
- Derive the expected result from the contract independently of the code under test. If `--version` promises the package version, assert that its output equals `package.json`’s `version`. A stale version can still pass a SemVer pattern check.
- In a workspace repo, keep ordinary tests with their package and reserve root tests for intentional cross-package behavior.
- For package-contract tests, protect declared exports, required payload files, runtime dependencies, and supported consumer entrypoints using the prepared artifact. A source import or whole-file snapshot does not prove those contracts. Retain static payload checks and representative isolated consumer execution for their distinct risks; route CLI or native-host behavior to its owner, and justify additional installs by a consumer failure cheaper checks cannot detect.

Minimal generic example:

```js
import assert from 'node:assert/strict';

import normalizeTags from '../utils/normalize-tags.js';

describe('feature/utils/normalize-tags', () => {
  it('should drop empty values and lowercase tags', () => {
    assert.deepEqual(normalizeTags([' Docs ', '', null, 'API']), ['docs', 'api']);
  });
});
```

In GitHub Actions, run unit tests in `pr-unit-tests.yml`. Use Bun for development checks and run consumer-specific checks under the declared runtime. Prefer Ubuntu and macOS for developer-machine tooling. Use a supported versioned Windows runner only when Windows CI is a maintained target.

## Verification

- Confirm physical layout and dependency direction follow the ownership rules above, with a concrete benefit for module extraction.
- Confirm tests remain flat within their owning scope and are hoisted only with their implementation or for intentional cross-scope coverage.
- Confirm workspace packages use declared package boundaries, aggregate packages stay thin, and no package reaches into a sibling's private source paths.
- Confirm ESM and Bun defaults were preserved unless the repo or task explicitly requires another path.
- Confirm direct tests prioritize independently testable utility logic and do not absorb GitHub Action input-helper patterns.
- Run the repo's narrowest relevant lint, type-check, build, test, or smoke checks for the touched JS or TS surface, then re-inspect the changed boundaries for remaining drift.
