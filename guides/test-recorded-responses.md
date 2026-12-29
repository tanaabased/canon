---
standard: test
owner: test
tags: [test, fixtures]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Record and refresh a test fixture

**STANDARD:** [Testing](../standards/testing.md)

## Why

A recorded response can catch a mismatch between a test double and the real producer while keeping routine checks offline.

Use this policy when correctness depends on an external CLI, SDK, RPC, or native-tool response shape, or when mock-AI tests in Codex or OpenClaw projects use recorded responses or approval-style expectations. Prioritize recordings after a relevant version or interface change or a regression caused by an incorrect fake. Prefer simple deterministic inputs when recordings add no fidelity the test needs; don't require captures for every dependency or ordinary synthetic unit fixture.

## Steps

1. **Record:** Explicitly capture a selected response into a candidate, separately from approved expectations. Retain the source command or method and request shape, relevant tool version, capture time and sanitized source provenance, and brief rationale. Use controlled resources and follow the consuming repository's isolation and authorization rules for every live operation.
2. **Sanitize:** Remove credentials, personal or private content, and machine-specific values before saving candidates or provenance. Preserve contract-relevant field types, optional-field presence or absence, nesting, pagination, output streams, formatting, exit status, meaningful errors, and relationships between identifiers. Normalization must not erase the behavioral difference being tested. Reject incomplete or failed captures unless that failure is the deliberately selected observed case.
3. **Review:** Inspect the candidate, provenance, and diff independently of the fake's implementation and test expectations. Compare them with the producer's response and intended contract; a passing replay alone cannot establish fidelity. Investigate changed output before deciding whether the capture, production code, or expectation needs correction.
4. **Accept:** Intentionally promote the reviewed candidate and its provenance to approved fixtures. Recording must not overwrite approved expectations, and acceptance must not happen merely to make a failing test pass.
5. **Check:** An explicitly requested live comparison captures current behavior and reports differences without replacing approved fixtures. Refresh intentional drift through record, sanitize, review, and accept again.

Ordinary CI tests may replay committed, reviewed fixtures, but must not refresh or approve them automatically. Keep live recording and comparison explicitly invoked and local unless the user authorizes a separate CI workflow; don't add automatic recording or live comparison to CI by default. Reuse existing repository tools instead of requiring a new recording framework.

Keep fixtures flat under the nearest owning test or scenario, following existing ownership rules. Retain only the sanitized evidence and provenance needed to understand or refresh them; don't accumulate raw transcripts or a second fixture catalog. [Agent System's recorded CLI workflow](https://github.com/tanaabased/openclaw-agent-system/blob/main/DEVELOPMENT.md#recorded-cli-fixtures) demonstrates separate candidate capture, provenance inspection, acceptance, and live comparison while preserving JSON text and paginated nesting. Its repository-specific commands and setup aren't a universal requirement.

## Rules

- **Observed captures** come from an identified producer and retain the contract-relevant response after sanitization.
- **Derived cases** deliberately alter or synthesize inputs for edge conditions, such as a missing field or invalid type. Label the change and its purpose; don't present it as observed producer behavior.
- **Unsupported assumptions** have neither captured evidence nor an established contract. Keep them unverified rather than making a plausible fake their evidence.

Replace only the external boundary being mocked. Exercise the local production parser, mapper, or request builder where that contract matters, keeping production command construction, arguments, and the product flow under test intact. Loading a recording after bypassing that code proves little about its handling of the real response.

Keep replay deterministic and offline. Missing fixtures, unexpected requests, or mismatched arguments must fail clearly rather than fall back to a live provider or silently accept new output. Prefer semantic assertions over incidental prose or formatting, retaining exact formatting when it is the contract.

A passing replay establishes how the local code handles the recorded contract. It cannot prove current provider compatibility, live model judgment or installed host behavior. Exercise the installed host separately when that integration matters. Reserve live calls for claims that existing evidence cannot establish.

## Examples

For a paginated review CLI, an observed fixture could retain sanitized JSON text with two page arrays, a string `state`, and a nested `user.login`, alongside the source argv and CLI version. Replay those pages through the production review parser. A copy that removes `user` to test rejection is a derived negative case; label the intentional deletion rather than claiming the CLI emitted it. This is an illustrative pair, not an actual capture.

## Verification

Run the affected test offline with the accepted fixture. Confirm it exercises the production boundary and checks an independently expected result. In a disposable copy, remove the fixture or change the expected request. Replay must fail without contacting the provider or updating the approved files. Verify that the saved data and provenance contain no secrets or private values.

## Related material

- To exercise the fixture through collaborating modules, see [Write a TypeScript or JavaScript component test](https://github.com/tanaabased/canon/blob/main/guides/test-typescript-component.md).
- To use a fixture in a model-backed scenario, see [Write a Leia scenario](https://github.com/tanaabased/canon/blob/main/guides/test-leia-scenario.md#model-backed-scenarios).
