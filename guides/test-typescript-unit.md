---
standard: test
owner: test
tags: [test, typescript, javascript]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a TypeScript or JavaScript unit test

**STANDARD:** [Testing](../standards/testing.md)

## Why

A unit test catches a wrong decision with a small example that explains the expected behavior. When it fails, you can reproduce the mistake without starting a service or installing the whole product.

## Before you start

Find the contract, nearby tests and the package's test command.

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
# should add MOCHA when starting a suite without an existing runner
bun add -d mocha

# should supply MOCHA declarations for TYPESCRIPT specs
bun add -d @types/mocha
```

## Steps

1. Name a plausible mistake and what it would cost the caller. Check existing coverage, including higher-level tests. Add a case when it provides useful protection beyond those checks.
2. Choose the smallest public input that exposes the mistake. Derive the expected result from the contract, an independently calculated example or an authoritative source such as package metadata.
3. Put `<stem>.spec.ts` or `<stem>.spec.js` beside the source, matching its casing. Recommend moving detached specs there. For a CLI, keep `bin/` for thin launchers and put specs beside the modules they call. Check imports and runner discovery after a move. Exclude `*.component.spec.*` from separate unit runs. Keep JavaScript suites in JavaScript unless migration was requested.
4. Choose any remaining [inventory](#inventory) rows needed for this task. Follow the templates using the project’s runtime, scripts and file patterns. Skip unneeded options.
5. Exercise the real decision. Assert the result or consequential effect, including an error or a prohibited write when relevant. Verify that a plausible wrong implementation would fail.

## Inventory

Use the package that owns the unit suite unless another target directory was specified. Select only the files needed here. Check inherited settings and equivalent local files first, including `.mjs` configurations. Root-only rows apply only when the selected package is the repository root. The root `Brewfile` reads the runtime files beside it.

| Destination          | Template                                                       | When needed                                                                                                                 | Ownership |
| -------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | Required at the root for Bun development.                                                                                   | `starter` |
| `.editorconfig`      | [.editorconfig](../templates/.editorconfig.mtpl.txt)           | Optional at the repository root when setting up consistent editing for unit tests.                                          | `starter` |
| `.gitattributes`     | [.gitattributes](../templates/.gitattributes.mtpl.txt)         | Optional at the repository root when unit tests need explicit checkout or line-ending rules.                                | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | Optional when coverage or runner caches would otherwise appear in `git status`.                                             | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | Required at the root when developing or testing with Node.                                                                  | `starter` |
| `.prettierignore`    | [.prettierignore](../templates/.prettierignore.mtpl.txt)       | Optional when generated or literal files need to stay outside formatting checks.                                            | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools.                                                 | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | Required when using ESLint on specs. Enable Mocha globals only when used. Use `lintkit` for ESLint 10.                      | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required when runner dependencies, test discovery or unit commands need setup. Reuse the existing runner.                   | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | Optional when the project uses Prettier for unit tests and lacks shared settings. Preserve local overrides after `lintkit`. | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | Required when unit specs need type coverage or test declarations.                                                           | `starter` |

## Rules

### Isolation

Supply fixed values for clocks, randomness, network responses and other incidental dependencies. Avoid real delays and live services. A stub can supply an input, but merely confirming that the stub returned its programmed answer proves nothing about the caller.

When the risk is how real modules cooperate, use a component test. For a Vue interaction, exercise the rendered component with the project's Vue suite. A pure helper used by that component can still have a unit test. Reserve installed product journeys for the supported entrypoint.

### Assertions

Check order, identity, mutation, exact wording or call counts only when the contract depends on them. For example, when a function promises to return the original array, use strict reference equality. A copy with identical contents would pass a deep comparison. A formatting function can own exact output. Its callers can check the relevant error code or context. For a reported version, compare with the declared version instead of a release literal or a pattern that accepts any version. Use synthetic versions for propagation tests.

Test the decision your adapter makes, such as whether to retry a failed call. Supply a controlled clock and assert the requested deadline instead of sleeping. Leave the dependency's own behavior matrix to its maintainers.

Keep exact checks for required redaction, denial, protocol fields and prohibited effects. For example, a rejected request must never invoke the writer, even if the response looks correct.

Keep distinct failures covered. Combine equivalent permutations and shrink expensive fixtures before extending timeouts. Don't add a case just because a helper exists. Before dropping a case, identify the protection that remains or explain why the risk no longer warrants it.

### Runner and discovery

Keep an effective local suite. For a new standalone suite, prefer Mocha with `node:assert/strict`. Use the module path relative to the repository or source root without its extension for `describe`. Start each case with lowercase `should` and describe the observable outcome. Check discovery for the actual extension. A broad `**/*.spec.js` can pick up tests from dependencies or generated output. Compare the files selected, even when every test passes.

## Examples

This TypeScript package uses a Mocha runner that resolves TypeScript imports. Its request limit defaults to 20 when omitted, accepts zero and rejects strings. The same assertions work in JavaScript with the local import path.

```ts
import assert from 'node:assert/strict';

import { requestLimit } from './request-limit.ts';

describe('request-limit', () => {
  it('should use the default when the limit is absent', () => {
    assert.equal(requestLimit(), 20);
  });

  it('should preserve an explicit zero', () => {
    assert.equal(requestLimit(0), 0);
  });

  it('should reject a numeric string', () => {
    assert.throws(() => requestLimit('0'), RangeError);
  });
});
```

For a JavaScript helper that reads only an object’s own settings, an empty object alone misses a common regression. Give the prototype a value that would reverse the expected result.

```js
it('should ignore inherited settings', () => {
  const env = Object.create({ FORCE_COLOR: '1' });
  assert.equal(booleanFromEnv(env, 'FORCE_COLOR', false), false);
});
```

## Violations

`assert.ok(requestLimit(0) <= 100)` passes even when the implementation substitutes the default and requests 20 records.

**Corrected:**

```js
assert.equal(requestLimit(0), 0);
```

## Verification

Compare local runtime requirements with CI and package support ranges. The starter selects the Node major and installs the current Bun formula. Use the project’s pinned setup when exact versions are required. Where a patch pin just repeats a development default, consider tracking the major to reduce maintenance. Preserve pins needed for reproducibility and change versions only on request.

Check that the project’s commands pick up the effective settings for the unit suite. Report missing required setup and any checks it prevents. Missing optional files are allowed.

Run the focused spec and confirm the owning suite discovers those cases. Check the reported case names or counts against the intended selection. A green run with no matching cases leaves the test unverified. For a Bun project using Mocha, substitute the real spec and project commands. Preserve required loaders, fixtures and runner settings.

```sh
# should run the selected cases in isolation
bun run --bun mocha request-limit.spec.ts

# should include the same cases in the normal test selection
bun run test

# should pass the project's lint and formatting checks
bun run lint

# should check types when the project includes these tests in its type check
bun run typecheck
```

Run only applicable checks. Report skipped checks and their effect on confidence. For a regression, reproduce the failure on the original behavior when practical, then verify the correction. A review can explain which assertion would fail without editing the implementation.

## Related material

- To test rendered Vue interactions, see [Test a Vue component](https://github.com/tanaabased/canon/blob/main/guides/test-vue-component.md).
- To change the decision under test, see [Write a TypeScript or JavaScript function](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-function.md).
- To exercise real collaborators together, see [Write a TypeScript or JavaScript component test](https://github.com/tanaabased/canon/blob/main/guides/test-typescript-component.md).
- To run the unit suite on pull requests, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
