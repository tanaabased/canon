---
standard: code
owner: code
tags: [code, plugins, openclaw]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Build an OpenClaw plugin

**STANDARD:** [Coding](../standards/coding.md)

## Why

OpenClaw needs to discover a native plugin before running its code. Keep the manifest, registered capabilities and installed entrypoints in agreement so that a plugin that works from source also works for users.

## Before you start

Identify the native code plugin, supported OpenClaw versions, installation method and trust level. For a skills-only bundle, follow the [bundle format](https://docs.openclaw.ai/plugins/bundles) instead.

Reuse the project’s toolchain and pinned SDK. For Homebrew setup, prepare the root runtime selectors and `Brewfile` from [Inventory](#inventory) first. Run the second command at the lockfile root only for Bun projects with a committed lockfile.

```sh
# should install missing development tools at the repository root
brew bundle install --file=./Brewfile --no-upgrade

# should install locked dependencies without running lifecycle scripts
bun install --frozen-lockfile --ignore-scripts
```

For a new Bun setup, prepare the plugin’s [package.json](#inventory) first. Run only the commands for missing tools in that package. If the plugin imports [SDK entrypoints](https://docs.openclaw.ai/plugins/sdk-entrypoints), set `OPENCLAW_VERSION` to the exact OpenClaw release used for development. The `openclaw` package provides those imports. A plugin that uses only the API passed to `register` can skip the SDK install.

```sh
# should install the SDK for the selected development release
bun add --dev --exact "openclaw@${OPENCLAW_VERSION:?set the development version}"

# should pin the CLAWHUB CLI for local checks or a publisher that reads package.json
bun add --dev --exact clawhub
```

Keep the supported host range in `peerDependencies.openclaw` when the plugin relies on the host SDK at runtime. The development pin can be newer than the oldest supported host. Use an isolated profile for installed tests.

## Steps

Check whether OpenClaw already handles the job. Use [built-in capabilities](../standards/agents.md#design) for conversations, scheduling and permissions where possible. Document what the host lacks before adding a fallback.

1. Write the root [openclaw.plugin.json](https://docs.openclaw.ai/plugins/manifest). Give it a stable `id`, a strict `configSchema` and any static capability, activation and UI declarations the host needs before loading code.
2. Select applicable [inventory](#inventory) files and follow their templates. In `package.json#openclaw`, declare source entries, installed runtime entries, compatibility and build details from the actual build. Pair each `extensions` entry with its corresponding `runtimeExtensions` entry in order when shipping both.
3. Select the narrowest supported [SDK entrypoint](https://docs.openclaw.ai/plugins/sdk-entrypoints). Check the pinned SDK and official documentation for supported callers, trust requirements and registration modes. Register only the declared capabilities, using the manifest ID. Keep heavy imports and service startup out of discovery and setup.
4. For a plugin-owned CLI, follow [Commands](#commands). Document the supported installation sources, compatibility, activation, permissions, side effects and one useful first check.
5. For distribution, select the [registry jobs](#distribution). Use the [ClawHub release job](#clawhub-release-job) and [PR rehearsal](#clawhub-rehearsal) alongside the corresponding `npm` jobs.
6. Build the shipped entries before packing. Include the manifest, runnable modules, dependencies, referenced skills, assets and public docs. [Verify](#verification) the prepared package for each supported installation path.

## Inventory

Use the requested directory or the plugin root. Select only the starters the plugin needs. Reuse effective local or inherited settings. Root-only rows apply when the plugin owns the repository root. Leave shared setup outside a nested plugin unchanged.

| Destination     | Template                                             | When needed                                                                 | Ownership |
| --------------- | ---------------------------------------------------- | --------------------------------------------------------------------------- | --------- |
| `.bun-version`  | [.bun-version](../templates/.bun-version.mtpl.txt)   | At the repository root for Bun development.                                 | `starter` |
| `.node-version` | [.node-version](../templates/.node-version.mtpl.txt) | At the repository root for Node development or `npm` packaging.             | `starter` |
| `Brewfile`      | [Brewfile](../templates/Brewfile.mtpl.txt)           | Required at the repository root for core and project-specific system tools. | `starter` |
| `package.json`  | [package.json](../templates/package.json.mtpl.txt)   | Required for native package metadata, dependencies and entrypoints.         | `starter` |
| `tsconfig.json` | [tsconfig.json](../templates/tsconfig.json.mtpl.txt) | For type-checked sources without an effective project configuration.        | `starter` |

## Rules

- Keep the native ID distinct from the `npm` scope, ClawHub owner and listing. Use the supported registry specifier for installation and the plugin ID for configuration, enablement and inspection. Stamp a declared manifest version from the package release.
- Use public `openclaw/plugin-sdk/*` imports and injected runtime APIs. An exported type or use by a bundled plugin alone cannot establish support for an external plugin. Keep registration thin and isolate testable decisions from host state.
- Preserve [the active agent’s identity](../standards/agents.md#agent-system). Take caller identity, workspace, permissions and any assigned task from the verified invocation. Reject model-supplied values for those fields even when they match. Expose only the choices the caller can make.
- Bind retries to the original target. If a write’s outcome is uncertain, check that target and revision before repeating it. Report what succeeded and what remains unverified.
- Pass verified context to child tasks when they start. A missing progress record alone must never block authorized work.
- Keep internal IDs, receipts and concurrency checks in plugin code. When a tool’s inputs change, update its schema, callers and recovery paths together.
- Route diagnostics through the closest injected `PluginLogger`. Preserve levels and routing. When the logger lacks attribution, prefix once with the resolved `api.id` minus one leading `openclaw-`, for example `[devguard] watcher: ...`. Keep credentials, styling and command results out of diagnostics.

### Commands

Register one plugin namespace with the public CLI registrar and its discovery metadata. Leave global parsing, help and version handling to OpenClaw. Parse options at the boundary and pass typed values and injected dependencies to a focused `cli/<command>.ts` or `.js` module for each nontrivial command. Keep standalone executables separate.

Use the host’s primary output API for results and the registrar’s logger for diagnostics. Derive human and machine output from the same result. Preserve exit status and readable no-color output. JSON prints one value and a newline. JSONL prints one value per line. Neither includes ANSI escapes or prose.

### Distribution

Publish native OpenClaw plugins to both `npm` and ClawHub. Follow [Configure `npm` releases](./release-npm-package.md) for the `npm` jobs and trusted publisher. Use separate jobs from the same release commit, as in [Agent System’s release workflow](https://github.com/tanaabased/openclaw-agent-system/blob/main/.github/workflows/release.yml). A package that also supports Codex uses the same `npm` job.

In `package.json`, record the supported plugin API range in `openclaw.compat.pluginApi` and the build host version in `openclaw.build.openclawVersion`. Neither comes from the plugin’s own version. Verify the ClawHub owner, plugin family, source commit and tags.

Each job can pack independently with lifecycle scripts disabled. Compare both packages against the same version and runtime contract. Scope credentials to each publisher. If a job fails, check the published version and tags at that destination. Retry only missing work from the original commit. Leave successful publications alone.

## Examples

### Manifest

A plugin with no settings can declare this manifest. Registration must use `weather` even when the `npm` package is `@example/openclaw-weather`.

```json
{
  "id": "weather",
  "configSchema": { "type": "object", "properties": {}, "additionalProperties": false }
}
```

If development loads `./index.ts` and users load `./dist/index.js`, put the paths at matching positions in the two entry arrays. Check the built file in the archive even when the source tests pass.

### ClawHub release job

Add this job beside the [`npm` release job](./release-npm-package.md#release-job) under `jobs:` in `.github/workflows/release.yml` for `release.published`. For a new file, follow the [full release template](../templates/release.yml.mtpl.txt) with both registries selected alongside the repository job.

Use the actual ClawHub handle and a GitHub Actions secret with publishing access to that owner. Pass the secret only to the live step. The example uses `tanaab` and `CLAWHUB_TOKEN`.

With `tags` omitted, the [ClawHub publisher](https://github.com/tanaabased/actions/tree/main/publish-clawhub) needs `contents: read` to look up the GitHub release status. Check its behavior against [all three release statuses](../standards/releases.md#github-releases). Flag any publisher that moves `edge` for a regular non-Latest release.

This example builds a versioned plugin. Use the same manifest stamping, build and `check:tarball` script in the `npm` job. The script takes an archive path, extracts it outside the checkout and checks the [installed entries](#installed-entries). Omit the manifest stamp when the plugin declares no version.

```yaml
publish-clawhub:
  name: Publish ClawHub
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
        commands: |
          version-injector openclaw.plugin.json --style json --version "$PREPARE_RELEASE_VERSION"
          bun run format:write
    - name: Build prepared package
      run: |
        bun run build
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
    - name: Dry-run ClawHub publication
      uses: tanaabased/actions/publish-clawhub@v1
      with:
        tarball: ${{ steps.pack.outputs.tarball-path }}
        owner: tanaab
        dry-run: true
    - name: Publish ClawHub
      uses: tanaabased/actions/publish-clawhub@v1
      with:
        tarball: ${{ steps.pack.outputs.tarball-path }}
        owner: tanaab
        clawhub-token: ${{ secrets.CLAWHUB_TOKEN }}
```

## Verification

If the test harness doesn’t install OpenClaw and the scenario needs it, include the [OpenClaw setup step](../templates/workflow-openclaw-setup.yml.mtpl.txt) before Leia in `.github/workflows/pr-examples-tests.yml`.

### ClawHub rehearsal

Add this job beside the [`npm` rehearsal](./release-npm-package.md#pull-request-rehearsal) under `jobs:` in `.github/workflows/pr-release-tests.yml` for `pull_request`. For a new file, follow the [full rehearsal template](../templates/pr-release-tests.yml.mtpl.txt) with both registries selected alongside the repository job. The dry run checks the archive without a token. Verify registry access and the installed version separately from an approved release.

```yaml
publish-clawhub:
  name: Rehearse ClawHub release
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
          version-injector openclaw.plugin.json --style json --version "$PREPARE_RELEASE_VERSION"
          bun run format:write
    - name: Build prepared package
      run: |
        bun run build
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
    - name: Dry-run ClawHub publication
      uses: tanaabased/actions/publish-clawhub@v1
      with:
        tarball: ${{ steps.pack.outputs.tarball-path }}
        owner: tanaab
        dry-run: true
```

### Installed entries

For the compiled example, run these checks from the extracted package root. Substitute the actual source and runtime paths for each pair.

```sh
# should find the built entry paired with the example source
jq -e '.openclaw | (.extensions | index("./index.ts")) as $i | $i != null and .runtimeExtensions[$i] == "./dist/index.js"' package.json

# should ship the compiled module
test -f ./dist/index.js
```

- Run applicable type, lint and build checks. Use the project’s direct tests, preferably Mocha with an injected SDK context, to check the affected contracts. For registration, check invalid config, IDs and activation. For commands, cover options, errors, logger level and attribution, human and JSON output and exit status. Reject spoofed caller fields and stale targets. Check retry and recovery without duplicate effects. Replay sanitized, independently reviewed response fixtures through production parsing when the shape matters. Fail unexpected requests without live fallback.
- Check each extracted candidate outside the checkout. Resolve installed entries and imports with consumer dependencies. Compare registered capabilities with the manifest. Confirm the package excludes credentials and private state.
- For release changes, check both registry jobs and their dry runs. Each must test its own archive. Flag any missing destination unless the project documents an exception.
- When only the host can prove the behavior, use a separately authorized, isolated [OpenClaw setup](https://github.com/tanaabased/actions/tree/main/setup-openclaw) and [Leia scenario](https://github.com/tanaabased/actions/tree/main/run-leia). Test the installed package and assert the user-visible result. Keep Gateway startup, model calls, live recording, permission changes and publication out of routine checks. Report linked-source, package, registry and installed results separately.

## Related material

- To write or validate a skill the plugin ships, see [Choose a skill type](https://github.com/tanaabased/canon/blob/main/guides/skill-authoring.md).
- To run plugin checks on pull requests, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
- To explain how to install and configure the plugin, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md).
- To separate plugin registration from shared modules, see [Design a TypeScript or JavaScript module](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-module.md).
