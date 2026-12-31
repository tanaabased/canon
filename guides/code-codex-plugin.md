---
standard: code
owner: code
tags: [code, plugins, codex]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Build a Codex plugin

**STANDARD:** [Coding](../standards/coding.md)

## Why

A skill can work in a checkout and lose its instructions or scripts when someone installs the plugin. Check what Codex can discover and run from the delivered files, including after an upgrade.

## Before you start

Identify the plugin directory, supported Codex clients, marketplace entry and installation sources. Reuse the existing toolchain. For local development with Homebrew, prepare the root runtime selectors and `Brewfile` from [Inventory](#inventory) before running the first command. Use the second at the lockfile root for a Bun project with a committed lockfile.

```sh
# should install missing development tools at the repository root
brew bundle install --file=./Brewfile --no-upgrade

# should install locked dependencies without running lifecycle scripts
bun install --frozen-lockfile --ignore-scripts
```

For a new Bun setup, prepare the plugin’s [package.json](#inventory) first. Run only the commands for missing tools in that package. Prefer [`codex-tools`](https://github.com/tanaabased/codex-tools/blob/main/CLI.md) when it supports the chosen manifest. It provisions its own CLI for installation. Add a local `codex` dependency only for project commands that need it or to pin the client for [CI](#verification).

```sh
# should add the tools for packaging skills and checking isolated installations
bun add --dev --exact @tanaab/codex-tools

# should pin the project-local CLI for tests that run CODEX directly
bun add --dev --exact @openai/codex
```

Keep compatible native alternatives and existing pins. When targeting a specific client, append its supported version to the package name.

## Steps

Check whether Codex already handles the job. Use [built-in capabilities](../standards/agents.md#design) for conversations, scheduling and permissions where possible. Document what the host lacks before adding a fallback.

1. Choose the [plugin format](https://developers.openai.com/plugins/build/plugins) supported by the target clients and tools. For Tanaab’s Codex Tools cache commands, start with the [manifest template](../templates/plugin.json.mtpl.txt) at `.codex-plugin/plugin.json`. Set the native name, package version and paths to the skills, MCP configuration and assets you ship.
2. For a portable Agent Plugins manifest, set `$schema` in the root `plugin.json` to `https://agent-plugins.org/schemas/1.0.0/plugin.schema.json`. Put OpenAI settings under `extensions["com.openai"]`. Keep the compatibility manifest when an installer or cache command needs it. Check both paths before retiring one.
3. Select the remaining [inventory](#inventory) files. Follow each template using the actual skill paths, package name and build commands. Skip optional setup when the host or build doesn’t use it.
4. Choose the [development source](#development). For [distribution](#distribution), stamp versioned manifests before building. Include the manifest, commands, skills, hooks, assets and runtime dependencies in the package.
5. Document the supported installation source, marketplace registration, upgrade path and first useful request. Keep developer cache instructions separate. [Verify](#verification) each affected path.

### Development

Build a complete plugin in `dist/` when the checkout needs compilation, version substitution or symlink resolution. Install, sync and check that same directory. Use the plugin root directly when it’s already installable, even if a website or executable builds into `dist/`.

Merge the [development scripts](../templates/package-codex-scripts.json.mtpl.txt) into the plugin’s `package.json` when using Codex Tools. Preserve custom setup and build steps. Run the [commands](#examples) in a disposable profile. Run `bun run sync` to prepare the build, then `bun run codex:install` for a first install or a new version. For same-version edits, rebuild, run `bun run codex:sync` and inspect drift with `bun run codex:check`. Leave marketplace selection to the caller.

## Inventory

Use the requested directory or the plugin root. Select only the applicable starters and reuse effective local or inherited settings. Root-only rows apply when the plugin owns the repository root. Keep shared setup outside a nested plugin unchanged.

| Destination        | Template                                                 | When needed                                                                                                                                                          | Ownership |
| ------------------ | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`     | [.bun-version](../templates/.bun-version.mtpl.txt)       | At the repository root for Bun development.                                                                                                                          | `starter` |
| `.mcp.json`        | [.mcp.json](../templates/.mcp.json.mtpl.txt)             | When the compatibility manifest points here. Preserve existing server definitions.                                                                                   | `starter` |
| `.node-version`    | [.node-version](../templates/.node-version.mtpl.txt)     | At the repository root for Node development or `npm` packaging.                                                                                                      | `starter` |
| `Brewfile`         | [Brewfile](../templates/Brewfile.mtpl.txt)               | Required at the repository root for core and project-specific system tools.                                                                                          | `starter` |
| `cloud.config.js`  | [cloud.config.js](../templates/cloud.config.js.mtpl.txt) | At the repository root for [Codex Tools skill selection](https://github.com/tanaabased/codex-tools/blob/main/CONFIG.md). Check the glob against tracked skill files. | `starter` |
| `hooks/hooks.json` | [hooks.json](../templates/hooks.json.mtpl.txt)           | When a command needs a Codex lifecycle event. Reuse existing registrations.                                                                                          | `starter` |
| `package.json`     | [package.json](../templates/package.json.mtpl.txt)       | For `npm` delivery, build commands or dependencies.                                                                                                                  | `starter` |

## Rules

- Preserve the marketplace identity, native name and skill namespace independently of the `npm` scope. When both formats exist, verify which settings the host reads from each. Keep any compatibility overlay consistent.
- The installed plugin must work without checkout files, development dependencies or an install script. Use `PLUGIN_ROOT` for shipped files and `PLUGIN_DATA` for writable state where the host provides them. Keep cache ownership selectors such as `managedPaths` separate from the `npm` file list. Keep injected context small and free of secrets.
- For a new [command hook](../templates/hook-command.json.mtpl.txt), start `statusMessage` with the uppercase `interface.displayName` or, if absent, the uppercase native plugin `name`. Follow it with a colon and the action in progress, as in `AGENT SYSTEM: Checking approvals`. Keep spaces in display names.
- Take [identity and permissions](../standards/agents.md#agent-system) from the host. Keep secrets and machine-specific settings out of shipped files.

### Distribution

Choose the delivery path from the requested release or deployment target. For a local-only install or cache refresh, follow [Development](#development). A `cloud.config.js` file alone doesn’t mean the release targets Codex Cloud.

For Codex Cloud, follow Codex Tools’ [Cloud Package](https://github.com/tanaabased/codex-tools/blob/main/CLI.md#codex-tools-cloud-package) when preparing the release. Use [Cloud Verify](https://github.com/tanaabased/codex-tools/blob/main/CLI.md#codex-tools-cloud-verify) with the same source configuration on the extracted archive you’ll ship. For an existing release, extract and verify that release directly.

We release Codex plugins, including Canon, as ordinary `npm` packages. Pack the directory containing the prepared `package.json`. In rehearsal and release, validate the extracted plugin and pass that same tarball to `publish-npm`. A plugin that also supports OpenClaw shares one `npm` job and adds an independent ClawHub job.

Before replacing archive delivery with `npm`, prove fresh installation and upgrade parity, then switch the marketplace and install instructions. Retain historical assets and any delivery path with an identified consumer, such as an offline installer.

## Examples

A Bun project that builds a complete plugin in `dist/` can use these `package.json` scripts with its existing `build` command and local Codex Tools dependency.

```json
{
  "scripts": {
    "sync": "bun install --frozen-lockfile --ignore-scripts && bun run build",
    "codex:install": "codex-tools install ./dist",
    "codex:sync": "CODEX_TOOLS_REPO_ROOT=./dist codex-tools cache sync",
    "codex:check": "CODEX_TOOLS_REPO_ROOT=./dist codex-tools cache check"
  }
}
```

A compatibility plugin declares `"skills": "./skills/"` and `"mcpServers": "./.mcp.json"`. Include both paths in the package. A skill in `skills/setup/` linking to `./guides/setup.md` must ship a readable file there even if the source was a symlink to a shared guide outside the skill.

## Verification

For Leia scenarios that run the standalone CLI or app-server, use the [Codex setup step](../templates/workflow-codex-setup.yml.mtpl.txt) before Leia. [`setup-codex`](https://github.com/tanaabased/actions/tree/main/setup-codex) supplies the CLI on `PATH` and an isolated home. Use its `executable-path` output for helpers that need an absolute path. Skip it when checking files or testing Codex Tools’ own CLI provisioning.

If a scenario needs Agent System already installed, prepare its tarball first and pass it as `agent-system`. Choose a fixture `workspace` or `''` for an unbound install. When testing installation itself, let the scenario install the candidate.

For the example above, set `TARBALL` to the archive the job prepared with lifecycle scripts disabled. Inspect it outside the checkout.

```sh
# should extract the candidate into a new directory
candidate="$(mktemp -d)" && tar -xzf "$TARBALL" -C "$candidate" --strip-components=1

# should ship the skill and the guide it loads
test -f "$candidate/skills/setup/SKILL.md" && test -f "$candidate/skills/setup/guides/setup.md"
```

- **Package.** Run [validate-codex-plugin](https://github.com/tanaabased/actions/tree/main/validate-codex-plugin) on the extracted candidate. Confirm it selected the intended manifest. Check its name, version and declared paths. Check the target client’s startup warnings for ignored manifest fields. Run a shipped command against a temporary fixture outside the checkout. Help alone can skip runtime imports.
- **Codex Cloud.** Report which artifact and skills passed Cloud Verify. Report live installation separately. Only a check in the target Cloud environment can confirm that it discovers the installed skill, reads its resources and runs its bundled commands where applicable. Mark any untested behavior as unverified.
- **Discovery.** Install the candidate in a disposable Codex home and marketplace. Check expected skills with a fresh app-server’s `skills/list` using the [native discovery example](https://github.com/tanaabased/codex-tools/tree/main/examples/native).
- **Hooks.** Run the packaged handler outside the checkout. To verify delivery, trigger the event in a fresh test session after the operator reviews hook trust. Report handler execution and host delivery separately.
- **Upgrades.** Start with a supported older cache. Remove an owned file and add unrelated content. Verify sync restores missing resources, retires obsolete owned paths and preserves unrelated files. Retain cleanup selectors while supported caches need them.
- **Distribution.** For `npm`, verify the dry run uses the tested archive. Report only the checks performed. Leave live caches, trust settings and publication untouched during routine verification.

## Related material

- To write or validate a skill the plugin ships, see [Choose a skill type](https://github.com/tanaabased/canon/blob/main/guides/skill-authoring.md).
- To check readiness and prepare a GitHub Release draft, see [Prepare a GitHub Release](https://github.com/tanaabased/canon/blob/main/guides/release-preparation.md).
- To configure trusted publishing and `npm` release channels, see [Configure `npm` releases](https://github.com/tanaabased/canon/blob/main/guides/release-npm-package.md).
- To configure ClawHub for a plugin that also supports OpenClaw, see [Configure ClawHub releases](https://github.com/tanaabased/canon/blob/main/guides/release-clawhub-package.md).
- To test an installed plugin, see [Write a Leia scenario](https://github.com/tanaabased/canon/blob/main/guides/test-leia-scenario.md).
- To run plugin checks on pull requests, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
- To explain how to install and use the plugin, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md).
