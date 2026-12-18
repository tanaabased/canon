# Npm releases

Use this guide when preparing and checking the npm tarball, release channel, trusted publication, and repository synchronization.

## Package identity

Determine the intended registry per package. Keep coordinators private, preserve third-party scopes, and use `@tanaab` for Tanaab-owned npm package names. Change manifests and internal dependency keys before regenerating lockfiles. Check aliases, overrides, publish config, release examples, and consumers.

## Deployment

- Confirm the package is intended for npm. Before automating a multi-package release, document whether all packages share a fixed version or each is versioned independently. Inspect each publishable workspace’s tarball separately. For a single package, use `.github/workflows/release.yml` on `release.published`.
- Run lint and tests before preparation. Use `prepare-release` without Git synchronization, build after stamping only when the package ships generated output, format generated changes, and validate the final prepared files. A docs-site build alone does not justify a package build.
- Use `npm-pack` with lifecycle scripts disabled. Inspect and exercise its exact tarball with the package's relevant checks, then pass that same path to `publish-npm` for a native dry run and live publication; do not repack between validation and publishing. Use the tarball check to catch missing assets and the native dry run to catch publisher contract errors.
- Configure npm trusted publishing for the exact repository and workflow filename and grant the npm job `id-token: write`. `publish-npm@v1.0.5` and later support tokenless publication and dist-tag syncing and install a compatible Node/npm toolchain. Enable npm's `npm publish` and `npm dist-tag` permissions as described in [trusted publishing](https://docs.npmjs.com/trusted-publishers/); workflows that do not use `publish-npm` must install an npm CLI version that supports OIDC dist-tags (npm 11.21.0+ in the 11.x line or 12.2.0+ in the 12.x line). Retain token auth where the registry, runner, or client does not support trusted publishing.
- The published GitHub status, not the SemVer suffix, selects npm `latest` or `edge` on release events; without release context, `publish-npm` falls back to SemVer syntax. Omit `channel-token` and `registry-token` when the compatible released action and trusted-publisher permissions support tokenless publication and syncing; do not turn off `sync-edge-tag` to avoid configuring `npm dist-tag`. Use the action inputs `latest-tag`, `edge-tag`, and `sync-edge-tag` for custom channels. Keep token-auth exceptions for unsupported registries, runners, or clients.
- When repository files or tags must be synchronized, use a peer `publish-repo` job with its own preparation from the original release commit. Retry each destination independently from that same commit.
- Format and validate command-owned changes within `publish-repo`'s preparation commands. Its upstream action stamps package/changelog files afterward and syncs internally; it has no post-stamping, pre-sync validation hook. Validate that path with a native dry run in PRs and report this limitation rather than claiming an after-sync check gates publication.

## Usage example

`.github/workflows/release.yml`.

```yaml
name: Release

on:
  release:
    types:
      - published

jobs:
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
      - name: Install Bun
        uses: tanaabased/actions/setup-bun@v1
      - name: Install dependencies
        run: bun install --frozen-lockfile --ignore-scripts
      - name: Validate source
        run: |
          bun run lint
          bun run test
      - name: Prepare release
        uses: tanaabased/actions/prepare-release@v1
      # Build here only when the package ships generated output, then format it.
      - name: Validate prepared package
        run: bun run format:check
      - name: Pack package
        id: pack
        uses: tanaabased/actions/npm-pack@v1
      # Run package-specific inspection and smoke checks against this exact tarball.
      - name: Dry-run publication
        uses: tanaabased/actions/publish-npm@v1
        with:
          tarball: ${{ steps.pack.outputs.tarball-path }}
          dry-run: true
      - name: Publish npm
        uses: tanaabased/actions/publish-npm@v1
        with:
          tarball: ${{ steps.pack.outputs.tarball-path }}
          sync-edge-tag: true

  publish-repo:
    name: Publish repo
    runs-on: ubuntu-24.04
    permissions:
      contents: read
    steps:
      - name: Checkout release source
        uses: actions/checkout@v7
        with:
          ref: ${{ github.sha }}
          fetch-depth: 0
      - name: Install Bun
        uses: tanaabased/actions/setup-bun@v1
      - name: Install dependencies
        run: bun install --frozen-lockfile --ignore-scripts
      - name: Publish repo
        uses: tanaabased/actions/publish-repo@v1
        with:
          commands: |
            # Add required manifest/artifact stamping here; build only committed output.
            bun run format:write
            bun run format:check
          sync-token: ${{ secrets.RELEASE_SYNC_TOKEN }}
```

## Verification

Inspect the packed manifest, exports, runtime dependencies, and package files. Install the candidate tarball outside the checkout. Run its executable and exercise each promised public import under its declared runtime. For example, for a Node package named `example-tool` with an ESM export, run this in the consumer project.

```sh
# should load the installed package through its public export
node --input-type=module -e "import 'example-tool'"
```

Confirm the release event, selected dist-tag, trusted publisher, tarball path, and dry-run result. Before retrying a release, establish which destinations succeeded and retry the failed destination from the original release commit.
