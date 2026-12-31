---
standard: test
owner: test
tags: [test, typescript, javascript, fixtures]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a TypeScript or JavaScript component test

**STANDARD:** [Testing](../standards/testing.md)

## Why

Two parts of a system can pass their own tests and still disagree about a default, a file format or an error. A component test exercises those parts together through the interface their caller uses. It can catch a broken handoff without installing the entire product.

## Before you start

Identify the supported call and a failure that isolated tests could miss. Check the local runner, setup, loaders and discovery patterns.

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

1. Trace one request from the caller through the real collaborators to an observable result or effect. Name the mistake that could happen between them. Skip another test if existing coverage already protects that behavior.
2. Pick input that makes the correct result differ from a plausible mistake. For example, choose a nondefault option whose loss would change the result. Determine the expected outcome independently of the implementation.
3. Choose any remaining [inventory](#inventory) rows needed for this task. Follow the templates using the project’s runtime, scripts and file patterns. Skip unneeded options.
4. Keep the collaborators under test real. Substitute only incidental dependencies and external services. Set up the smallest fixture that preserves the relevant behavior.
5. Invoke the subsystem through its normal interface. Check the result, error or external effect the caller relies on. When relevant, check what survives failure or what a second invocation changes.
6. Run the test in isolation and in the intended suite. Check that the runner discovers it and that state from another test cannot determine the outcome.

## Inventory

Use the package that owns the component suite unless another target directory was specified. Select only the files needed here. Check inherited settings and equivalent local files first, including `.mjs` configurations. Root-only rows apply only when the selected package is the repository root. The root `Brewfile` reads the runtime files beside it.

| Destination          | Template                                                       | When needed                                                                                                                      | Ownership |
| -------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | Required at the root for Bun development.                                                                                        | `starter` |
| `.editorconfig`      | [.editorconfig](../templates/.editorconfig.mtpl.txt)           | Optional at the repository root when setting up consistent editing for component tests.                                          | `starter` |
| `.gitattributes`     | [.gitattributes](../templates/.gitattributes.mtpl.txt)         | Optional at the repository root when component tests need explicit checkout or line-ending rules.                                | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | Optional when coverage, generated reports or test caches would otherwise appear in `git status`.                                 | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | Required at the root when developing or testing with Node.                                                                       | `starter` |
| `.prettierignore`    | [.prettierignore](../templates/.prettierignore.mtpl.txt)       | Optional when generated or literal files need to stay outside formatting checks.                                                 | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools.                                                      | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | Required when using ESLint on the suite. Use `lintkit` for ESLint 10.                                                            | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required when the suite needs dependencies, preparation or distinct component commands.                                          | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | Optional when the project uses Prettier for component tests and lacks shared settings. Preserve local overrides after `lintkit`. | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | Required when component specs or collaborators need type coverage.                                                               | `starter` |

## Rules

### Choose the boundary

| Risk                                                             | Appropriate check                                                                     |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| An isolated parser accepts a bad value.                          | A unit test with direct inputs.                                                       |
| A loader passes encoded text to the parser or forgets an option. | A component test with the real loader and parser.                                     |
| A Vue interaction emits the wrong event.                         | The project's Vue component suite, using Vue Test Utils and Vitest where appropriate. |
| An installed command cannot load its dependencies.               | An isolated consumer or installed journey, using Leia where it fits.                  |

Use the boundary each assertion exercises, even in a mixed file. A component can be entirely in memory. A single file or class can also own the interaction with a native API. Avoid adding a component suite solely because one function calls another.

### Fixtures and evidence

- Let the code under test make the decision. Give it the simplest representative input that can expose the failure. If a response is hard to reproduce accurately, consider a sanitized example from the real service. Check live compatibility separately when it matters.
- Use a real temporary directory, socket or child process when its native behavior is the point. Isolate resources per test. Register cleanup immediately after acquisition with a teardown hook or a `finally` block so a failed assertion leaves no files, handles or child processes behind. Control incidental time and avoid fixed sleeps.
- Check meaningful results. For a file update, read back the file and check any required preservation of content or mode. For a rejected request, check the protected effect never happened. Assert call order or exact messages only when the contract requires them.
- Preserve distinct safety, recovery and compatibility checks. Shrink fixtures and remove redundant permutations before extending timeouts. Move isolated edge cases into unit tests when the wiring adds no evidence.

### Placement and discovery

Put `<stem>.component.spec.ts` or `<stem>.component.spec.js` beside the entry point under test, matching its casing. Recommend migrating detached specs there. For a CLI, reserve `bin/` for thin launchers. Put specs beside the modules that implement the command.

Reserve `test/` for shared support and checks without one owner. Use the existing runner. For new standalone JavaScript or TypeScript coverage, prefer Mocha and `node:assert/strict`. Use a module or subsystem path for `describe` and a lowercase `should` phrase for each expected outcome.

If separate selection is useful, choose patterns that avoid double execution. A broad `**/*.spec.ts` pattern also matches `**/*.component.spec.ts`. Check the exclusions as well as the includes. Check any platform-specific suite separately. A test that asserts file permissions may belong in a native OS suite even when the rest of the subsystem is portable. For expensive suites, allow focused selection through the existing runner. Preserve build and fixture preparation for subsets and full coverage at the designated gate.

## Examples

A reader loads a list of names from text. A fake reader returns raw lines. The real loader must select the requested file and the real parser must remove blank lines and whitespace. In this project, the runner supports TypeScript imports and the spec sits next to `report.ts`.

```ts
import assert from 'node:assert/strict';

import { loadNames } from './report.ts';

describe('report', () => {
  it('should return the nonblank names from the selected report', async () => {
    const files = new Map([['team.txt', ' Jo\n\nSam ']]);
    const names = await loadNames('team.txt', async (path) => files.get(path) ?? '');
    assert.deepEqual(names, ['Jo', 'Sam']);
  });
});
```

A plain JavaScript suite can use the same test with its local import path. If the contract concerns file encoding or permissions, exercise the filesystem adapter in a temporary directory instead.

### Option forwarding

Suppose a merge operation combines arrays by index unless the caller chooses another fallback. Test the outer operation with `[80]`, `[443]` and a fallback of `concat`. Expect `[80, 443]`. A wrapper that drops the option produces `[443]`, even when every direct test of the array helper passes. One such case can cover forwarding without repeating the helper's full strategy matrix.

## Violations

This test bypasses both collaborators. It would pass even if the loader stopped calling the parser.

```js
const load = async () => ['Jo', 'Sam'];
assert.deepEqual(await load('team.txt'), ['Jo', 'Sam']);
```

**Corrected:**

```js
const names = await loadNames('team.txt', async () => ' Jo\n\nSam ');
assert.deepEqual(names, ['Jo', 'Sam']);
```

## Verification

Compare local runtime requirements with CI and package support ranges. The starter selects the Node major and installs the current Bun formula. Use the project’s pinned setup when exact versions are required. Where a patch pin just repeats a development default, consider tracking the major to reduce maintenance. Preserve pins needed for reproducibility and change versions only on request.

Check that the project’s commands pick up the effective settings for the component suite. Report missing required setup and any checks it prevents. Missing optional files are allowed.

Identify a wrong handoff the assertion would reject. For the report example, returning raw lines would leave whitespace and an empty name. In a disposable copy you can try that mistake, confirm the intended assertion fails, then restore the implementation and rerun. During a read-only review, trace the failure without editing the target.

Use the owning package's actual commands. For example, with Bun and Mocha and a separate component suite, run from the package root.

```sh
# should run the selected test with its real collaborators
bun run --bun mocha report.component.spec.ts

# should discover the same case in the component suite
bun run test:component

# should pass the project's lint and formatting checks
bun run lint

# should check types when the project includes the test
bun run typecheck
```

For a combined suite, run its normal test command. Confirm the expected cases actually ran, rerun to check repeatability and inspect cleanup. Report unavailable checks and any untested boundary.

## Related material

- To exercise behavior that requires the installed product, see [Write a Leia scenario](https://github.com/tanaabased/canon/blob/main/guides/test-leia-scenario.md).
- To isolate a single decision from its collaborators, see [Write a TypeScript or JavaScript unit test](https://github.com/tanaabased/canon/blob/main/guides/test-typescript-unit.md).
- To change how the modules under test work together, see [Design a TypeScript or JavaScript module](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-module.md).
- To test Vue rendering and user interactions, see [Test a Vue component](https://github.com/tanaabased/canon/blob/main/guides/test-vue-component.md).
- To run the component suite on pull requests, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
