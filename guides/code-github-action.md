---
standard: code
owner: code
tags: [code, javascript, typescript, bun]
status: needs-review
---

<!--
canon-template: guide.md.txt
canon-partials: [template-processing.md.txt]
-->

# Build a GitHub Action

**STANDARD:** [Coding](../standards/coding.md)

## Why

Build an action when several jobs need to do the same thing with one `uses:` step. Callers can supply inputs and use the result without copying setup commands or learning where you keep the implementation.

## Before you start

Find a real caller. Identify the result it needs, the supported runners, permissions, credentials and any external changes. Check whether an existing action already does the job. Use a reusable workflow when you need to control jobs, runners or approvals.

For projects with a Bun lockfile, use the project's pinned Bun version at the package root.

```sh
# should install the locked dependencies without running release hooks
bun install --frozen-lockfile --ignore-scripts
```

## Steps

1. Choose the action directory and release scope. Use the same contract in all three layouts.

   | Layout     | Action directory                  | Caller example                         | Release scope                             |
   | ---------- | --------------------------------- | -------------------------------------- | ----------------------------------------- |
   | Standalone | Repository root                   | `tanaabased/prepare-release-action@v1` | Own tags and optional Marketplace listing |
   | Catalog    | One visible folder per action     | `tanaabased/actions/setup-bun@v1`      | Shared catalog tags                       |
   | Local      | Usually `.github/actions/<name>/` | `./.github/actions/build-dist`         | Caller checkout                           |

2. For a new composite action, select the [action template](../templates/action.yaml.txt). Use `action.yaml` or the repository's existing spelling, such as `action.yml` in the Tanaab catalog. Keep one metadata file. For an existing JavaScript or Docker action, keep its runtime and metadata structure. Check existing callers before changing inputs, outputs or defaults.
3. For a Mocha project with a synchronous input helper that reads `@actions/core`, select the [input test](../templates/get-inputs.spec.js.txt) for `test/get-inputs.spec.js`.
4. Use the implementation, caller and project settings to fill each file. Confirm ambiguous public behavior with the maintainer. Skip to [testing](#test-the-action) if no template applies.

### Process the templates

1. Copy each selected template in full. Drop the final `.txt` and use the specified destination. For updates, compare a separate copy with the existing file and preserve local decisions. If a file has no directives, keep the copy unchanged and go to step 6 for that file.
2. Decide only which `include` lines apply. Read the selected partials relative to the original template in the same bundle or revision. Skip excluded includes. Stop for that file if a selected partial is missing, unreadable, invalid or includes another file.
3. Apply each partial’s leading `parent [name]` instructions to the matching `fill [name]` or `if [name]` in the parent, even if it appears earlier. Keep other defaults. Stop for that file if a target is missing, ambiguous or set by two selected partials. Remove the instructions and target names. Replace each selected include line with the partial body.
4. Decide each remaining `if` once. Reuse the same decisions across related files. Remove excluded blocks and the entire `if` and `endif` lines.
5. Read each remaining `fill` in full, including continuation lines. Replace it once using the named source. Ask about missing or ambiguous required values. Preserve fixed text, literal examples and other tools’ placeholders.
6. Check the result in its native format. If it has a template marker, verify that `canon-template` names the source file and `canon-partials` lists the selected includes in order, or `[]` when none apply.

### Test the action

Implement the steps and [test the candidate](#testing) from a caller’s checkout. For a public action, check the adjacent `README.md` against the working call. A catalog listing alone won't tell someone how to run the action. A local helper can use its call site as documentation.

## Rules

### Layout and runtime

- Prefer a composite action. Keep short shell commands inline and give each `run` step a shell. For substantial logic, prefer Bun with an ESM entrypoint in `scripts/`, helpers in `lib/` and tests in `test/`. Use the host runtime when needed, especially for runtime installers. Keep project pins in `.bun-version`, `packageManager` and any `.tool-versions` aligned.
- In a catalog, reserve visible top-level directories for actions. Put shared helpers in `.lib/` and repository checks in `.github/scripts/`. Compose sibling actions through their public interface using `$/<name>` on supported runners so they follow the same revision. For example, use `$/setup-bun` in the Tanaab catalog and [setup-bun](https://github.com/tanaabased/actions/blob/main/setup-bun/README.md) at `v1` from a standalone action. Avoid circular setup dependencies.
- Resolve bundled files from `"$GITHUB_ACTION_PATH"` and caller files from explicit inputs or the workspace. Actions must work in another checkout without access to the author's dependencies. Run self-contained scripts directly. When dependencies require bundling, ship the entrypoint named by the wrapper and any linked maps at the published ref. Keep package exports aligned when also shipping a package.

### Inputs and outputs

- Use [GitHub metadata](https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax) for descriptions, defaults and output mappings. Validate required values and combinations before changing anything. Pass caller data through step `env` or `with` and quote shell expansions.
- Prefer [Actions Toolkit](https://github.com/actions/toolkit) helpers in JavaScript and TypeScript. Use `@actions/core` for inputs (`getInput`, `getBooleanInput`, `getMultilineInput`), outputs, masking, annotations and failures. Use `@actions/github` for event context and authenticated API calls. For shell steps use native workflow commands and environment files such as `GITHUB_OUTPUT`, `GITHUB_ENV` and `GITHUB_PATH`.
- In a composite step, map the inputs read by toolkit getters to `INPUT_*` environment variables. Preserve hyphens. Give each output-producing step an ID and expose its output through the metadata.

### Diagnostics and dry runs

- Give new public actions a `debug` input. Accept only `auto` (default), `true` or `false`. In automatic mode follow [RUNNER_DEBUG](https://docs.github.com/en/actions/reference/workflows-and-actions/variables) equal to `1`. Explicit values override that signal. Reuse the catalog's resolver where available. Forward the resolved value to helpers and composed actions.
- Use `core.debug` or `::debug::` for runner diagnostics. For explicit verbose output with runner logging off, emit safe informational messages. Keep failures actionable in every mode. Preserve exit status, cleanup, retries and outputs. Never log secrets, full environments or shell traces. Leave caller commands unchanged.
- For actions that change external systems, expose `dry-run` with a default of `'false'`. Validate the same inputs and local artifacts, use native previews where available and return locally knowable outputs without publication credentials or external writes. Caller commands can still have side effects. Use safe fixtures. Omit this switch for purely local work. Preserve existing controls such as `sync: false` where callers depend on them.

### Testing

- Test input parsing separately. Supply the exact environment keys, exercise defaults and overrides, and restore the environment after each case. Include missing or malformed values where relevant. Check that debug follows the runner, honors explicit overrides and rejects invalid values without disclosing them. Compare failure and cleanup behavior with diagnostics on and off. Use a fake secret and check that it never appears in logs.
- Exercise the checked-out action in a real job on supported runners. Use `uses: ./` at the root or `uses: ./<path>` for a subdirectory. Use it for the project's own work when possible. Test one observable effect per assertion, including output mappings and file changes. Keep input permutations in focused tests.
- Check dry runs without publication credentials. Verify that the expected local result exists and the external destination stays unchanged. Confirm real writes during an authorized release. Leave job design, triggers, permissions and gates to the workflow author and publication to the release owner.

### Distribution

- For public actions, advance the matching major tag after a compatible stable release. For example, `v1` should resolve to the same prepared commit as `v1.2.3`. Keep older majors intact. Avoid moving stable aliases for prereleases. A catalog moves one alias for all its actions. With [immutable releases](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/using-immutable-releases-and-tags-to-manage-your-actions-releases), keep the movable alias separate from the release tag.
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

- Parse the YAML. Trace a documented call through the wrapper and helper to the public result. Use the actual caller for local actions. Check the `uses:` path, permissions, credentials, inputs, defaults, outputs and side effects against the implementation.
- Run the project's tests from the package root in a disposable checkout. For the Tanaab catalog, exercise the [debug checks](https://github.com/tanaabased/actions/blob/main/.github/scripts/check-debug-contract.sh) with the action directory name.

```sh
# should honor debug settings and preserve failure behavior without installing Bun
bash .github/scripts/check-debug-contract.sh setup-bun
```

- For a bundled action, rebuild with the project's build command where permitted. Check the actual output directory from the repository root. For example, a catalog action built into `measure-title/dist/` could use the following checks.

```sh
# should pass the project's tests
bun run test
# should check types when the project uses TypeScript
bun run typecheck
# should rebuild the action and its source maps
bun run build
# should show no changed or untracked files in this action's bundle
git status --short -- measure-title/dist/
```

- Verify the hosted run used the candidate checkout and passed each expected assertion. Report missing runner evidence separately. Rehearse release preparation without publishing or moving tags. Check the prepared files, then compare the version and major refs after publication.
