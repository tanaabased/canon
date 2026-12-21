---
standard: release
owner: release
tags: [release, npm, packaging, publishing]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
-->

# Configure npm releases

**STANDARD:** [Releases](../standards/releases.md)

## Why

A package can pass its tests and still ship without its executable or land on the wrong installation channel. Check what consumers will install and give the release workflow permission to publish that exact archive.

## Before you start

Identify the package, registry, intended access and directory to pack. Have Node.js, npm and the project’s build tools available. A package maintainer needs access to npm settings for [trusted publishing](https://docs.npmjs.com/trusted-publishers/).

For a new name on npm, a maintainer can [stage the first candidate](https://docs.npmjs.com/staged-publishing/) or publish an initial pilot with explicit approval. Staging creates a **public** `0.0.0-stage` placeholder. The candidate stays private until approved. Reserve a fresh version for the first automated release. A GitHub Release alone cannot establish the npm package.

## Steps

1. Select the publishable package and check its [manifest](#inventory). Confirm the [version strategy and destinations](../standards/releases.md) before automating a workspace release.
2. For one public npm package at the root of a Bun project, follow the [workflow templates](#workflows). Use the same preparation commands, build output and archive checks in both.
3. For existing workflows, compare a rendered copy and merge only the npm job or steps. Preserve existing filenames, gates and other destinations. Keep the live job off pull request triggers.
4. Rehearse on a pull request. Put the approved workflow in the GitHub repository before connecting it on npm. A release event isn't needed to save the connection.
5. On npmjs.com, open the package’s **Settings → Trusted Publisher → GitHub Actions**. Apply the settings below for each package, then [verify the delivery path](#verification).

### Workflows

Both destinations are relative to the repository root. Choose the template by the workflow’s purpose, even when the project uses another filename.

| Destination                           | Template                                                     | Purpose                                                                           |
| ------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| `.github/workflows/release-tests.yml` | [release-tests.yml](../templates/release-tests.yml.mtpl.txt) | Rehearse on pull requests. Stop after the dry run without publishing credentials. |
| `.github/workflows/release.yml`       | [release.yml](../templates/release.yml.mtpl.txt)             | Publish the verified archive on `release.published`.                              |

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

- Keep coordinators private. A published package must have the intended name, registry and access and must allow publication. Preserve third-party scopes. For a rename, reconcile workspace dependencies, aliases, overrides and consumers before refreshing the lockfile.
- Stamp before building generated files. Pack the directory containing the finished manifest. Disable lifecycle scripts when packing. Keep repository synchronization outside npm preparation.
- For workspaces, prepare each publishable package at its own root using its assigned version. Inspect and exercise each tarball separately. Keep explicit workspace orchestration.
- Follow the [channel policy](../standards/releases.md#channels). Check the publisher's `latest-tag`, `edge-tag` and `sync-edge-tag` settings. Preserve equivalent tooling and intentional exceptions.
- If delivery fails, check the package version and channel state before retrying. If only the tag update failed, repair that tag with authorization. Never republish an existing version.

## Examples

A library that ships a root manifest and compiled files under `dist/` packs the root. A build that writes the complete package to `dist/`, including its own manifest, uses this step instead.

```yaml
- name: Pack prepared package
  id: pack
  uses: tanaabased/actions/npm-pack@v1
  with:
    package-directory: dist
```

## Verification

For an ESM library, set `TARBALL` to the absolute archive path and `PACKAGE_NAME` to the expected public import. Run this check in a disposable environment.

```sh
# should create a consumer outside the checkout
consumer="$(mktemp -d)"
# should install the tested archive
npm install --prefix "$consumer" --ignore-scripts --no-audit --no-fund "$TARBALL"
# should load the installed public entrypoint
(cd "$consumer" && node --input-type=module -e 'await import(process.argv[1])' "$PACKAGE_NAME")
```

- Inspect the packed manifest, name, version, dependencies, exports, binaries, required files and exclusions. Install the candidate outside the checkout and exercise the promised imports and commands under their declared runtimes. For a plugin, run the host's checks on the extracted package.
- Trace the archive path from packing through inspection, the native dry run and publication. Repacking after a successful check invalidates its evidence. A rehearsal checks its own archive and must never reach a live publishing step.
- Check a regular release without Latest status as well as a Latest release and a prerelease. Verify the chosen tags against the [channel table](../standards/releases.md#channels).
- Record which checks ran. A dry run cannot confirm registry authorization. If settings or release results are unavailable, report exactly what remains unverified. Use the next approved release to confirm live behavior.
