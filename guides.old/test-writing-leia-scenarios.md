# Writing a Leia scenario

Use this pattern for installed end-to-end product flows under the [shared testing layers](../standards.old/code-stack-preferences.md#testing-defaults). A Leia scenario is both maintained example documentation and runnable contract coverage.

This guide covers test scope, scenario organization, fixtures, and execution restrictions. Leia owns its syntax, CLI options, and harness behavior. `templates/leia-examples-agents.md` projects this policy into `examples/**`; `templates/leia-markdown-example-readme.md` is a runnable starter.

Use the upstream [`leia-scenarios` skill](https://github.com/lando/leia/blob/main/skills/scenarios/SKILL.md) when available, alongside this policy and repository guidance. Otherwise, consult Leia's [CLI](https://github.com/lando/leia/blob/main/CLI.md) and [scenario documentation](https://github.com/lando/leia/blob/main/ADVANCED.md). These links follow current upstream documentation; check available features against the project's installed version.

For scenario authoring, diagnosis, or CI setup, Leia's optional [Codex and OpenClaw plugin](https://github.com/lando/leia/blob/main/PLUGINS.md) ships in [`@lando/leia`](https://www.npmjs.com/package/@lando/leia). Install the project's CLI dependency separately; the plugin does not authorize local execution.

## When to Use

- Use Leia for supported installed flows through public product surfaces: CLI behavior, installed imports, file layout, permissions, process lifecycle, readiness, machine mutation, or logs. A small filesystem, socket, or process fixture testing one native subsystem contract can remain a component; installed functional loops belong here.
- Prefer Leia when fresh CI runners, platform matrices, secrets, or release-shaped artifacts are important to the result.
- Choose units, bounded components, or installed flows using the shared model; filesystem use and elapsed time alone do not require Leia. Bounded installed integration need not become a multi-system journey. Use deterministic model fixtures when model judgment is not the contract.
- Do not reproduce the same contract in both Leia and another end-to-end harness without a distinct risk that justifies both.

Apply the [installed product evidence criteria](../standards.old/verification-boundaries.md#installed-product-evidence) when choosing the test boundary.

## Operational Scenario Testing

- Use direct command assertions when behavior is deterministic. Use a strict mock when the agent/tool loop matters but model judgment does not; reserve live models for interpretation or provider/native behavior that a mock cannot establish. Keep model selection in the owning runtime or repository configuration.
- Treat machine-mutating Leia suites as CI-first coverage rather than a normal local-default test path.
- Apply [Leia's artifact testing policy](#real-product-execution): exercise the candidate tarball or standalone executable through its consumer interface, with no checkout-source fallback. Select the declared consumer runtime through [Test Runtimes](../guides/test-consumer-runtime.md).

## Scope and placement

- Before adding coverage, read existing README scopes and choose the narrowest existing example, strict unit, component, or upstream owner under the [shared testing layers](../standards.old/code-stack-preferences.md#testing-defaults). Convenient installed state, a shared prerequisite, or a related feature name does not establish ownership.
- Add a check only when it advances the declared path or protects an essential guarantee. Explain a proposed scope change before expanding the example to accommodate it.
- Before adding an install, restart, model turn, or live provider request, identify the required behavior existing evidence cannot establish and its execution cost. Retain representative convergence or duplicate-prevention checks when they are part of the declared result; route independent recovery cases and permutations to their narrowest owner.
- Remove confirmed duplication after identifying surviving coverage for distinct safety, protocol, and platform guarantees. Remove unused support only after its consumers are gone; do not mechanically relocate checks that already have sufficient coverage.
- During testing-value review, compare installed outcomes and expensive setup across scenarios, not just assertion text. Keep representative supported product integration that cheaper checks cannot establish; do not retain a journey solely to re-test host guarantees. Use the existing model-backed and runtime policies below to judge deterministic fixtures, live-model cost, and meaningful OS/runtime differences rather than multiplying every scenario across every available environment.
- Keep each scenario's scope in its README. Matrices select scenarios and examples-level guidance gives editing rules; neither should repeat individual scopes.
- Distinguish executed checks from manual or future acceptance work and still-present checks awaiting relocation. Link only existing destinations; state an ownership gap rather than inventing a destination or claiming an unperformed split.

## Scenario Shape

- Put each user-visible flow in `examples/<scenario>/README.md`.
- Apply the [documentation change gate](../standards.old/docs-authoring.md#documentation-change-gate): keep useful fixture rationale, regression context, and scenario limitations beside the relevant setup or assertions in this README. Explain what a maintainer needs to understand the scenario without repeating what its commands already make clear.
- Link the resolving issue when it explains a non-obvious regression, but keep the example understandable without opening it. Essential user requirements remain in product docs; temporary debugging and validation history stay in the PR.
- Keep one scenario per README. Add a scenario only for a distinct installed flow, native boundary, safety contract, or incompatible setup; a separate matrix identity alone does not justify another scenario.
- Prefer broad contract names such as `install`, `options`, `envvars`, `model`, or `agent` unless the scenario truly owns one narrow case.
- Use this default README structure:

  1. Title and a short critical-path paragraph naming the trigger, necessary transitions, and observable terminal result; a focused safety contract may end in a meaningful refusal
  2. Included behavior, adjacent exclusions with links to existing owners, and concise evidence limits, all before executable setup
  3. `## Setup`
  4. `## Testing`
  5. Optional `## Cleanup`

  Use headings such as `What Belongs Here`, `What Does Not Belong Here`, and `Notes`, or equivalent prose and headings. Combine short explanations and omit empty sections; describe the boundary without inventorying every assertion.

- Keep setup minimal and run the real prepared product surface before asserting its observable results.
- Make each scenario runnable with its declared prerequisites without relying on another example's execution or leftover state.
- Add CLI and library coverage when both are supported public interfaces with contracts to prove. Do not duplicate every scenario across interfaces or build a scenario-by-interface matrix merely for symmetry.
- Add `## Cleanup` only when teardown is part of the product contract, a resource can persist beyond the runner, or later work shares the same environment.
- Add `examples/AGENTS.md` only when executable examples need durable editing rules beyond the repository root guidance.

## Scenario Style

- Start every test with one lowercase `# should ...` line.
- Keep one observable behavior per `# should ...` block.
- Prefer one command per line. Avoid `command && next-command` when the selected shell's fail-fast mode makes ordinary newline sequencing equivalent; retain conditional chaining when it is the behavior being expressed.
- Preserve exact casing only for literals and conventional identifiers such as commands, flags, paths, environment variables, formats, product names, acronyms, HTTP methods, status codes, and expected output.
- Split a block when it mixes unrelated contracts, needs `and` or `or` to describe its purpose, or grows beyond roughly 12 to 15 command lines without being one coherent multiline command.

## Fixture and Support Ownership

- Prefer a checked-in fixture over README commands or helper scripts that synthesize static, deterministic input state.
- Keep scenario-owned fixture files and named input directories directly beside that scenario's README. Do not add a generic scenario-local `fixtures/` wrapper merely to label them as fixtures.
- Hoist a fixture to root `fixtures/` only when two or more live scenarios already share the same fixture contract. Do not hoist based on hypothetical reuse.
- Reuse a repository-owned product asset directly when that real asset is the intended test input. Do not duplicate it as an example-only fixture solely to satisfy directory symmetry.
- Keep scenario-specific helper code beside its scenario, including complex parsing or process coordination. Hoist a helper to root `scripts/` only when multiple live scenarios share it; complexity alone does not make it shared.
- Avoid generic `examples/fixtures` or `examples/support` directories when immediate children of `examples/` are treated as scenario identities by CI. Put proven shared resources at the repository root instead.
- Keep fixture trees deterministic and credential-free. Do not commit generated state, sessions, caches, runtime config, machine-specific paths, or secrets.

Use this decision order for setup state:

1. Check in static repository-owned input as a fixture.
2. Use the real public product command when registration, onboarding, migration, or mutation behavior is part of the supported contract.
3. Generate state at runtime only when it contains secrets, runtime-derived paths or identifiers, intentionally varying data, or output that cannot be represented truthfully as static input.

Fixtures prepare inputs; they should not bypass the public surface being tested. Conversely, do not add a seed command or fixture-builder utility merely to recreate the same constant files on every run.

## Helpers

- Use shell-native `test`, `cmp`, `grep -F`, command substitution, and exit-status checks for straightforward assertions and scenario-local process coordination. Use JavaScript only when structured semantics, portability, or coordination complexity would be materially worse in shell.
- Do not add preflight existence checks when the immediately following product command validates the same prerequisite clearly. Retain them when the state itself is under test or the check materially improves failure diagnostics.
- Do not introduce generic wrappers such as `assert-line`, `wait-line`, or fixture-builder commands when ordinary shell clearly expresses the contract.
- A semantic checker is justified for structured JSON or JSONL, multi-record correlation, redaction and non-leak rules, bounded diagnostic summaries, or another contract that would become brittle or unreadable in shell.
- A process helper is justified for readiness polling, bounded shutdown, child-process failure detection, or cross-platform coordination that shell cannot express reliably.
- Prefer one shared helper with explicit actions over several tiny utilities when the actions share parsing or process machinery.
- Unit-test the pure parsing and decision logic behind reusable helpers. Do not unit-test thin shell composition or re-test third-party CLI behavior.
- Keep helpers diagnostic on failure: preserve the newest bounded log output and identify whether timeout, early process exit, malformed data, or semantic mismatch caused the failure.

## Assertions and Output

- Apply [verification boundaries](../standards.old/verification-boundaries.md): assert the scenario's product contract without rechecking setup or publication already guaranteed by successful commands.
- Assert observable user-facing behavior rather than internal implementation details.
- Prefer filesystem state, installed tools, service status, permissions, generated config, exit status, protocol results, and existing lifecycle logs over assertions about internal argument assembly.
- For one invocation with one output assertion, prefer a direct pipeline:

  ```bash
  # should report the selected mode
  my-cli inspect | grep -F "mode" | grep -F "safe"
  ```

- Chain fixed-string greps when stable tokens must occur on the same line. Do not assert terminal padding, alignment whitespace, color escape sequences, or complete human prose unless those are explicitly stable contracts.
- Grep a product-generated log directly when that log is the observable lifecycle, audit, or safety record.
- Keep product invocations and behavior assertions visible in the owning README, with scenario-specific expected values there or in its fixtures. Helpers may handle justified parsing or process mechanics, but must not turn the example into an opaque runner call.
- Do not redirect command output to a temporary file solely so the next command can grep it.
- Capture output once when:

  - one required or stateful invocation supports multiple assertions;
  - rerunning it may produce a different result;
  - a complete failure output or secret non-leak check is required;
  - background-process output must be inspected later;
  - the output artifact itself is the contract.

- Use `tee` when captured output should remain visible in CI diagnostics. Otherwise use the simplest truthful redirection.
- Prefer semantic tokens in diagnostic and human-readable output. Reserve exact full-value assertions for stable protocol, config, version, safety, and machine-readable contracts.
- If a command can run only once, capture it and reuse the output rather than weakening the assertions or invoking it again.

## Runtime State and Process Lifecycles

- Store runtime-derived paths, process IDs, snapshots, and stateful command results under the scenario's `TMPDIR` when later Leia blocks need them.
- Do not treat those runtime artifacts as fixtures; they are evidence produced by the flow.
- When product behavior mutates a checked-in input tree, copy it under the scenario's `TMPDIR` first and run against the copy; keep the checked-in source deterministic.
- Prefer readiness polling against a meaningful product signal over fixed sleeps.
- Bound every readiness and shutdown wait. Allow enough time for cold CI startup and report the relevant process or log state when the bound expires.
- Keep genuine operational waits in the owning installed flow. Inject deterministic time and process boundaries in units; keep component readiness waits bounded around the native contract being exercised. Review slow fixtures and duplicate flows before increasing timeouts.
- A deliberate edit used to exercise watching, rebuilding, or restart behavior is an action under test, not static fixture generation.

## Real Product Execution

- Run the real public entrypoint when CI can do so safely. Do not substitute fake bootstrap scripts, private config writes, synthetic tool success, or local stubs for the supported product flow.
- When a public registration or onboarding command is part of the integration contract, use it even if a static config could be written more cheaply.
- Prepare the distribution from the revision under review using the product's build and packaging path. Run scenarios against that candidate; a source entrypoint or previously published version does not establish its behavior.
- For npm products, install the candidate tarball into an isolated consumer and use its installed executable or public exports. Keep product resolution independent of checkout source, development dependencies, and workspace links. Check installed declarations through that same consumer when types are part of the package contract.
- For standalone executables, run the compiled candidate outside the checkout with its declared release assets. Exclude source and development dependencies; when runtime-independent operation is promised, exercise it without an installed JavaScript runtime.
- Keep consumer assertions in the existing owning example or a focused package example. Before consolidating, identify surviving coverage for distinct safety, protocol, and platform contracts. Remove the replaced consumer runner, duplicate assertions, and supporting scripts, workflows, fixtures, and docs only when their guarantees remain covered and they no longer have a consumer.
- Preserve distinct static package validation, registry dry runs, and publication checks under [verification boundaries](../standards.old/verification-boundaries.md). Passing Leia scenarios establishes the tested consumer behavior, not successful publication.
- Test the runtime mode the product actually supports. Do not enable unrelated container, VM, sandbox, daemon, channel, or service behavior merely because the dependency offers it.
- If the safe default target is manageable to clean up, testing that default target directly is acceptable instead of forcing an example-local override.
- Keep secrets in CI-managed environment variables. A scenario that requires a secret must fail clearly when it is absent and must assert that owned output and logs do not expose it.

## Model-Backed Scenarios

- Do not invoke a live AI model when model execution is not part of the contract and static configuration, fixtures, or deterministic assertions can truthfully prove the behavior.
- When a live model is required and exact model identity or model quality is not under test, use the lowest-cost, generally available, non-specialized model that supports the required provider and capabilities.
- Use a larger, specialized, or exact model only when the scenario explicitly tests that model or a capability the lower-cost default cannot provide. State that reason in the scenario.
- Keep model selection configurable through one repository-level CI environment variable with one declared default. Do not repeat model identifiers across workflows, README files, and helpers.
- Minimize model invocations, input and output tokens, and retries while preserving the contract. Do not retry nondeterministic output merely to obtain a preferred response.
- Scope model credentials and model-specific environment to the model-backed scenario or matrix entry. Other scenarios must not receive them.
- Review the repository default when model availability or pricing changes. Do not encode a current provider model identifier in shared Canon guidance.

## Leia Version, Script, and Invocation

Use [`@lando/leia`](https://www.npmjs.com/package/@lando/leia) in the compatible `^2.0.0` range. Use an exact beta only during a deliberate prerelease rollout.

By default, expose Leia through the consuming repository's `package.json`:

```json
{
  "scripts": {
    "leia": "bun ./node_modules/.bin/leia"
  },
  "devDependencies": {
    "@lando/leia": "^2.0.0"
  }
}
```

Invoke scenarios with `bun run leia` by default. In CI, prefer [`tanaabased/actions/run-leia@v1`](https://github.com/tanaabased/actions/blob/main/run-leia/README.md), which invokes that script and owns temporary-state cleanup; runtime installation, dependencies, scenario setup, and assertions remain caller-owned. Follow [Leia's Bun CLI documentation](https://github.com/lando/leia/blob/main/CLI.md#bun) for Leia-owned options instead of copying its command reference here.

The default script runs Leia with Bun; commands inside scenario blocks retain their declared runtimes. Follow [Test Runtimes](../guides/test-consumer-runtime.md) for CI setup and avoid Bun overrides that could redirect a Node runtime check.

When the script or wrapper changes `PATH`, executable resolution, or runtime so the scenario exercises a checkout command instead of the intended installed host, invoke the installed Leia CLI directly with a compatible runtime. Explain the exception beside the invocation and verify the selected product executable and runtime from the scenario's environment. Keep testing the candidate distribution; changing launchers is not a substitute for installed acceptance coverage.

Capture bounded, secret-safe failure diagnostics before cleanup. If a wrapper removes required evidence before it can be captured, use a direct Leia invocation for that job with explicit temporary-state ownership, diagnostic capture, and cleanup. Preserve Leia's failure status and report cleanup failures; do not add another wrapper merely to work around the first.

Do not add `examples/package.json` solely for Leia's generated harness. Retain a CommonJS boundary when repository-authored `.js` scenario helpers use `require` or `module.exports`. Consult Leia's scenario documentation for module selection and shell behavior.

## CI Guidance

- Prioritize readable, consistent example workflows across repositories over avoiding harmless unused setup. Prefer one linear setup sequence shared by the scenario matrix; conditional steps require a concrete correctness, security, or platform constraint, not merely a chance to save a little work.
- Keep scenario-specific onboarding, configuration, and behavior in the owning README. Let shared actions supply their documented runtimes and tools; do not add redundant installers or preflight steps when the next operation already reports the missing prerequisite clearly.
- Run mutating, secret-backed, or platform-dependent Leia scenarios on fresh CI runners by default.
- Map one matrix entry to one example so failures identify the broken user flow directly.
- Keep matrix names aligned with scenario directory names.
- Prepare dependencies and the release-shaped product once per job, then invoke one scenario README.
- A shared workflow may expose non-secret common environment to every matrix entry, but secrets and model-specific values must be scoped to the scenarios that own them.
- Prefer a repo-local `TMPDIR` when runner temp behavior or sandboxing is unreliable. Ignore its generated contents and commit any required package boundary rather than generating repository contract files in CI.
- Do not add cleanup solely to erase runner-owned state on an ephemeral job.
- Do not run machine-mutating scenarios locally unless the user explicitly requests operational validation.

## Review Checklist

- Does the README cover one user-visible flow?
- Is every constant input checked in beside its sole owning scenario or hoisted only after proven sharing?
- Are public product commands retained where their behavior is part of the contract?
- Are generated files limited to runtime-derived state and evidence?
- Are product invocations and behavior assertions visible in the README, with scenario-specific expected values there or in its fixtures?
- Are checked-in inputs copied under `TMPDIR` before product behavior mutates them?
- Are simple assertions direct and semantic rather than whitespace-sensitive?
- Is captured output reused for a real reason?
- Are existing product logs inspected directly instead of duplicated?
- Is every helper justified by structured semantics, process coordination, or proven reuse?
- Are waits bounded, readiness-based, and diagnostic on failure?
- Does CI run the prepared product artifact in its intended runtime mode?
- Are secrets required explicitly and protected from output?
- Is each live model invocation required by the contract and using the lowest-cost compatible model?
- Are model selection and credentials centralized and scoped to model-backed scenarios?
- Is cleanup present only when resources can persist or cleanup behavior is itself under test?
- Does each assertion use the smallest shared testing layer, keeping bounded subsystem contracts in components and installed product flows in Leia?
