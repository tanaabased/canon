# GitHub Actions workflows

Use this guide when designing GitHub Actions triggers, permissions, jobs, validation gates, and reusable workflows.

## Workflow design

- Prefer Bun-first workflow wiring when a repository's runtime surface is JavaScript or TypeScript.
- Select `tanaabased/actions/setup-bun@v1` or `setup-node@v1`, using project declarations and the correct package directory; retain direct upstream actions when required inputs or runners are unsupported.
- Check the runtimes the selected actions already provide. A Bun harness exercising an installed Node CLI needs both runtimes. Add a setup step only for a missing requirement. A Node-based action alone does not require a separate Node installer.
- Keep dependency installation, package caching, lint, and tests caller-owned. Runtime installers do not replace those steps.
- Choose the workflow file for each gate. Give independent commands, runners, matrices, failure owners, or required checks their own workflow. Combine checks only when they run and fail together under the same owner and status check.
- For Bun-backed actions authored in JavaScript or TypeScript, prefer composite wrappers that install Bun and invoke a stable built JavaScript runtime artifact such as `dist/index.js`.
- Keep the action contract in `README.md` when the repository's primary product is a GitHub Action.

### Workflow files

Use the applicable files under `.github/workflows/` for the surfaces the repository ships.

| File                     | Purpose                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| `pr-linter.yml`          | Lint, formatting, type-checking, and repository-specific static checks in JS/TS/Bun repositories. |
| `pr-unit-tests.yml`      | Unit tests and their operating-system matrix.                                                     |
| `pr-component-tests.yml` | Independently gated component tests, including Vue component behavior.                            |
| `pr-examples-tests.yml`  | Leia scenarios that exercise the installed product.                                               |
| `pr-build-checks.yml`    | Frontend lint and production builds.                                                              |
| `release.yml`            | Deployment triggered by a published release.                                                      |

Give another independent gate a descriptive filename, such as `pr-options-tests.yml` or `pr-sync-tests.yml`, when it needs its own runners, permissions, owner, or status check.

### Manual Dispatch

Omit `workflow_dispatch` by default. Add or retain it for a named operator operation that normal triggers and reruns cannot serve. Choose and validate the inputs, permissions, trusted ref, and concurrency or cancellation behavior for that operation.

### Release Composition

- In every publication job, set checkout `ref: ${{ github.sha }}` and `fetch-depth: 0`. The event SHA keeps all jobs on the original release commit even if `publish-repo` moves the tag before another job checks out; full history supplies branches and tags for preparation and synchronization. Fetch depth alone does not prevent the race.
- Use `publish-<destination>` job IDs and matching `Publish <destination>` display names: `publish-npm` / `Publish npm`, `publish-clawhub` / `Publish ClawHub`, `publish-plugin` / `Publish Codex plugin`, and `publish-repo` / `Publish repo`. Use the same destination wording for live publishing steps; avoid sync/finalizer labels for repository publication. Preserve check identities that are bound to repository rules until those rules can be updated together.
- For npm, prefer trusted publishing and tokenless dist-tag syncing with `publish-npm@v1.0.5` or later; the action installs a compatible Node/npm toolchain. Enable npm's `npm publish` and `npm dist-tag` trusted-publisher permissions. Token auth remains valid for unsupported registries, runners, or clients. Use `publish-npm`'s preferred `latest-tag` and `edge-tag` inputs for channel customization; select `latest` for a stable GitHub Release and `edge` for a prerelease. When release-event context is absent, use the SemVer fallback.
- For a Codex plugin distributed through npm, validate the extracted plugin and confirm existing installs can migrate before retiring archive delivery.

## Pull request validation

Install the project runtime and dependencies and add a separate type check when the project owns TypeScript. Format and check generated files after the last rewrite and before syncing. In Leia jobs, share linear setup and scope each credential to the scenarios that use it.

Keep required check names stable. Give each release destination its own permissions and retry boundary.

## Usage example

When a workflow installs dependencies through Homebrew, prefer an explicit update policy: set `HOMEBREW_NO_AUTO_UPDATE` to `1` at workflow or job scope so dependency commands do not update implicitly, then run an explicit freshness check immediately before the first installation. Clear the setting only for that freshness command:

```yaml
env:
  HOMEBREW_NO_AUTO_UPDATE: '1'

steps:
  - name: Refresh Homebrew when needed
    shell: bash
    run: HOMEBREW_NO_AUTO_UPDATE= brew update-if-needed
  - name: Install Homebrew dependencies
    shell: bash
    run: brew bundle --file "$GITHUB_WORKSPACE/Brewfile" --no-upgrade
```

- Apply the refresh on every runner platform that uses Homebrew unless the workflow owns a separately pinned or explicitly refreshed installation.
- Ensure Homebrew is on `PATH` before the refresh step on Linux runners.
- Keep the refresh immediately before the first Homebrew dependency installation so later workflow changes do not reintroduce a stale-client boundary.

## Verification

- Validate syntax and available local checks, then identify any behavior that can only be proven by the remote runner.

- Confirm independent pull-request gates use separate workflow files when their commands, runners, matrices, failure owners, or required-check identities differ, with any combined exception justified by shared operational ownership.
- Confirm Windows runners appear only when explicitly requested by the user or repository policy, and use a supported versioned runner label rather than `windows-latest`.
- Confirm runtime setup uses the correct package directory and project declarations, and preserves required upstream inputs when a wrapper is unsuitable. Keep `bun install --frozen-lockfile --ignore-scripts` caller-owned.
- Confirm workflows that install through Homebrew set `HOMEBREW_NO_AUTO_UPDATE` to `1` at workflow or job scope and run `brew update-if-needed` with an empty command-scoped value on every Homebrew-using runner, unless Homebrew is separately pinned or refreshed.
- Validate the changed workflow files with the narrowest reliable local or repo-native checks.
- Validate parsed permissions, credential boundaries, artifact wiring, and check identities instead of freezing YAML layout or step text.
- Keep workflow tests focused on the repository's event/ref selection, permission isolation, job dependencies, artifact handoffs, and cancellation behavior. Product command correctness belongs to its authoring owner; do not re-test GitHub's scheduler guarantees. Retain distinct privileged-event and artifact-routing cases after consolidation, and require hosted execution only for runner or event integration that local semantic checks cannot establish.
- Surface unverified runner behavior instead of pretending local inspection fully proved it.
