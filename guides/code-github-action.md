---
standard: code
owner: code
tags: [code, javascript, typescript, bun]
status: needs-review
---

<!--
canon-template: guide.md.txt
canon-partials: []
-->

# Build a GitHub Action

**STANDARD:** [Coding](../standards/coding.md)

## Why

A GitHub Action gives workflow authors one reusable step for a task. Building and checking the exact files a caller gets at a repository ref catches missing bundles and broken input or output mappings before they reach other projects.

## Before you start

Identify the action directory, supported runners, inputs, outputs, required permissions and one result a caller can observe. Check which refs callers use and whether the repository publishes anything besides the action. For Bun-backed actions, use the project's pinned Bun version and install its dependencies.

```sh
# should install the locked dependencies without running release hooks
bun install --frozen-lockfile --ignore-scripts
```

## Steps

1. Define the contract in `action.yml` or `action.yaml`. For a composite action, specify a shell for each command. Map inputs, call the implementation and connect each output to a step with an ID. Include a working example in the action README.
2. Keep simple composite steps in the metadata. For JavaScript or TypeScript, write an ESM entrypoint and a separate input helper. Build the runtime that the metadata names. For example, with `entry.ts` at the action root:

   ```sh
   # should produce the action bundle and its linked source map
   bun build ./entry.ts --target=bun --format=esm --sourcemap=linked --outdir dist --entry-naming index.js
   ```

3. Select the relevant starters. Use the [input spec](../templates/get-inputs.spec.js.txt) for `test/get-inputs.spec.js` when testing a Bun input helper, the [smoke workflow](../templates/action-smoke.yml.txt) for `.github/workflows/pr-smoke-tests.yml` and the [release workflow](../templates/action-release.yml.txt) for `.github/workflows/release.yml` when publishing repository changes.
4. Copy each whole file, dropping `.txt`. For updates, compare a separate copy with existing coverage and preserve repository decisions. Leave files with no directives unchanged.
5. Decide each condition once. Delete excluded blocks and the entire `if` and `endif` lines.
6. For each remaining `{% include part.md.txt %}`, read the partial relative to the original template in the same bundle or revision. Resolve its conditions and fills with the same decisions. Replace the entire line with the result. Stop on a missing or invalid file or a nested include.
7. Fill each remaining instruction once using the metadata, package scripts, supported runners and release policy. Ask the maintainer for missing decisions. Preserve fixed text and GitHub expressions such as `${{ github.sha }}`.
8. Check each starter’s template comment against its source filename and selected includes. [Verify the action](#verification) from a clean checkout. Commit the runtime and its linked source maps for consumers who load them from a repository ref.

## Rules

### Runtime and contract

- Prefer a composite wrapper for Bun-backed actions. Use [setup-bun](https://github.com/tanaabased/actions/blob/main/setup-bun/README.md) at `v1` unless it lacks a required option. Keep `.bun-version` and `packageManager` in sync, including `.tool-versions` when present. Cover the Bun and GitHub Actions ecosystems in Dependabot where applicable.
- Pass inputs through environment variables. Map the exact `INPUT_*` names expected by `@actions/core` explicitly. Quote paths and run the committed entrypoint from `${{ github.action_path }}` because the workspace belongs to the caller.
- Keep the wrapper thin. Put parsing and business logic in testable helpers. Reuse shared behavior and split only independently useful actions. Align package `main` and `exports` with the bundle if also shipping a package.
- Keep the README usable on its own. Include the published `uses:` path, required permissions, all inputs and defaults, outputs, side effects and runner limitations.

### Tests and distribution

- Stub the getters the helper uses. Cover local defaults and explicit Actions inputs. Restore getters and environment variables after every case. Leave runner behavior to smoke tests.
- Exercise the candidate checkout with `uses: ./` or its local subdirectory. Assert an actual output, file change or other promised effect. Keep separate checks for distinct permissions, operating systems and effects. Avoid duplicating every input permutation. Use the action in the project's own workflows where that proves useful behavior.
- Prefer one short assertion per effect. Fail with a nonzero exit and an actionable annotation. Use `always()` only for meaningful checks after failure. Separate gates with distinct runners, triggers or required statuses. Fetch full history only where necessary.
- Keep the committed artifact current through a preparation hook or equivalent release step. For repository publication, start from the published release event's commit with full history. Use [publish-repo](https://github.com/tanaabased/actions/blob/main/publish-repo/README.md) at `v1` with the approved sync credential. Stamp version inputs before building, then format and check the prepared output before synchronization.
- Move only the intended major alias, such as `v1` for `v1.2.3`. Omit tag synchronization for immutable releases. A repository release alone doesn't authorize npm publication. Prepare each authorized destination separately from the original event commit.

## Examples

A composite step that reads `message` and writes `version` through the Actions toolkit needs both the input mapping and a public output.

```yaml
inputs:
  message:
    description: Text to inspect
    required: true
outputs:
  version:
    description: Detected version
    value: ${{ steps.inspect.outputs.version }}
runs:
  using: composite
  steps:
    - uses: tanaabased/actions/setup-bun@v1
    - id: inspect
      shell: bash
      env:
        INPUT_MESSAGE: ${{ inputs.message }}
      run: bun "${{ github.action_path }}/dist/index.js"
```

A smoke test can pass `release 1.2.3` and compare the public output to `1.2.3`. A successful exit alone would miss a disconnected output.

## Verification

- Parse the metadata and workflow YAML. Trace a sample value from the README through the wrapper, helper and public result. Check all referenced files exist at the intended ref.
- For Bun projects with the following scripts, run the applicable checks in a disposable checkout. Use equivalent local scripts when names differ. Skip the type check for plain JavaScript.

```sh
# should pass the input helper tests
bun run test
# should check types independently of bundling
bun run typecheck
# should rebuild the runtime named in the metadata
bun run build
# should show no stale or untracked distribution files
git status --short -- dist/
```

- Check the hosted smoke run for the candidate commit and each expected effect. Report missing runner evidence separately. Rehearse release preparation without publishing or moving tags. Identify any later stamping or synchronization the rehearsal cannot verify.
