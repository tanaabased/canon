---
standard: code
owner: code
tags: [code, javascript, typescript, bun, ci]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Build a GitHub Action

**STANDARD:** [Coding](../standards/coding.md)

## Why

Build an action when several jobs need to do the same thing with one `uses:` step. Callers can supply inputs and use the result without copying setup commands or learning where you keep the implementation.

## Before you start

Find a real caller. Identify the result it needs, the supported runners, permissions, credentials and any external changes. Check whether an existing action already does the job. Use a reusable workflow when you need to control jobs, runners or approvals. Skip package setup for shell-only actions and entries that share catalog tooling.

Reuse a working environment. For local setup, put [Homebrew](https://brew.sh/) on `PATH`. Prepare the root `Brewfile` and applicable runtime files from [Inventory](#inventory) first. Run the following command at the repository root. For nested packages, reuse shared tools and request root changes separately.

```sh
# should install missing development tools from the root Brewfile
brew bundle install --file=./Brewfile --no-upgrade
```

For a Bun project with a committed lockfile, run this at the lockfile root if dependencies are missing.

```sh
# should install locked dependencies without running release hooks
bun install --frozen-lockfile --ignore-scripts
```

## Steps

1. Choose the action directory and release scope. Give a new action its own repository when it has strong potential for adoption outside the original project, even if a catalog would simplify releases. Use the same contract in all three layouts.

   | Layout     | Action directory                  | Caller example                         | Release scope                             |
   | ---------- | --------------------------------- | -------------------------------------- | ----------------------------------------- |
   | Standalone | Repository root                   | `tanaabased/prepare-release-action@v1` | Own tags and optional Marketplace listing |
   | Catalog    | One visible folder per action     | `tanaabased/actions/setup-bun@v1`      | Shared catalog tags                       |
   | Local      | Usually `.github/actions/<name>/` | `./.github/actions/build-dist`         | Caller checkout                           |

2. Choose any remaining [inventory](#inventory) rows needed for this task. Follow the templates using the project’s runtime, scripts and file patterns. Skip unneeded options.
3. For composite actions, follow the [action template](../templates/action.yaml.mtpl.txt) for new metadata and use it to check existing metadata. Keep one file, `action.yaml` or the repository's existing spelling, such as `action.yml` in the Tanaab catalog. Preserve equivalent descriptions and input ordering. Keep the runtime and metadata structure of existing JavaScript and Docker actions.
4. Check existing callers before changing inputs, outputs or defaults. Implement the steps and [test the candidate](#testing) from a caller’s checkout.
5. For a public action, check the adjacent `README.md` against the working call. Use the shared README template’s `action` layout when writing that page. A local helper can use its call site as documentation.

## Inventory

Use the action’s package unless another target directory was specified. Skip setup for shell-only actions and actions using shared catalog tooling. Select only the files needed here. Check inherited settings and equivalent local files first, including `.mjs` configurations. Root-only rows apply only when the selected package is the repository root. The root `Brewfile` reads the runtime files beside it.

| Destination          | Template                                                       | When needed                                                                                                                   | Ownership |
| -------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)             | Required at the root for Bun development.                                                                                     | `starter` |
| `.editorconfig`      | [.editorconfig](../templates/.editorconfig.mtpl.txt)           | Optional at the repository root when setting up consistent editing for action files.                                          | `starter` |
| `.gitattributes`     | [.gitattributes](../templates/.gitattributes.mtpl.txt)         | Optional at the repository root when action files need explicit checkout or line-ending rules.                                | `starter` |
| `.gitignore`         | [.gitignore](../templates/.gitignore.mtpl.txt)                 | Optional for temporary outputs. Keep shipped bundles tracked.                                                                 | `starter` |
| `.node-version`      | [.node-version](../templates/.node-version.mtpl.txt)           | Required at the root when developing or testing with Node.                                                                    | `starter` |
| `.prettierignore`    | [.prettierignore](../templates/.prettierignore.mtpl.txt)       | Optional when generated or literal files need to stay outside formatting checks.                                              | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)                     | Required at the repository root for core and project-specific system tools.                                                   | `starter` |
| `eslint.config.js`   | [eslint.config.js](../templates/eslint.config.js.mtpl.txt)     | Required when ESLint checks action code. Use `lintkit` for ESLint 10.                                                         | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)             | Required when action scripts need dependencies, build commands or tests.                                                      | `starter` |
| `prettier.config.js` | [prettier.config.js](../templates/prettier.config.js.mtpl.txt) | Optional when the project uses Prettier for action files and lacks shared settings. Preserve local overrides after `lintkit`. | `starter` |
| `tsconfig.json`      | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)           | Required when the action has type-checked sources.                                                                            | `starter` |

## Rules

### Layout and runtime

- When callers repeat the same setup or decision, put it in the action that provides the result. For example, a Homebrew setup action can put `brew` on `PATH` and refresh it once. Each project chooses what to install.
- Prefer a composite action. Keep short shell commands inline and give each `run` step a shell. For substantial logic, prefer Bun with an ESM entrypoint in `scripts/`, helpers with the action and specs beside their source. Use the host runtime when needed, especially for runtime installers. Read project versions from `.bun-version` and `.node-version`. Keep any matching `.tool-versions` entries aligned.
- In a catalog, reserve visible top-level directories for actions. Keep helpers with the action that uses them. In catalogs that package `.lib/`, group shared code by capability there, as in `.lib/agent-system/`. Put repository checks in `.github/scripts/`. Compose sibling actions through their public interface using `$/<name>` on supported runners so they follow the same revision. For example, use `$/setup-bun` in the Tanaab catalog and [setup-bun](https://github.com/tanaabased/actions/blob/main/setup-bun/README.md) at `v1` from a standalone action. Avoid circular setup dependencies.
- Resolve bundled files from `"$GITHUB_ACTION_PATH"` and caller files from explicit inputs or the workspace. Actions must work in another checkout without access to the author's dependencies. Run self-contained scripts directly. When dependencies require bundling, ship the entrypoint named by the wrapper and any linked maps at the published ref. Keep package exports aligned when also shipping a package. For committed bundles, run the build during preparation and check for drift. Type-check TypeScript separately.

### Inputs and outputs

- Use [GitHub metadata](https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax) for descriptions, defaults and output mappings. Validate required values and combinations before changing anything. Pass caller data through step `env` or `with` and quote shell expansions.
- Prefer [Actions Toolkit](https://github.com/actions/toolkit) helpers in JavaScript and TypeScript. Use `@actions/core` for inputs (`getInput`, `getBooleanInput`, `getMultilineInput`), outputs, masking, annotations and failures. Use `@actions/github` for event context and authenticated API calls. For shell steps use native workflow commands and environment files such as `GITHUB_OUTPUT`, `GITHUB_ENV` and `GITHUB_PATH`.
- In a composite step, map the inputs read by toolkit getters to `INPUT_*` environment variables. Preserve hyphens. Give each output-producing step an ID and expose its output through the metadata.

### Diagnostics and dry runs

- Give new public actions a `debug` input. Accept only `auto` (default), `true` or `false`. In automatic mode follow [RUNNER_DEBUG](https://docs.github.com/en/actions/reference/workflows-and-actions/variables) equal to `1`. Explicit values override that signal. Reuse the catalog's resolver where available. Forward the resolved value to helpers and composed actions that support it.
- When later steps need debug settings, use the resolved mode to supply documented defaults through `GITHUB_ENV`. Preserve explicit caller values and skip those defaults when debugging is off. Keep settings used only during setup local.
- Use `core.debug` or `::debug::` for runner diagnostics. For explicit verbose output with runner logging off, emit safe informational messages. Keep failures actionable in every mode. Preserve exit status, cleanup, retries and outputs. Never log secrets, full environments or shell traces. Leave caller commands unchanged.
- For actions that change external systems, expose `dry-run` with a default of `'false'`. Validate the same inputs and local artifacts, use native previews where available and return locally knowable outputs without publication credentials or external writes. Caller commands can still have side effects. Use safe fixtures. Omit this switch for purely local work. Preserve existing controls such as `sync: false` where callers depend on them.

### Testing

Test the action’s promises in its own caller tests. In consuming workflows, trust a successful step and check only what the project adds. For example, test runtime selection in `setup-bun` and let consumers run `bun install` directly.

- Unit-test input parsing with the project's test runner. Cover defaults, overrides, missing values and malformed inputs. Use the exact environment keys and restore any you change. For inline shell, exercise the relevant step with controlled inputs. There's no need to extract a helper just for the test.
- Exercise the checked-out action on supported runners with `uses: ./` at the root or `uses: ./<path>` for a subdirectory. Use it for the project’s own work when possible. Try a default and an override where available. Check the result from a later step, including any promised environment changes. A helper test alone can miss a broken input mapping.
- Keep runner assertions short. Name each effect and fail with a nonzero exit status when it is missing. Use `if: always()` only when an independent check still makes sense after failure. An error annotation alone does not fail a step.
- Where supported, check that debug follows the runner, honors explicit overrides and rejects invalid values without disclosing them. Compare failure and cleanup behavior with diagnostics on and off. Use a fake secret and check that it never appears in logs.
- Check dry runs without publication credentials. Verify that the expected local result exists and the external destination stays unchanged. With a fake destination, check that a malformed `dry-run` value fails before any write. Confirm real writes during an authorized release. Leave job design, triggers, permissions and gates to the workflow author and publication to the release owner.

### Distribution

- Distribute the action through `git` tags. Publish to `npm` only if the project also ships a separate package.
- Use the [GitHub release status](../standards/releases.md#github-releases) to decide which [channels](../standards/releases.md#channels) move. Scope rolling tags to the action’s major version, e.g. `v1` for `stable` and `v1-edge` for `edge`. A catalog shares these tags across its actions. For a compatible maintenance fix, move only the major-specific tag the maintainer explicitly selects.
- With [immutable releases](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/using-immutable-releases-and-tags-to-manage-your-actions-releases), keep the movable alias separate from the release tag.
- For [Marketplace publication](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/publish-in-github-marketplace), use a public repository with one root metadata file, an available action name and a caller-ready README. Check the publisher agreement and select the listing and category when publishing the release. Nested actions don't get individual listings.

## Examples

### Connect a composite input and output

For a single-line title, pass the input through the environment and expose the step result.

```yaml
inputs:
  title:
    description: Title to measure
    required: true
outputs:
  length:
    description: Title length
    value: ${{ steps.measure.outputs.length }}
runs:
  using: composite
  steps:
    - id: measure
      shell: bash
      env:
        TITLE: ${{ inputs.title }}
      run: |
        test -n "$TITLE" || { echo "::error::title is required"; exit 1; }
        echo "length=${#TITLE}" >> "$GITHUB_OUTPUT"
```

### Test through the caller

After checkout, these steps exercise the local `measure-title` action. The assertion catches a missing public output even if the script exits successfully.

```yaml
- uses: ./measure-title
  id: candidate
  with:
    title: Hello
- name: Check the public length
  shell: bash
  env:
    LENGTH: ${{ steps.candidate.outputs.length }}
  run: |
    test "$LENGTH" = 5 || { echo "::error::expected length 5"; exit 1; }
```

In the Tanaab catalog, look in `.github/workflows/pr-<name>.yml` for the caller steps. [test-discovery](https://github.com/tanaabased/actions/blob/main/.github/workflows/pr-test-discovery.yml) compares the local action's inventory and selected files with known fixtures. [publish-repo](https://github.com/tanaabased/actions/blob/main/.github/workflows/pr-publish-repo.yml) runs with `dry-run: true`, checks the prepared version and files, and confirms that the checkout and remote tag stayed untouched.

## Violations

### Renaming an input in the environment

```yaml
env:
  INPUT_DRY_RUN: ${{ inputs.dry-run }}
```

`core.getBooleanInput('dry-run')` looks for a hyphen, so it misses the value under the underscored key.

**Corrected:**

```yaml
env:
  INPUT_DRY-RUN: ${{ inputs.dry-run }}
```

### Reading automatic debug mode as a boolean

```js
const debug = core.getBooleanInput('debug');
```

The default `auto` fails boolean parsing before the action can check the runner.

**Corrected:**

```js
const mode = core.getInput('debug');
if (!['auto', 'true', 'false'].includes(mode)) {
  throw new Error('debug must be auto, true or false');
}
const debug = mode === 'auto' ? core.isDebug() : mode === 'true';
```

### Requiring a publication token during a dry run

```js
const token = core.getInput('token', { required: true });
if (!dryRun) await publish(token);
```

A caller without credentials fails before reaching the dry-run guard.

**Corrected:**

```js
if (!dryRun) {
  const token = core.getInput('token', { required: true });
  await publish(token);
}
```

### Running a bundled script from the caller’s directory

```sh
bun scripts/run.js
```

The command can run a different script with the same name in the caller’s checkout.

**Corrected:**

```sh
bun "$GITHUB_ACTION_PATH/scripts/run.js"
```

### Testing a published revision in a pull request

```yaml
- uses: tanaabased/actions/setup-bun@v1
```

In a catalog PR, this step tests the published action even after checking out the proposed change.

**Corrected:**

```yaml
- uses: ./setup-bun
```

## Verification

- Compare local runtime requirements with CI and package support ranges. The starter selects the Node major and installs the current Bun formula. Use the project’s pinned setup when exact versions are required. Where a patch pin just repeats a development default, consider tracking the major to reduce maintenance. Preserve pins needed for reproducibility and change versions only on request.
- Check that the project’s commands pick up the effective settings for the action. Report missing required setup and any checks it prevents. Missing optional files are allowed.
- Parse the YAML. Trace a documented call through the wrapper and helper to the public result. Use the actual caller for local actions. Check the `uses:` path, permissions, credentials, inputs, defaults, outputs and side effects against the implementation. Preserve documented compatibility inputs even when the action intentionally ignores them.
- Run the project's tests from the package root in a disposable checkout. For the Tanaab catalog, exercise the [debug checks](https://github.com/tanaabased/actions/blob/main/.github/scripts/check-debug-contract.sh) with the action directory name.

```sh
# should honor debug settings and preserve failure behavior without installing BUN
bash .github/scripts/check-debug-contract.sh setup-bun
```

- For a bundled action, rebuild with the project's build command where permitted. Check the actual output directory from the repository root. For example, a catalog action built into `measure-title/dist/` could use the following checks.

```sh
# should pass the project's tests
bun run test
# should check types when the project uses TYPESCRIPT
bun run typecheck
# should rebuild the action and its source maps
bun run build
# should show no changed or untracked files in this action's bundle
git status --short -- measure-title/dist/
```

- Verify the hosted run used the candidate checkout and passed each expected assertion. Report missing runner evidence separately. When checking a published release, verify the intended major’s tags and report unexpected movement to the release owner.

## Related material

- To choose triggers, permissions and jobs for a workflow that calls the action, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
- To check readiness and select a release tag for the action, see [Prepare a GitHub Release](https://github.com/tanaabased/canon/blob/main/guides/release-preparation.md).
- To extract a helper from a JavaScript action, see [Write a TypeScript or JavaScript function](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-function.md).
- To test the helper in isolation, see [Write a TypeScript or JavaScript unit test](https://github.com/tanaabased/canon/blob/main/guides/test-typescript-unit.md).
- To separate the action entrypoint from reusable modules, see [Design a TypeScript or JavaScript module](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-module.md).
- To document an action’s inputs and outputs or organize an action catalog, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md).
