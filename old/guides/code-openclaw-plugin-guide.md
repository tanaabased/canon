# OpenClaw plugins

Use this guide when implementing OpenClaw plugin manifests, SDK registration, commands, package checks, and registry delivery.

## Runtime boundaries

- Prefer the smallest change that solves the plugin-owned task and preserve established local patterns when they satisfy the current platform contract.
- Inspect the pinned installed OpenClaw SDK types, supported `openclaw/plugin-sdk/*` entrypoints, and current official plugin documentation before adding an SDK abstraction or copying a bundled-plugin import.
- Treat an exported symbol or type declaration as discovery evidence, not proof that every plugin may call it. Verify the surface's intended plugin audience, installation or trust requirements, and lifecycle semantics before using it from an external plugin.
- Keep static discovery and configuration metadata in `openclaw.plugin.json`; keep npm metadata, dependencies, install gates, and source/runtime entries in `package.json`; keep runtime registration in plugin code.
- Every native plugin must ship a valid root `openclaw.plugin.json`, including a strict `configSchema` even when the plugin owns no configuration.
- Keep manifest id, runtime entry id, declared capabilities, compatibility metadata, package files, and source/runtime entry pairs coherent.
- Prefer narrow public SDK subpaths and injected runtime contexts over private OpenClaw internals or process-global behavior.
- Treat repository checks as distinct from plugin installation, Gateway startup, model invocation, and other machine-mutating operational validation; run the latter only when explicitly requested.
- Keep credentials out of tracked files, logs, examples, and durable skill prose, and re-check time-sensitive registry authentication before changing release wiring.

## Plugin implementation

- Keep data transformations separate from SDK registration and runtime state when they have independently testable behavior.
- Inspect project-local plugin patterns and current OpenClaw guidance before using a fallback structure; do not turn DevGuard-specific supervision, policy, or scenario design into a universal plugin baseline.
- Keep the root manifest and declared package entries platform-correct, registration thin, stateful orchestration in `lib/`, independently testable logic in `utils/`, internal development tasks in `scripts/`, and flat owned tests in `test/`.
- Put each non-trivial plugin-owned OpenClaw subcommand in a focused `cli/<command>.js` or `cli/<command>.ts` module. Keep host registration and shared command orchestration in `lib/`; these commands extend the OpenClaw CLI and are not package-level `bin/` entrypoints.

### Identity and Manifest

- Use [`openclaw.plugin.json`](https://docs.openclaw.ai/plugins/manifest) for metadata OpenClaw must inspect before loading code, including identity, strict config validation, static capability contracts, activation hints, and UI metadata.
- Use `package.json#openclaw` for source/runtime entries, compatibility, build provenance, install gating, and other package-owned metadata.
- Keep the runtime entry id equal to `openclaw.plugin.json#id`; do not normalize a platform id merely because the npm package uses a scoped name.
- When the manifest declares capability contracts or a version, keep those declarations synchronized with runtime registration and the owning release version.

### Registration and Runtime

- Select the narrowest current entry helper and SDK subpaths that fit the plugin capability, following the official [plugin entrypoint contract](https://docs.openclaw.ai/plugins/sdk-entrypoints).
- Keep heavy SDKs, long-lived services, CLI registration, and other runtime-only work out of setup-safe or static manifest surfaces.
- Keep source entries usable for source-checkout development and installed runtime entries pointed at built JavaScript when the package ships generated output; preserve the required positional pairing between source and runtime entries.
- Route diagnostics through the closest host-injected `PluginLogger`, such as `api.logger` or a CLI or service context logger. Do not construct a private OpenClaw subsystem logger or use `console.*` for routine plugin diagnostics; a plugin-local adapter must delegate to the injected logger and preserve its levels and routing.
- Derive the diagnostic namespace from the resolved `api.id`, removing one leading `openclaw-` because the platform context is already implied; for example, `openclaw-devguard` becomes `devguard`. Do not derive it from the npm package name, display name, or CLI command. When the current host logger does not visibly attribute records by plugin, prefix message text exactly once as `[<plugin-namespace>] ...`; when the host already exposes that attribution, do not repeat it. Centralize this choice in one adapter so host logger changes do not require call-site rewrites.
- Put optional stable lowercase component or operation context inside that namespace, such as `[devguard] watcher: ...`. Keep diagnostics free of ANSI styling, credentials, primary CLI output, and machine-readable command results.

### Plugin-Owned Commands

- Register commands beneath one plugin-owned command namespace through the current public OpenClaw CLI API and its discovery metadata. Let OpenClaw own top-level parsing, help, and version behavior unless the plugin command has a distinct documented contract.
- Keep command registration thin over the `cli/` modules. Parse host arguments and options at that boundary, then pass typed values and injected dependencies into the owning command implementation.
- Keep summaries readable without color. In JSON mode emit only the requested value and a newline on the primary output stream. Preserve command exit status in each output mode. Use the public OpenClaw runtime output surface for primary output and the `PluginLogger` injected into the CLI registrar for diagnostics. Prefer those API surfaces directly; add a small plugin-local adapter only to apply shared styling to primary output or add diagnostic context, redaction, or test injection without changing stream, log-level, or machine-output semantics.
- Keep JSON and JSONL modes free of human decoration and ANSI styling, derive them from the same command result as human output, and preserve child or command exit status across every output mode.

## Documentation

- Document the supported explicit install sources, such as `npm:` and `clawhub:`, with the npm package identity while using the platform plugin id for enable, inspect, configuration, and plugin-owned command examples.
- State compatibility requirements, activation or configuration needs, one short first verification, and any meaningful permissions, side effects, trust assumptions, or safety limits.
- Apply inline code and API documentation to exported plugin contracts and surprising SDK lifecycle or failure behavior without narrating obvious registration code.
- Keep linked-source development and installed-package proof distinct so source-checkout success is not presented as proof of the published dependency and runtime shape.

Keep verified caller, workspace, and task identity in the host runtime. Use model-supplied arguments for real user choices. Bind effects to the selected resource and preserve that choice across retries. Exercise changed bindings through the native adapter.

## Testing

- Exercise changed workflow state and host bindings through the affected native adapters. Check recovery and duplicate-effect prevention where an operation can resume or retry.
- When a test depends on an external response shape, capture a representative real response, sanitize it, have it independently reviewed, and replay it through production parsing. Keep synthetic fixtures where they already prove the behavior.
- Replay reviewed captures through the relevant production parser, mapper, or request builder; label deliberate negative cases as derived and leave unsupported assumptions unverified. Unexpected fixture requests must fail clearly without a live fallback. Committed replay fixtures support ordinary CI; live recording and comparison remain explicit under the consuming repository's rules and do not replace installed-plugin proof.
- Use focused Mocha tests for plugin logic, utilities, registration adapters, configuration, and SDK boundaries.
- Prefer injected or faked SDK contexts for direct tests and assert manifest/runtime agreement, registered contract identity, and error behavior where those are stable public contracts.
- For a plugin-local logger adapter, fake the host logger and assert one call at the original level, one plugin-id-derived namespace without a leading `openclaw-` when host attribution is absent, no repeated namespace when attribution is present, and no direct console fallback.
- For plugin-owned commands, fake the narrow host command interface and inject output, logger, and style dependencies. Assert the command namespace, subcommands, descriptions, options, human and no-color summaries, machine-output purity, diagnostic separation, and exit behavior that the plugin owns.
- Keep build and plugin metadata checks in the validation path rather than inventing another direct-test framework.
- Use a [Leia](https://github.com/lando/leia) scenario for observable behavior through the actual command or installed host. Keep setup local to the example and assert the effect a user depends on.
- For justified CI runtime scenarios, use preferred setup and Leia actions. Select the required OpenClaw version and isolated profile explicitly; Agent System and fixture options are conditional on the scenario.
- When a fresh unattended CI scenario must exercise an OpenClaw tool call, synchronize no-approval exec policy inside the scenario setup with `openclaw exec-policy preset yolo`. Restrict this to isolated ephemeral state; CI or a missing TTY does not itself bypass approvals, and routine local validation must not apply the preset to a developer's normal profile.
- Follow the shared testing layers: use the existing runner for units and bounded components with fake external services, making them separately selectable when useful. Keep installed Leia flows in separate commands and CI checks; routine local validation must not require machine mutation or live OpenClaw flows.

## Deployment

- For npm, stamp the release version before building, pack once with lifecycle scripts disabled, validate and dry-run the exact tarball, and publish it with trusted publishing when supported. Select `latest` for a stable release and `edge` for a prerelease.
- Treat publication as one plugin-package contract with two independently operable destinations. npm and ClawHub may prepare, build, and pack in separate pipelines; require both to derive from the same release source and version and to validate the same manifest, built runtime entries, package-file contract, and compatibility metadata.
- Keep `package.json#openclaw.compat.pluginApi` and `package.json#openclaw.build.openclawVersion` explicit for external ClawHub code plugins; do not use the package version as a compatibility fallback.
- When `openclaw.plugin.json` declares a version, stamp it from the same release version as `package.json`, format after generated changes, and validate the prepared state before packing.
- Use the preferred `npm-pack` action with lifecycle scripts disabled; inspect required/excluded files and prove runtime dependencies and built entries from its exact tarball.
- Use preferred `publish-clawhub` with `dry-run: true` against that tarball before live delivery. Supply the intended owner, code-plugin family, source commit, compatibility, and tags; retain package-specific checks only for contracts the action does not cover, under verification boundaries.
- Publish from trusted automation, keep npm and ClawHub credentials scoped to their own steps, and re-check current ClawHub trusted-publisher support rather than assuming prior registry state.

## GitHub Actions

### Pull Request Validation

- Run the tests above through `.github/workflows/pr-unit-tests.yml`.
- Apply the repo baseline through `.github/workflows/pr-linter.yml`.
- Use `.github/workflows/pr-examples-tests.yml` only when the plugin owns justified installed or runtime scenarios.

### Release Package Validation

- Use `.github/workflows/release-tests.yml` for synthetic version preparation, prepared-state format checks, package build and inspection, ClawHub validation, and npm plus ClawHub publish dry runs.
- Keep publication disabled in pull-request validation. Each registry simulation may pack independently, but it must validate and dry-run the exact tarball produced by its own path against the shared plugin-package contract.
- Add a reusable workflow template only after another plugin proves the same Tanaab lifecycle, inputs, authentication, and failure boundaries.

### Release Publication

- Run the release steps above through `.github/workflows/release.yml`, giving npm and ClawHub independent jobs, with a separate ClawHub pipeline that preserves the shared release and package contract.
- Use the shared publishers as independent destination jobs, preserving original commit checkouts and destination-specific recovery.

## Usage example

In a disposable prepared checkout, pack with lifecycle scripts disabled. Inspect the archive path that npm reports and exercise its entrypoints outside the source tree.

```sh
npm pack --ignore-scripts
# Substitute the tarball filename printed by npm.
tar -tzf ./example-plugin-1.0.0.tgz
```

## Verification

- Run the applicable repo checks, direct command and runtime tests, build, plugin validation, artifact inspection, and registry dry runs, then re-inventory SDK imports and runtime calls and confirm every retained custom owner or protected-surface exclusion remains intentional. Check capture provenance and sanitization fidelity, independent review, production-parser coverage, and explicit failures for unexpected replay requests under the fixture policy. Report recorded-contract handling separately from live compatibility, model quality, and installed behavior; don't trigger live recording or comparison as an optimization check by default.

- Confirm the task remained on a native OpenClaw code-plugin surface and did not absorb bundle-plugin, generic JavaScript, repo-baseline, workflow-topology, or host-operations ownership.
- Confirm npm package name, OpenClaw plugin id, ClawHub owner/listing, and source repository identity remain intentionally distinct and correctly used.
- Confirm `openclaw.plugin.json`, `package.json#openclaw`, runtime entry identity, compatibility fields, source/runtime entries, declared capabilities, documentation, and built output agree.
- Confirm current supported SDK entrypoints and narrow public subpaths were preferred over private or copied bundled-plugin internals, and that every selected surface is available to the plugin's actual installation and trust class rather than merely exported or type-visible.
- Confirm repository-owned runtime behavior duplicates no compatible host-owned primitive, and that retained custom ownership is documented when the host equivalent is unavailable or behaviorally incompatible.
- Confirm plugin diagnostics use the closest host-injected `PluginLogger`, preserve host routing and levels, and use the plugin-id-derived namespace without a leading `openclaw-` exactly once when host attribution is absent without leaking credentials, primary output, or machine-readable results.
- Confirm every non-trivial plugin-owned OpenClaw subcommand has a focused `cli/` module, registration remains thin, primary and diagnostic output use the correct host surfaces, machine modes remain undecorated, and exit behavior is preserved.
- Confirm Mocha remains the canonical direct-test mechanism and Leia appears only for justified installed or runtime scenarios with a separate check identity.
- Confirm documentation distinguishes source-checkout development from npm-pack, npm, and ClawHub install proof and states meaningful permissions or safety limits.
- Confirm each registry pipeline's npm-pack artifact contains its runtime dependencies, manifest, built entries, and public docs while excluding development-only or private material.
- Confirm the npm and ClawHub pipelines use aligned release inputs and package contracts, each dry-runs the artifact it produced, and no live installation, Gateway mutation, credential exposure, or publication occurred without authorization.
- Run the narrowest applicable lint, format, type-check, unit tests, build, plugin checks, package inspection, and registry dry runs for the touched plugin surface.
