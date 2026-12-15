# Codex plugins

Use this guide when creating, packaging, and verifying Codex plugins and migrating archive installs to npm.

## Runtime boundaries

- Preserve plugin identity, skill namespaces, and working relative resource paths during distribution changes.
- Follow the [official packaging contract](https://developers.openai.com/plugins/build/plugins) for the target host. New portable plugins use root `plugin.json`; existing `.codex-plugin/plugin.json` remains supported. Verify the selected tooling's manifest support before changing formats; npm migration alone does not require a manifest migration.
- Codex downloads npm packages without running lifecycle scripts. Ship usable runtime code and dependencies; do not depend on `postinstall`, a source checkout, or development dependencies being installed.

## Plugin implementation

- Prefer one npm artifact for the whole plugin, including shared resources referenced outside individual skill directories.
- Keep the npm package name separate from the native plugin name.
- Reuse existing packaging and validation commands. Add plugin-specific checks only for contracts generic validation cannot establish.

## Package contents

Use an explicit npm file allowlist for manifests, skills, scripts, imported modules, resources, and assets. Materialize symlinks before native installation. Codex Tools `managedPaths` controls cache reconciliation. Resolve shipped resources through `PLUGIN_ROOT` and writable state through `PLUGIN_DATA`. Keep injected context bounded and free of secrets.

## Documentation

- Keep prerequisites, installation, upgrade, and a first useful invocation in the README.
- Explain npm source selection and marketplace registration using the official packaging contract or Codex Tools setup guidance. Preserve existing marketplace identity during upgrades; publishing a package does not install or activate it.
- Record any retained archive consumer and its supported install path. Keep developer cache commands separate from consumer installation.

Keep verified caller, workspace, and task identity in the host runtime. Use model-supplied arguments for real user choices. Bind effects to the selected resource and preserve that choice across retries. Exercise changed bindings through the native adapter.

## Testing

- Exercise changed workflow state and host bindings through the affected native adapters. Check recovery and duplicate-effect prevention where an operation can resume or retry.
- When a test depends on an external response shape, capture a representative real response, sanitize it, have it independently reviewed, and replay it through production parsing. Keep synthetic fixtures where they already prove the behavior.
- Apply the shared testing layers: deterministic units for decisions, bounded components for subsystem wiring with fake external services, and Leia for installed consumer or native host flows. Static extracted-package checks establish metadata and resource invariants. Preserve distinct contracts when consolidating; do not repeat a scenario in release checks without a distinct release-shaping gap.
- Pack once, extract into a disposable directory outside the checkout, and validate the extracted plugin with [validate-codex-plugin](https://github.com/tanaabased/actions/tree/main/validate-codex-plugin) plus the repository's policy checks.
- Retain distinct payload, native discovery, and upgrade-preservation guarantees when consolidating package checks. Avoid duplicate inventories or full manifest snapshots already covered by the owning validator; justify an installed run by a discovery, trust, or consumer-loading failure static payload validation cannot establish.
- Verify manifest/package version agreement, discoverable skills, referenced files, and representative executable entrypoints without installing development dependencies. Exercise real behavior where help-only checks would miss runtime imports or generated resources.
- In the owning Leia example, run the extracted authoring CLI against a temporary local fixture and verify its output. Keep commands and assertions visible and keep GitHub mutations out of ordinary package scenarios.
- For installation checks, use an isolated Codex home and marketplace. A fresh app-server `skills/list` establishes native skill discovery without a model call; cache equality alone does not. Reuse [Codex Tools' native examples](https://github.com/tanaabased/codex-tools/tree/main/examples/native), including `fresh-skills.ts`, instead of maintaining another protocol client.
- When changing shipped resources or retiring skills, extend the existing isolated cache scenario with representative stale or missing files. Verify synchronization restores required resources, removes owned retired files, and preserves unrelated content. Keep retirement selectors until supported older caches no longer need them, and check native discovery when the skill inventory changes; a fresh install alone does not establish upgrade behavior.
- For hooks, test the packaged handler and its output directly. That does not prove native event delivery or trust: use the host's hook review/trust flow and a fresh session when that boundary is the feature under test. Keep ordinary tests out of the developer's live cache and credentials.

## Deployment

- Default to npm for distribution. Stamp the plugin and package together before packing, validate the extracted payload, and publish that exact tarball.
- Keep GitHub release notes and repository synchronization where the project uses them. An npm destination replaces redundant archive publication, not the release's source/version record.
- For an archive migration, prove package and install parity first, update marketplace/install references, then remove the redundant publisher. Keep historical release assets available; retain archive delivery only for a verified consumer need.
- Treat publisher success as completion; check registry visibility or installed behavior separately only when the requested outcome or a concrete uncovered failure mode requires it.

## GitHub Actions

- `.github/workflows/release-tests.yml`: project the Testing checks onto a prepared package and a native npm publication dry run; no publication credentials or live registry writes in PRs.
- `.github/workflows/release.yml`: adapt the npm release example with plugin stamping and the same extracted-package checks before publication. Prepare each destination independently from the same release commit.

## Usage example

In a disposable prepared checkout, pack with lifecycle scripts disabled. Inspect the archive path that npm reports and exercise its entrypoints outside the source tree.

```sh
npm pack --ignore-scripts
# Substitute the tarball filename printed by npm.
tar -tzf ./example-plugin-1.0.0.tgz
```

## Verification

- Validate and exercise the exact packed artifact in isolation, run the publication dry run, and report separately any unverified live installation or publication.

- Confirm package and plugin versions agree and every required resource survives packing.
- Confirm generic validation and product smoke checks run against the extracted artifact without checkout dependencies.
- Confirm publication uses the tested tarball and installation guidance preserves plugin identity.
- Confirm any retained archive pipeline has a concrete consumer and no unrequested live state was changed.
