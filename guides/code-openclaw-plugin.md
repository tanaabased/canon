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
```

Keep the supported host range in `peerDependencies.openclaw` when the plugin relies on the host SDK at runtime. The development pin can be newer than the oldest supported host. Use an isolated profile for installed tests.

## Steps

Check whether OpenClaw already handles the job. Use [built-in capabilities](../standards/agents.md#design) for conversations, scheduling and permissions where possible. Document what the host lacks before adding a fallback.

1. Check who owns the [manifest](https://docs.openclaw.ai/plugins/manifest). If the project [generates it](https://docs.openclaw.ai/cli/plugins/authoring), edit its source and rebuild. Otherwise use the [starter](#inventory) for a missing `openclaw.plugin.json`. Give it a stable `id`, a strict `configSchema` and any static capability, activation and UI declarations the host needs before loading code.
2. Select applicable [inventory](#inventory) files and follow their templates. Use the [OpenClaw partial](../templates/package-openclaw.json.mtpl.txt) in the package template for a native plugin. In `package.json#openclaw`, declare source entries, installed runtime entries, compatibility and build details from the actual build. Pair each `extensions` entry with its corresponding `runtimeExtensions` entry in order when shipping both.
3. Select the narrowest supported [SDK entrypoint](https://docs.openclaw.ai/plugins/sdk-entrypoints). Check the pinned SDK and official documentation for supported callers, trust requirements and registration modes. Register only the declared capabilities, using the manifest ID. Keep heavy imports and service startup out of discovery and setup.
4. For a plugin-owned CLI, follow [Commands](#commands). Document the supported installation sources, compatibility, activation, permissions, side effects and one useful first check.
5. Confirm the plugin’s [distribution targets](#distribution) and any documented exceptions.
6. For local testing, see [Development](#development). Build the shipped entries before packing. Include the manifest, runnable modules, dependencies, referenced skills, assets and public docs. [Verify](#verification) the prepared package for each supported installation path.

### Development

Link the directory containing the complete plugin, including `package.json`, `openclaw.plugin.json` and the runtime files. Use `./dist` when the build assembles the plugin there. If it only compiles the runtime into `dist/` and the manifests stay at the root, link `.`.

Use a disposable profile and review requested capabilities before granting access. This example builds `weather` from the checkout with `bun run sync`. Substitute the project’s install and build commands when it has no `sync` script.

```sh
# should prepare the plugin and link the built directory
bun run sync
openclaw --profile weather-test plugins install --link ./dist

# should show the loaded entry
openclaw --profile weather-test plugins inspect weather --runtime --json
```

If disabled, run `openclaw --profile weather-test plugins enable weather` and inspect again. Check the loaded ID, version and path against the linked build. After edits, rebuild generated files. Use [`openclaw --profile weather-test plugins reload weather`](https://docs.openclaw.ai/cli/plugins/uninstall-and-update) only with a running test Gateway for that profile. Otherwise inspect again in a fresh process.

## Inventory

Use the requested directory or the plugin root. Select only the starters the plugin needs. Reuse effective local or inherited settings. Root-only rows apply when the plugin owns the repository root. Leave shared setup outside a nested plugin unchanged.

| Destination            | Template                                                           | When needed                                                                 | Ownership |
| ---------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | --------- |
| `.bun-version`         | [.bun-version](../templates/.bun-version.mtpl.txt)                 | At the repository root for Bun development.                                 | `starter` |
| `.node-version`        | [.node-version](../templates/.node-version.mtpl.txt)               | At the repository root for Node development or `npm` packaging.             | `starter` |
| `Brewfile`             | [Brewfile](../templates/Brewfile.mtpl.txt)                         | Required at the repository root for core and project-specific system tools. | `starter` |
| `openclaw.plugin.json` | [openclaw.plugin.json](../templates/openclaw.plugin.json.mtpl.txt) | For a native plugin without a generated manifest.                           | `starter` |
| `package.json`         | [package.json](../templates/package.json.mtpl.txt)                 | Required for native package metadata, dependencies and entrypoints.         | `starter` |
| `tsconfig.json`        | [tsconfig.json](../templates/tsconfig.json.mtpl.txt)               | For type-checked sources without an effective project configuration.        | `starter` |

## Rules

- Keep the native ID distinct from the `npm` scope, ClawHub owner and listing. Use the supported registry specifier for installation and the plugin ID for configuration, enablement and inspection. Stamp a declared manifest version from the package release.
- Use public `openclaw/plugin-sdk/*` imports and injected runtime APIs. An exported type or use by a bundled plugin alone cannot establish support for an external plugin. Keep registration thin and isolate testable decisions from host state.
- Use the host’s verified [identity and permissions](../standards/agents.md#agent-system). Keep credentials and private state out of packages and logs.
- Use the nearest injected `PluginLogger` for host diagnostics. Preserve levels and routing. If attribution is missing, prefix once with `api.id` minus one leading `openclaw-`, as in `[devguard] watcher: loading rules`. For standalone diagnostics, prefer `debug` with lowercase namespaces such as `devguard:watcher`. Keep messages lowercase and preserve literal identifiers.

### Commands

Register one plugin namespace with the public CLI registrar and its discovery metadata. Leave option parsing, help and version handling to OpenClaw. Read resolved options at the boundary and pass typed values and injected dependencies to a focused `cli/<command>.ts` or `.js` module for each nontrivial command. Keep standalone executables separate.

For human-readable text, you can use `renderTerminal` from `@tanaab/clikit` without calling its runner. Apply [Canon’s CLI style](./code-cli-output.md#style-surface) to output the plugin controls. Use the host’s primary output API for results and the registrar’s logger for diagnostics. Derive human and machine output from the same result. Preserve exit status and readable no-color output. JSON prints one value and a newline. JSONL prints one value per line. Neither includes ANSI escapes or prose.

### Distribution

Publish native OpenClaw plugins to both `npm` and ClawHub in independent jobs from the same release commit. A dual-host plugin uses one `npm` job.

In `package.json`, record the supported API range in `openclaw.compat.pluginApi` and the build host version in `openclaw.build.openclawVersion`. Neither comes from the plugin’s own version.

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

## Verification

For Leia scenarios that need the host, use the [OpenClaw setup step](../templates/workflow-openclaw-setup.yml.mtpl.txt) on a disposable runner. Default to install mode and let the scenario run `openclaw-setup` when it needs onboarding. For a plugin without an `openclaw` dependency, set `package-field: openclaw.build.openclawVersion` to use its build pin. Let the scenario install the candidate when testing installation.

### Installed entries

For the compiled example, run these checks from the extracted package root. Substitute the actual source and runtime paths for each pair.

```sh
# should find the built entry paired with the example source
jq -e '.openclaw | (.extensions | index("./index.ts")) as $i | $i != null and .runtimeExtensions[$i] == "./dist/index.js"' package.json

# should ship the compiled module
test -f ./dist/index.js
```

- **Package.** Run the project’s type, lint, build and test checks. Extract the archive outside the checkout. Resolve the shipped entries and imports with consumer dependencies. Check for credentials and private state.
- **Discovery.** Check that the host finds the expected plugin ID, version and declared capabilities before activation.
- **Registration.** Use an injected SDK context to test configuration, activation and registered capabilities. Check that invalid settings fail clearly and disabled features stay inactive.
- **Execution.** In an isolated [Leia scenario](https://github.com/tanaabased/actions/tree/main/run-leia), install the archive and exercise one user-visible behavior. For a command, check the relevant output, diagnostics and exit status. A linked checkout or a registered hook alone can’t prove delivery. Keep Gateway startup, model calls and permission changes out of routine checks.
- **Distribution.** Check both registries for the same plugin ID, version, compatibility and runnable entries. Flag missing destinations unless the project documents an exception. Distinguish rehearsals from published packages.

## Related material

- To check readiness and prepare a GitHub Release draft, see [Prepare a GitHub Release](https://github.com/tanaabased/canon/blob/main/guides/release-preparation.md).
- To configure trusted publishing and `npm` release channels, see [Configure `npm` releases](https://github.com/tanaabased/canon/blob/main/guides/release-npm-package.md).
- To configure ClawHub publication and rehearsal, see [Configure ClawHub releases](https://github.com/tanaabased/canon/blob/main/guides/release-clawhub-package.md).
- To write or validate a skill the plugin ships, see [Choose a skill type](https://github.com/tanaabased/canon/blob/main/guides/skill-authoring.md).
- To test an installed plugin, see [Write a Leia scenario](https://github.com/tanaabased/canon/blob/main/guides/test-leia-scenario.md).
- To run plugin checks on pull requests, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
- To explain how to install and configure the plugin, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md).
- To separate plugin registration from shared modules, see [Design a TypeScript or JavaScript module](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-module.md).
