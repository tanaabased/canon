---
standard: release
owner: release
tags: [release, packaging, publishing]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Configure npm releases

**STANDARD:** [Releases](../standards/releases.md)

## Why

A package can pass its tests and still ship without its executable or land on the wrong installation channel. Check what consumers will install and give the release workflow permission to publish that exact archive.

## Before you start

Identify the package, registry, intended access and directory to pack. Have Node.js, npm and the project’s build tools available. A package maintainer needs access to npm settings for [trusted publishing](https://docs.npmjs.com/trusted-publishers/).

For a new name on npm, a maintainer can [stage the first candidate](https://docs.npmjs.com/staged-publishing/) or publish an initial pilot with explicit approval. Staging creates a **public** `0.0.0-stage` placeholder. The candidate stays private until approved. Reserve a fresh version for the first automated release. A GitHub Release alone cannot establish the npm package.

## Steps

1. Select the publishable package and check its [manifest](#inventory). Confirm the [project version and destinations](../standards/releases.md) before automating a workspace release.
2. Use the [release job](#release-job) for a published GitHub Release and the [rehearsal job](#pull-request-rehearsal) for pull requests. Keep the repository job in each workflow. Add the `npm` job independently and follow the template instructions for any other destinations.
3. For existing workflows, merge just the applicable jobs or steps under `jobs:`. Preserve gates, other destinations and filenames required by callers or trusted publishers. Match preparation, build and archive checks across workflows. Keep publication off pull request triggers.
4. Rehearse on a pull request. Put the approved workflow in the GitHub repository before connecting it on npm. A release event isn't needed to save the connection.
5. On npmjs.com, open the package’s **Settings → Trusted Publisher → GitHub Actions**. Apply the [trusted publisher settings](#trusted-publisher) for each package, then [verify the delivery path](#verification).

### Trusted publisher

| Setting              | Tanaab default                                                                                                  |
| -------------------- | --------------------------------------------------------------------------------------------------------------- |
| Organization or user | `tanaabased` or the actual GitHub owner                                                                         |
| Repository           | Exact repository name, without the owner                                                                        |
| Workflow filename    | `release.yml` only. Match the actual filename, including case and extension.                                    |
| Environment          | Leave blank                                                                                                     |
| Allowed actions      | Enable `npm publish` and `npm dist-tag`. Confirm `npm stage publish` is allowed (automatic on new connections). |
| Label / comment      | `GHA`                                                                                                           |

Use a GitHub-hosted runner with `id-token: write` on the publishing job. Verify the [publisher’s toolchain and inputs](https://github.com/tanaabased/actions/blob/main/publish-npm/README.md) and the registry permissions before removing tokens. Keep required token authentication for unsupported registries, runners or clients. Leave other destinations’ credentials alone.

## Inventory

Use the selected package directory unless another target was specified. Reuse its existing manifest and effective workspace settings. Leave any changes to the coordinator separate.

| Destination    | Template                                           | When needed                                                                                         | Ownership |
| -------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------- |
| `package.json` | [package.json](../templates/package.json.mtpl.txt) | Required for each package. Preserve existing fields and confirm access before enabling publication. | `starter` |

## Rules

- Keep coordinators private. A published package must have the intended name, registry and access and must allow publication. Use `@tanaab` for new Tanaab packages. Preserve existing package names and third-party scopes. For a rename, update the owning manifests, publish configuration, workspace dependencies, aliases, overrides and consumers together. Regenerate the lockfile with the package manager.
- Stamp the bare version in `package.json` before building generated files. For the `git` tag `v2.1.0`, use `2.1.0`. Pack the directory containing the finished manifest. Disable lifecycle scripts when packing. Keep repository synchronization outside npm preparation.
- For workspaces, select packages explicitly in the workflow. Prepare each at its own root using the same project version. Inspect and exercise each tarball separately.
- Follow the [channel policy](../standards/releases.md#channels). Check the publisher's `latest-tag`, `edge-tag` and `sync-edge-tag` settings. A regular non-Latest release must leave `latest` and `edge` unchanged. Check the selected publisher before relying on that behavior. Outside a GitHub release event, `publish-npm` falls back to the version suffix. It selects `edge` for prerelease versions and `latest` otherwise. Check that fallback against the intended channels before publishing.
- If delivery fails, check the package version and channel state before retrying. If only the tag update failed, repair that tag with authorization. Never republish an existing version.

## Examples

### Release job

Add this job under `jobs:` in `.github/workflows/release.yml` for `release.published`. For a new file, follow the [full release template](../templates/release.yml.mtpl.txt). Only the publishing job needs an OIDC token.

This example ships a public package from the root of a Bun project. Keep lint and the test suite in their own PR checks. Replace the example scripts with the package’s own artifact checks. Here, `check:tarball` accepts the archive path and runs the [consumer check](#package-consumption). If the complete manifest and package live in `dist/`, set `package-directory: dist` on both packing steps. Compiled files alone in `dist/` still use the root manifest.

```yaml
publish-npm:
  name: Publish npm
  runs-on: ubuntu-24.04
  permissions:
    contents: read
    id-token: write
  steps:
    - name: Checkout release source
      uses: actions/checkout@v7
      with:
        ref: ${{ github.sha }}
        fetch-depth: 0
    - name: Install Node.js
      uses: tanaabased/actions/setup-node@v1
    - name: Install Bun
      uses: tanaabased/actions/setup-bun@v1
    - name: Install dependencies
      run: bun install --frozen-lockfile --ignore-scripts
    - name: Prepare release
      uses: tanaabased/actions/prepare-release@v1
      with:
        commands: |
          bun run format:write
    - name: Validate prepared files
      run: |
        bun run format:check
    - name: Pack prepared package
      id: pack
      uses: tanaabased/actions/npm-pack@v1
    - name: Check packed package
      env:
        TARBALL: ${{ steps.pack.outputs.tarball-path }}
      run: |
        bun run check:tarball "$TARBALL"
    - name: Dry-run npm publication
      uses: tanaabased/actions/publish-npm@v1
      with:
        tarball: ${{ steps.pack.outputs.tarball-path }}
        dry-run: true
    - name: Publish npm
      uses: tanaabased/actions/publish-npm@v1
      with:
        tarball: ${{ steps.pack.outputs.tarball-path }}
```

## Verification

### Pull request rehearsal

Add this job under `jobs:` in `.github/workflows/pr-release-tests.yml` for `pull_request`. For a new file, follow the [full rehearsal template](../templates/pr-release-tests.yml.mtpl.txt). The synthetic version lets the job rehearse release preparation before a tag exists. It must finish at the native dry run with read-only permissions and no publishing credentials.

```yaml
publish-npm:
  name: Rehearse npm release
  runs-on: ubuntu-24.04
  permissions:
    contents: read
  steps:
    - name: Checkout release source
      uses: actions/checkout@v7
      with:
        ref: ${{ github.sha }}
        fetch-depth: 0
    - name: Install Node.js
      uses: tanaabased/actions/setup-node@v1
    - name: Install Bun
      uses: tanaabased/actions/setup-bun@v1
    - name: Install dependencies
      run: bun install --frozen-lockfile --ignore-scripts
    - name: Prepare release
      uses: tanaabased/actions/prepare-release@v1
      with:
        version: v9.9.9-ci.${{ github.event.pull_request.head.sha }}
        release-date: '2026-01-01T00:00:00Z'
        release-url: ${{ github.event.pull_request.html_url }}
        commands: |
          bun run format:write
    - name: Validate prepared files
      run: |
        bun run format:check
    - name: Pack prepared package
      id: pack
      uses: tanaabased/actions/npm-pack@v1
    - name: Check packed package
      env:
        TARBALL: ${{ steps.pack.outputs.tarball-path }}
      run: |
        bun run check:tarball "$TARBALL"
    - name: Dry-run npm publication
      uses: tanaabased/actions/publish-npm@v1
      with:
        tarball: ${{ steps.pack.outputs.tarball-path }}
        dry-run: true
```

Check that the same tarball path reaches inspection and the dry run within each job. In the release job, publication must use that same archive. A pull request tests its own candidate. Repacking after validation discards that evidence.

### Package consumption

For packages that rely on a framework or bundler, build a small app or site outside the checkout against the installed tarball. Use public imports for components and styles. Reuse an existing consumer check when it covers the same candidate.

For an ESM library that runs directly in Node, set `TARBALL` to the absolute archive path and `PACKAGE_NAME` to the expected public import. Run this check in a disposable environment.

```sh
# should create a consumer outside the checkout
consumer="$(mktemp -d)"
# should install the tested archive
npm install --prefix "$consumer" --ignore-scripts --no-audit --no-fund "$TARBALL"
# should load the installed public entrypoint
(cd "$consumer" && node --input-type=module -e 'await import(process.argv[1])' "$PACKAGE_NAME")
```

Inspect the packed manifest, name, version, dependencies, exports, binaries, required files and exclusions. Exercise the promised imports and commands under their declared runtimes. For a plugin, run the host's checks on the extracted package.

### Live publication

Check the [trusted publisher settings](#trusted-publisher) against the actual owner, repository and workflow filename. A local import proves the package loads. A successful rehearsal also proves the publisher accepted the candidate in dry-run mode. Neither proves registry authorization.

Use evidence from an approved release to confirm the published version and distribution tags. Check the [GitHub release table](../standards/releases.md#github-releases) for Latest, regular non-Latest and prerelease cases. Report unavailable settings or missing live results as unverified. Never trigger publication solely to verify setup.

## Related material

- To check readiness and prepare a GitHub Release draft, see [Prepare a GitHub Release](https://github.com/tanaabased/canon/blob/main/guides/release-preparation.md).
- To adjust release triggers, job permissions or repository synchronization, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
- To expose Vue components and styles from a theme or library, see [Build a Vue component](https://github.com/tanaabased/canon/blob/main/guides/code-vue-component.md#shared-packages).
- To verify the packed plugin installs and loads in Codex, see [Build a Codex plugin](https://github.com/tanaabased/canon/blob/main/guides/code-codex-plugin.md).
- To verify the packed plugin installs and loads in OpenClaw, see [Build an OpenClaw plugin](https://github.com/tanaabased/canon/blob/main/guides/code-openclaw-plugin.md).
