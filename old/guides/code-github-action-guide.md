# GitHub Actions

Use this guide when building GitHub Actions, their metadata, committed runtime, smoke tests, and release refs.

## Runtime Shape

- Prefer `runs.using: "composite"` even for JavaScript-backed actions so the wrapper can install Bun and execute the built runtime artifact explicitly.
- Keep the real runtime logic in ESM JavaScript or TypeScript source and keep `action.yml` focused on inputs, setup, and invoking the built JavaScript artifact.
- Export action inputs into `INPUT_*` env vars explicitly in the composite step when the runtime code relies on `@actions/core` getters.
- Keep the entrypoint path stable, usually `${{ github.action_path }}/dist/index.js`.

## Build and Distribution

- Compile JavaScript or TypeScript source with `bun build` to `dist/index.js`.
- Prefer a build script such as `bun build ./entry.ts --target=bun --format=esm --sourcemap=linked --outdir dist --entry-naming index.js` when the action source is TypeScript.
- Run the repo's separate type-check command before treating a successful TypeScript build as complete validation.
- Commit `dist/index.js` and related sourcemaps when action consumers load the action directly from repository refs or Marketplace tags.
- Keep `package.json` `main` and `exports` aligned to the built artifact when the repo is also published as a package.
- Use `prepare` or equivalent release plumbing so committed action artifacts do not drift from source.

## Tests and Workflows

- Keep input parsing in a dedicated helper such as `utils/get-inputs.js` or `utils/get-inputs.ts`.
- Unit test that helper by stubbing `@actions/core` getter methods and toggling `process.env.GITHUB_ACTIONS` so local-default and real Actions-runtime behavior are both covered.
- Use `uses: ./` in workflow-driven smoke tests for end-to-end action behavior, permissions, sync flows, or OS matrix coverage.
- Prefer separate `pr-linter.yml`, `pr-unit-tests.yml`, and other surface-specific PR workflows when their commands, runners, matrices, ownership, or status identities differ; combine only operationally inseparable gates.
- Use `fetch-depth: 0` only in workflows that actually need tags, full history, or sync behavior.
- In workflow-driven smoke tests, assert observable postconditions after the action runs, such as file mutations, tags, config changes, or verification state.
- Keep input permutations in focused helper tests and retain representative `uses: ./` checks for committed-artifact loading, environment mapping, and effects only the runner integration proves. Avoid duplicating every helper case in hosted smoke tests or snapshotting the whole action YAML. Consolidation must preserve distinct input/output and permission/effect guarantees; general workflow-graph and GitHub-host guarantees belong to their respective owners.
- Prefer one assertion step per postcondition, use `if: always()` when later checks should still execute after a failure, and emit `::notice` or `::error` annotations with a real non-zero exit code.
- Keep assertion steps short and shell-native until the logic becomes complex enough to extract into a repo-authored helper script.

## Release Workflow

- Use release destinations to distinguish repository refs and Marketplace delivery from explicitly selected npm publication.
- For action repos that ship committed artifacts or synchronize changelog changes, use `.github/workflows/release.yml` on `release.published` with the preferred `publish-repo` action. Check out the event commit with full history; the action owns date formatting and verified Git synchronization.
- Keep final lint, test, build, or smoke commands only where they validate the shipped action. Prepare committed artifacts in `commands`, stamp any version-bearing build inputs before building, then format and validate command-owned output before synchronization.
- Keep `sync-tags` on the release's intended moving major alias, such as `v1` for `v1.2.3`. Use the established bot credential required by repository rules; the shared action owns the synchronization identity.
- Prepare each destination independently from the immutable release commit. The preparation hook precedes upstream package/changelog stamping; validate that path with a native dry run and preserve the stated pre-sync validation limitation.

## Usage example

Check a declared output after running the committed action. This example assumes an action with a `version` output.

```yaml
- uses: actions/checkout@v7
- id: inspect
  uses: ./
- name: Check version output
  env:
    VERSION: ${{ steps.inspect.outputs.version }}
  run: test -n "$VERSION"
```

## Verification

- Rebuild and test the action, exercise its smoke path, and confirm committed runtime output remains aligned with source and metadata.

- Confirm JavaScript-backed actions use composite wrappers intentionally, keep a stable runtime artifact path such as `dist/index.js`, and keep JavaScript or TypeScript source aligned with the committed JavaScript artifact.
- Confirm input-helper tests cover both local-default and explicit GitHub Actions runtime behavior when that surface changed.
- Confirm the README matches the GitHub Action README mode when the action contract changed.
- Confirm action-local validation uses `uses: ./` and checks observable postconditions when that surface changed.
- Confirm release workflows use the preferred repository publisher, prepare from the original event commit, and keep moving tags and release commands aligned with the shipped action surface.
