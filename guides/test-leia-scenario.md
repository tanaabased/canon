---
standard: test
owner: test
tags: [test]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a Leia scenario

**STANDARD:** [Testing](../standards/testing.md)

## Why

A reader should be able to follow an example and get the promised result from the installed product. Leia runs those same commands as tests. Use it when a working source checkout could hide a missing package file, a broken entrypoint or a failure in a supported host.

## Before you start

Identify the candidate build, the supported runtime and where the scenario can safely run. Read the repository's execution rules. Use fresh CI runners for machine changes, secrets or platform-dependent work. Local execution of those scenarios requires explicit authorization.

Use the project's installed Leia 2.x and existing runner. If setup is missing, prepare the applicable [supporting files](#inventory) and add the dependency in the package that owns the examples.

```sh
# should install the project's scenario runner
bun add --dev '@lando/leia@^2.0.0'
```

Expose `"leia": "bun ./node_modules/.bin/leia"` in `package.json`. Use an exact beta only for an intentional prerelease rollout.

## Steps

1. Choose [one user journey](#scope-and-placement). Write down the result and a plausible failure that the example must catch. Check which existing scenario, unit or component already covers it.
2. Adapt the [scenario README](../templates/leia-markdown-example-readme.md) at `examples/<scenario>/README.md`. Replace `{{ example_name }}` and the sample installation flow. Remove the starter comment. Explain the initial state, action, expected result and limits before the first command.
3. Prepare the [actual candidate](#real-product-execution). Keep constant inputs beside the example and isolate mutable state. Follow the [process](#runtime-state-and-process-lifecycles) or [model](#model-backed-scenarios) rules only when that behavior matters.
4. Show the public command and [check its effect](#assertions-and-output). Add cleanup where necessary. Read the page as a user before [running it](#verification).
5. For CI, render the [Leia starter](../templates/pr-examples-tests.yml.mtpl.txt) into `.github/workflows/pr-examples-tests.yml`. Adapt the [worked example](../examples/ci-good-leia-pr-workflow.yml.md) to the supported platforms and build. Check that a failure identifies the affected scenario.

## Inventory

Use the package that owns the examples unless a different target was requested. Reuse existing project setup. Only add files the scenario needs.

| Destination          | Template                                                 | When to use                                                                   | Ownership |
| -------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------- | --------- |
| `.bun-version`       | [.bun-version](../templates/.bun-version.mtpl.txt)       | At the repository root when the project selects Bun for Leia.                 | `starter` |
| `Brewfile`           | [Brewfile](../templates/Brewfile.mtpl.txt)               | Required at the repository root for core and project-specific system tools.   | `starter` |
| `examples/AGENTS.md` | [Editing guidance](../templates/leia-examples-agents.md) | Only when example authors need durable instructions beyond the root guidance. | `starter` |
| `package.json`       | [package.json](../templates/package.json.mtpl.txt)       | When setting up the Leia script or development dependency.                    | `starter` |

## Rules

### Scope and placement

Use the [smallest test boundary](../standards/testing.md#levels) that catches the failure. Filesystem, socket and process checks can belong in a component test. Prefer Leia when the installed executable, public import, host integration or released file layout matters. Keep one end-to-end harness per contract unless another covers a distinct risk.

- Add a check only when it advances the declared path or protects an essential guarantee. Explain a proposed scope change before expanding the example to accommodate it.
- Before adding an install, restart, model turn, or live provider request, identify the required behavior existing evidence cannot establish and its execution cost. Retain representative convergence or duplicate-prevention checks when they are part of the declared result; route independent recovery cases and permutations to their narrowest owner.
- Remove confirmed duplication after identifying surviving coverage for distinct safety, protocol, and platform guarantees. Remove unused support only after its consumers are gone; do not mechanically relocate checks that already have sufficient coverage.
- During testing-value review, compare installed outcomes and expensive setup across scenarios, not just assertion text. Keep representative supported product integration that cheaper checks cannot establish; do not retain a journey solely to re-test host guarantees. Use the existing model-backed and runtime policies below to judge deterministic fixtures, live-model cost, and meaningful OS/runtime differences rather than multiplying every scenario across every available environment.
- Keep each scenario's scope in its README. Matrices select scenarios and examples-level guidance gives editing rules; neither should repeat individual scopes.
- Distinguish executed checks from manual or future acceptance work and still-present checks awaiting relocation. Link only existing destinations; state an ownership gap rather than inventing a destination or claiming an unperformed split.

### Scenario shape

- Put each user-visible flow in `examples/<scenario>/README.md`.
- Link to the scenario from the step or setting it illustrates. The scenario’s own `## Testing` section holds the commands Leia runs. Readers can follow the same example by hand.
- Keep useful fixture rationale, regression context, and scenario limitations beside the relevant setup or assertions in this README. Explain what a maintainer needs to understand the scenario without repeating what its commands already make clear.
- Link the resolving issue when it explains a non-obvious regression, but keep the example understandable without opening it. Essential user requirements remain in product docs; temporary debugging and validation history stay in the PR.
- Keep one scenario per README. Add a scenario only for a distinct installed flow, native boundary, safety contract, or incompatible setup; a separate matrix identity alone does not justify another scenario.
- Prefer broad contract names such as `install`, `options`, `envvars`, `model`, or `agent` unless the scenario truly owns one narrow case.
- Use this default README structure:

  1. Title and a short critical-path paragraph naming the trigger, necessary transitions, and observable terminal result; a focused safety contract may end in a meaningful refusal
  2. Included behavior, adjacent exclusions with links to existing owners, and concise evidence limits, all before executable setup
  3. `## Setup` when the scenario needs preparation
  4. `## Testing`
  5. Optional `## Cleanup`

  Use headings such as `What Belongs Here`, `What Does Not Belong Here`, and `Notes`, or equivalent prose and headings. Combine short explanations and omit empty sections; describe the boundary without inventorying every assertion.

- Keep setup minimal and run the real prepared product surface before asserting its observable results.
- Make each scenario runnable with its declared prerequisites without relying on another example's execution or leftover state.
- Add CLI and library coverage when both are supported public interfaces with contracts to prove. Do not duplicate every scenario across interfaces or build a scenario-by-interface matrix merely for symmetry.
- Add `## Cleanup` only when teardown is part of the product contract, a resource can persist beyond the runner, or later work shares the same environment.

### Scenario style

- Start every test with one `# should ...` line in `lower w EMPHACASE`. Use lowercase for ordinary words and all caps for proper names, acronyms and emphasis.
- Keep one observable behavior per `# should ...` block.
- Prefer one command per line. Avoid `command && next-command` when the selected shell's fail-fast mode makes ordinary newline sequencing equivalent; retain conditional chaining when it is the behavior being expressed.
- Preserve the exact spelling of literals such as commands, flags, paths, environment variables, HTTP methods, status codes and expected output.
- Split a block when it mixes unrelated contracts, needs `and` or `or` to describe its purpose, or grows beyond roughly 12 to 15 command lines without being one coherent multiline command.

### Fixture and support ownership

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

### Helpers

- Use shell-native `test`, `cmp`, `grep -F`, command substitution, and exit-status checks for straightforward assertions and scenario-local process coordination. Use JavaScript only when structured semantics, portability, or coordination complexity would be materially worse in shell.
- Do not add preflight existence checks when the immediately following product command validates the same prerequisite clearly. Retain them when the state itself is under test or the check materially improves failure diagnostics.
- Do not introduce generic wrappers such as `assert-line`, `wait-line`, or fixture-builder commands when ordinary shell clearly expresses the contract.
- A semantic checker is justified for structured JSON or JSONL, multi-record correlation, redaction and non-leak rules, bounded diagnostic summaries, or another contract that would become brittle or unreadable in shell.
- A process helper is justified for readiness polling, bounded shutdown, child-process failure detection, or cross-platform coordination that shell cannot express reliably.
- Prefer one shared helper with explicit actions over several tiny utilities when the actions share parsing or process machinery.
- Unit-test the pure parsing and decision logic behind reusable helpers. Do not unit-test thin shell composition or re-test third-party CLI behavior.
- Keep helpers diagnostic on failure: preserve the newest bounded log output and identify whether timeout, early process exit, malformed data, or semantic mismatch caused the failure.

### Assertions and output

- Assert the scenario's product contract without rechecking setup or publication already guaranteed by successful commands.
- Assert observable user-facing behavior rather than internal implementation details.
- Prefer filesystem state, installed tools, service status, permissions, generated config, exit status, protocol results, and existing lifecycle logs over assertions about internal argument assembly.
- For one invocation with one output assertion, prefer a direct pipeline:

  ```bash
  # should report the selected mode
  set -o pipefail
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

### Runtime state and process lifecycles

- Store runtime-derived paths, process IDs, snapshots, and stateful command results under the scenario's `TMPDIR` when later Leia blocks need them.
- Do not treat those runtime artifacts as fixtures; they are evidence produced by the flow.
- When product behavior mutates a checked-in input tree, copy it under the scenario's `TMPDIR` first and run against the copy; keep the checked-in source deterministic.
- Give resources created in shared services a unique name per scenario and run so concurrent tests can’t interfere with each other.
- Prefer readiness polling against a meaningful product signal over fixed sleeps.
- Bound every readiness and shutdown wait. Allow enough time for cold CI startup and report the relevant process or log state when the bound expires.
- Keep genuine operational waits in the owning installed flow. Inject deterministic time and process boundaries in units; keep component readiness waits bounded around the native contract being exercised. Review slow fixtures and duplicate flows before increasing timeouts.
- A deliberate edit used to exercise watching, rebuilding, or restart behavior is an action under test, not static fixture generation.

### Real product execution

- Run the real public entrypoint when CI can do so safely. Do not substitute fake bootstrap scripts, private config writes, synthetic tool success, or local stubs for the supported product flow.
- When a public registration or onboarding command is part of the integration contract, use it even if a static config could be written more cheaply.
- Prepare the distribution from the revision under review using the product's build and packaging path. Run scenarios against that candidate; a source entrypoint or previously published version does not establish its behavior.
- For npm products, install the candidate tarball into an isolated consumer and use its installed executable or public exports. Keep product resolution independent of checkout source, development dependencies, and workspace links. Check installed declarations through that same consumer when types are part of the package contract.
- For standalone executables, run the compiled candidate outside the checkout with its declared release assets. Exclude source and development dependencies; when runtime-independent operation is promised, exercise it without an installed JavaScript runtime.
- Keep consumer assertions in the existing owning example or a focused package example. Before consolidating, identify surviving coverage for distinct safety, protocol, and platform contracts. Remove the replaced consumer runner, duplicate assertions, and supporting scripts, workflows, fixtures, and docs only when their guarantees remain covered and they no longer have a consumer.
- Preserve distinct static package validation, registry dry runs, and publication checks. Passing Leia scenarios establishes the tested consumer behavior, not successful publication.
- Test the runtime mode the product actually supports. Do not enable unrelated container, VM, sandbox, daemon, channel, or service behavior merely because the dependency offers it.
- If the safe default target is manageable to clean up, testing that default target directly is acceptable instead of forcing an example-local override.
- Keep secrets in CI-managed environment variables. A scenario that requires a secret must fail clearly when it is absent and must assert that owned output and logs do not expose it.

### Model-backed scenarios

Use a strict mock such as [`@copilotkit/aimock`](https://github.com/CopilotKit/aimock) to exercise the agent and tool loop when the model’s judgment is incidental. Follow [Record and refresh a test fixture](./test-recorded-responses.md) when response shape matters. Use a live model only for behavior a fixture cannot establish.

- Do not invoke a live AI model when model execution is not part of the contract and static configuration, fixtures, or deterministic assertions can truthfully prove the behavior.
- When a live model is required and exact model identity or model quality is not under test, use the lowest-cost, generally available, non-specialized model that supports the required provider and capabilities.
- Use a larger, specialized, or exact model only when the scenario explicitly tests that model or a capability the lower-cost default cannot provide. State that reason in the scenario.
- Keep model selection configurable through one repository-level CI environment variable with one declared default. Do not repeat model identifiers across workflows, README files, and helpers.
- Minimize model invocations, input and output tokens, and retries while preserving the contract. Do not retry nondeterministic output merely to obtain a preferred response.
- Keep live model credentials out of offline replay. Use a separate job when a live call needs different access.
- Review the repository default when model availability or pricing changes. Do not encode a current provider model identifier in shared Canon guidance.

### Run Leia

Run Leia with Bun. If a scenario tests a Node CLI, make Node available and use the installed executable without `--bun` or an equivalent override. Check supported options against the installed version and the [Leia CLI documentation](https://github.com/lando/leia/blob/main/CLI.md#bun).

When the script or wrapper changes `PATH`, executable resolution, or runtime so the scenario exercises a checkout command instead of the intended installed host, invoke the installed Leia CLI directly with a compatible runtime. Explain the exception beside the invocation and verify the selected product executable and runtime from the scenario's environment. Keep testing the candidate distribution; changing launchers is not a substitute for installed acceptance coverage.

Capture bounded, secret-safe failure diagnostics before cleanup. If a wrapper removes required evidence before it can be captured, use a direct Leia invocation for that job with explicit temporary-state ownership, diagnostic capture, and cleanup. Preserve Leia's failure status and report cleanup failures; do not add another wrapper merely to work around the first.

Do not add `examples/package.json` solely for Leia's generated harness. Retain a CommonJS boundary when repository-authored `.js` scenario helpers use `require` or `module.exports`. Consult Leia's scenario documentation for module selection and shell behavior.

### GitHub Actions

Prefer [run-leia v1](https://github.com/tanaabased/actions/blob/main/run-leia/README.md). The caller prepares the runtime, dependencies and candidate. The action invokes the repository script and handles temporary state and cleanup. Set the scenario shell explicitly, enable stdin when needed and use zero retries for deterministic checks.

- Prioritize readable, consistent example workflows across repositories over avoiding harmless unused setup. Prefer one linear setup sequence shared by the scenario matrix; conditional steps require a concrete correctness, security, or platform constraint, not merely a chance to save a little work.
- Keep scenario-specific onboarding, configuration, and behavior in the owning README. Let shared actions supply their documented runtimes and tools; do not add redundant installers or preflight steps when the next operation already reports the missing prerequisite clearly.
- Run mutating, secret-backed, or platform-dependent Leia scenarios on fresh CI runners by default.
- Map one matrix entry to one example so failures identify the broken user flow directly.
- Keep matrix names aligned with scenario directory names.
- Prepare dependencies and the release-shaped product once per job, then invoke one scenario README.
- A trusted matrix can pass a shared test credential directly to the Leia step. Separate jobs for different privileges. To exercise a command without automatic authentication, use `env -u TEST_TOKEN my-command` or supply a fixture with `TEST_TOKEN=fixture my-command`. Leia starts a fresh shell for each test, so an `unset` in **Setup** won’t carry over. This controls command behavior only. The runner still receives the credential.
- Prefer a repo-local `TMPDIR` when runner temp behavior or sandboxing is unreliable. Ignore its generated contents and commit any required package boundary rather than generating repository contract files in CI.
- Do not add cleanup solely to erase runner-owned state on an ephemeral job.
- Do not run machine-mutating scenarios locally unless the user explicitly requests operational validation.

## Examples

For a Bash CLI that accepts repeatable items, test the behavior users rely on. This example assumes the prepared `bash-cli.sh` starter is on `PATH`. Both checks should pass with the same executable and no checkout-specific setup.

````markdown
# Select items

Set the default list in the environment. Passing an item on the command line should replace that list. This example covers item selection, leaving installation and help output to separate checks.

## Testing

```bash
# should use the environment list when no items are supplied
output="$(TANAAB_ITEM='env one,env-two' NO_COLOR=1 bash-cli.sh)"
grep -E 'items: env one,env-two$' <<< "$output"

# should replace the environment list with explicit items
output="$(TANAAB_ITEM=env-only NO_COLOR=1 bash-cli.sh --item 'cli one' --item=cli-two)"
grep -E 'items: cli one,cli-two$' <<< "$output"
```
````

## Verification

When recommending a runner or action change, [check the installed and compatible releases](./code-tool-updates.md) of Leia or `run-leia`.

For a safe local Bash scenario, run the selected README from the project root. Replace `items` with the actual scenario directory. Use the approved CI job when local execution is restricted.

```sh
# should exercise the documented example against the prepared command
bun run leia examples/items/README.md --shell bash --retry 0
```

Confirm the expected checks ran and the command resolved to the intended candidate. A successful run with no matching checks proves nothing. In a disposable example, change one expected item and verify the corresponding assertion fails. Restore it and rerun. During read-only review, trace the failure without editing the example.

Check that the scenario stands alone, leaves checked-in inputs unchanged and cleans up resources it owns. Check bounded failure diagnostics for secrets. Report the actual runner, platform, candidate and skipped coverage. A local run cannot establish hosted results.

## Related material

- To test collaborating modules without installing the product, see [Write a TypeScript or JavaScript component test](https://github.com/tanaabased/canon/blob/main/guides/test-typescript-component.md).
- To run scenarios in a CI matrix, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
- To link a working example from the product README, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md).
- To check Markdown syntax, shell behavior or harness options, see the [Leia scenario reference](https://github.com/lando/leia/blob/main/ADVANCED.md).
