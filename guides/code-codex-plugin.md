---
standard: code
owner: code
tags: [code, plugins, codex]
status: needs-review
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

For a new Bun setup, prepare the plugin’s [package.json](#inventory) first. Run only the commands for missing tools in that package. Prefer [`codex-tools`](https://github.com/tanaabased/codex-tools/blob/main/CLI.md) when it supports the chosen manifest. It provisions its own CLI. Install `codex` separately only when project scripts or tests invoke it directly.

```sh
# should add the tools for packaging skills and checking isolated installations
bun add --dev --exact @tanaab/codex-tools

# should pin the project-local CLI for tests that run CODEX directly
bun add --dev --exact @openai/codex
```

Keep compatible native alternatives and existing pins. When targeting a specific client, append its supported version to the package name.

## Steps

Check whether Codex already handles the job. Use [built-in capabilities](../standards/agents.md#design) for conversations, scheduling and permissions where possible. Document what the host lacks before adding a fallback.

1. Check the [plugin format](https://developers.openai.com/plugins/build/plugins) against the supported clients and validators. For a new portable plugin, use root `plugin.json` with the Agent Plugins schema and put OpenAI-specific settings under `extensions.com.openai`. Keep a working `.codex-plugin/plugin.json` compatibility manifest during a distribution change.
2. Set the native name and version. Connect the skill directories, icons, MCP configuration and hooks the plugin actually provides. Check the relative paths from their declaring files. Keep secrets and machine-specific state out of the plugin.
3. Select the remaining [inventory](#inventory) files. Follow each template using the actual skill paths, package name and build commands. Skip optional setup when the host or build doesn’t use it.
4. For [distribution](#distribution), prepare one complete `npm` package. Stamp any manifest version before building. Build commands, materialize symlinks and explicitly include the manifest, skills, assets and runtime dependencies.
5. Document the supported installation source, marketplace registration, upgrade path and first useful request. Keep developer cache instructions separate. [Verify](#verification) each affected path.

## Inventory

Use the requested directory or the plugin root. Select only the applicable starters and reuse effective local or inherited settings. Root-only rows apply when the plugin owns the repository root. Keep shared setup outside a nested plugin unchanged.

| Destination       | Template                                                 | When needed                                                                                                                                                          | Ownership |
| ----------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `.bun-version`    | [.bun-version](../templates/.bun-version.mtpl.txt)       | At the repository root for Bun development.                                                                                                                          | `starter` |
| `.mcp.json`       | [.mcp.json](../templates/.mcp.json.mtpl.txt)             | When the compatibility manifest points here. Preserve existing server definitions.                                                                                   | `starter` |
| `.node-version`   | [.node-version](../templates/.node-version.mtpl.txt)     | At the repository root for Node development or `npm` packaging.                                                                                                      | `starter` |
| `Brewfile`        | [Brewfile](../templates/Brewfile.mtpl.txt)               | Required at the repository root for core and project-specific system tools.                                                                                          | `starter` |
| `cloud.config.js` | [cloud.config.js](../templates/cloud.config.js.mtpl.txt) | At the repository root for [Codex Tools skill selection](https://github.com/tanaabased/codex-tools/blob/main/CONFIG.md). Check the glob against tracked skill files. | `starter` |
| `package.json`    | [package.json](../templates/package.json.mtpl.txt)       | For `npm` delivery, build commands or dependencies.                                                                                                                  | `starter` |

## Rules

- Preserve the marketplace identity, native name and skill namespace independently of the `npm` scope. When both formats exist, verify which settings the host reads from each. Keep any compatibility overlay consistent.
- The installed plugin must work without checkout files, development dependencies or an install script. Use `PLUGIN_ROOT` for shipped files and `PLUGIN_DATA` for writable state where the host provides them. Keep cache ownership selectors such as `managedPaths` separate from the `npm` file list. Keep injected context small and free of secrets.
- Preserve [the active agent’s identity](../standards/agents.md#agent-system). Take caller identity, workspace, permissions and any assigned task from the verified invocation. Reject model-supplied values for those fields even when they match. Expose only the choices the caller can make.
- Bind retries to the original target. If a write’s outcome is uncertain, check that target and revision before repeating it. Report what succeeded and what remains unverified.
- Use host lifecycle events and pass verified context to child tasks when they start. A missing progress record alone must never block authorized work.
- Keep internal IDs, receipts and concurrency checks in plugin code. When a tool’s inputs change, update its schema, callers and recovery paths together.

### Distribution

Codex-only plugins ship to `npm`. Follow [Configure `npm` releases](./release-npm-package.md) for the [release job](./release-npm-package.md#release-job) and [PR rehearsal](./release-npm-package.md#pull-request-rehearsal). Add the plugin’s version stamp and extracted-package checks to both. For a package that also supports native OpenClaw, reuse the same `npm` release and add ClawHub for OpenClaw.

Before replacing archive delivery with `npm`, prove fresh installation and upgrade parity, then switch the marketplace and install instructions. Retain historical assets and any delivery path with an identified consumer, such as an offline installer.

## Examples

A compatibility plugin declares `"skills": "./skills/"` and `"mcpServers": "./.mcp.json"`. Include both paths in the package. A skill in `skills/setup/` linking to `./guides/setup.md` must ship a readable file there even if the source was a symlink to a shared guide outside the skill.

## Verification

If the test harness doesn’t install Codex and the scenario needs it, include the [Codex setup step](../templates/workflow-codex-setup.yml.mtpl.txt) before Leia in `.github/workflows/pr-examples-tests.yml`.

For the example above, set `TARBALL` to the archive the job prepared with lifecycle scripts disabled. Inspect it outside the checkout.

```sh
# should extract the candidate into a new directory
candidate="$(mktemp -d)" && tar -xzf "$TARBALL" -C "$candidate" --strip-components=1

# should ship the skill and the guide it loads
test -f "$candidate/skills/setup/SKILL.md" && test -f "$candidate/skills/setup/guides/setup.md"
```

- Run [validate-codex-plugin](https://github.com/tanaabased/actions/tree/main/validate-codex-plugin) against the extracted candidate. Compare names and versions and resolve every declared path, including those inside skills. For shipped commands, exercise one against a temporary fixture outside the checkout and check its result. Help alone can skip runtime imports.
- When discovery changes, use a disposable Codex home and marketplace. Use a fresh app-server `skills/list` and check the expected names with the [native discovery example](https://github.com/tanaabased/codex-tools/tree/main/examples/native). For upgrades, start with a supported older cache. Remove an owned file and add unrelated content. Verify sync restores missing resources, retires obsolete owned paths and preserves unrelated files. Retain cleanup selectors while supported caches need them.
- Exercise changed bindings with isolated adapters. Use sanitized, independently reviewed captures for real response shapes when needed. Replay them through production parsing without live fallback. Reject spoofed identity and stale targets, preserve concurrent inputs and reconcile uncertain effects without duplicate writes. For hooks, check handler output directly. Prove native delivery separately in a fresh, trusted test session when needed.
- For `npm` delivery, verify that the dry run uses the tested archive. Report payload checks, discovery, upgrades and live results separately. Leave live caches, trust settings and publication untouched during routine verification.

## Related material

- To write or validate a skill the plugin ships, see [Choose a skill type](https://github.com/tanaabased/canon/blob/main/guides/skill-authoring.md).
- To run plugin checks on pull requests, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
- To explain how to install and use the plugin, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md).
