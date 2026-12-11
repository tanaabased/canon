# JavaScript and TypeScript Action Conventions

Use these rules when a GitHub Action repository's product surface is a JavaScript-backed action authored in JavaScript or TypeScript and executed with Bun.

This file is local to `tanaab-github-action-advisor` because it is action-product doctrine, not a shared rule for every workflow or JavaScript or TypeScript task.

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

- Apply [GitHub Action Advisor's release lifecycle](./github-action.md#release-workflow) and template for shared repository publication, moving tags, and committed-artifact preparation.
- Keep `uses: ./` for action smoke coverage; release publication uses the shared publisher.

## README and Repo Metadata

- Use the GitHub Action README variant so inputs, outputs, caveats, and usage stay in `README.md`, which is the Marketplace and repository entrypoint.
- Pin Bun with `.bun-version`, `packageManager`, and optionally `.tool-versions` when the repo tracks local tool versions there.
- Prefer Dependabot entries for both `bun` and `github-actions` ecosystems when the repo depends on them.
- Dogfood the action in repo workflows when that gives useful integration coverage.
