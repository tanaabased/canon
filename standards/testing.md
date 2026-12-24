---
id: test
tags:
  - test
  - javascript
  - typescript
  - unit
  - component
  - leia
  - integration
  - fixtures
  - regression
  - review
  - audit
status: needs-review
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Testing

## Scope

This is how we choose tests and decide what the evidence from a test or review establishes.

- **Coverage.** Match the [test boundary](#choose-the-test-boundary) and [tools](#test-tools) to the behavior at risk.
- **Evidence.** Check the [consumer runtime](#consumer-runtime) and the [limits of the evidence](#evidence-and-cost).
- **Cost.** Decide [which checks to run](#selecting-checks) and [which to keep](#keeping-useful-coverage).

The evidence rules apply to tests and reviews. The subject of a review determines its criteria. Test levels and tools apply only when testing software. CI governs when checks run and which results gate a change.

## Choose the test boundary

<!-- canon-section: rules -->

**Test the behavior at risk.** Use the smallest test that catches a consequential mistake. Classify each assertion by what it exercises. One file can cover several levels.

| Level      | What can go wrong?                                       | What to exercise                                                                                                                          |
| ---------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Unit       | A decision or transformation gives the wrong answer.     | Supply controlled inputs and isolate incidental effects.                                                                                  |
| Component  | Correct pieces fail to cooperate.                        | Exercise real internal wiring through the subsystem’s interface. Substitute external services and use small native fixtures where needed. |
| End-to-end | A supported user journey fails in the delivered product. | Exercise the real entrypoint in the promised environment.                                                                                 |

Choose coverage by risk. A single product can need all three levels, and component tests can cover backend subsystems as well as UI components.

## Test tools

<!-- canon-section: inventory -->

Use the project’s effective suite. Prefer these tools for new coverage where they fit.

| Tool                             | Use                                                                            | Skills                                                                                                                                                                                                                    | Guides                                                                                                                                                                                              |
| -------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mocha` and `node:assert/strict` | Test JavaScript and TypeScript units and non-framework components.             | <ul><li>[`$tanaab-typescript-unit-test-advisor`](../skills/typescript-unit-test-advisor/README.md)</li><li>[`$tanaab-typescript-component-test-advisor`](../skills/typescript-component-test-advisor/README.md)</li></ul> | <ul><li>[Write a TypeScript or JavaScript unit test](../guides/test-typescript-unit.md)</li><li>[Write a TypeScript or JavaScript component test](../guides/test-typescript-component.md)</li></ul> |
| `c8`                             | Measure or enforce coverage when needed.                                       |                                                                                                                                                                                                                           |                                                                                                                                                                                                     |
| `vitest` and Vue Test Utils      | Check Vue interactions. Use a browser when rendering or focus depends on it.   | <ul><li>[`$tanaab-vue-advisor`](../skills/vue-advisor/README.md)</li></ul>                                                                                                                                                | <ul><li>[Build a Vue component](../guides/code-vue-component.md)</li></ul>                                                                                                                          |
| `leia`                           | Run documented examples as tests against the installed product.                | <ul><li>[`$tanaab-leia-advisor`](../skills/leia-advisor/README.md)</li></ul>                                                                                                                                              | <ul><li>[Write a Leia scenario](../guides/test-leia-scenario.md)</li></ul>                                                                                                                          |
| Recorded responses               | Replay reviewed examples of external data through the code that consumes them. |                                                                                                                                                                                                                           | <ul><li>[Record and refresh a test fixture](../guides/test-recorded-responses.md)</li></ul>                                                                                                         |

## Evidence and cost

<!-- canon-section: rules -->

- **Define success independently.** Derive expected behavior from the contract, independently of the implementation and mocked answers. Name `mocha` cases and executable scenario assertions with a lowercase `should` phrase. Distinguish setup comments where the runner allows it.
- **Limit the claim to the evidence.** A parsed workflow can establish permissions and a package listing can show file presence. Neither proves the product runs. Keep static checks for concrete gaps and avoid snapshots of incidental details.
- **Separate gaps from defects.** State what you checked, what you sampled and what remains unverified. Explain how missing evidence limits the result and continue independent checks.
- **Keep replay independent.** Use sanitized, reviewed fixtures. Ordinary test runs must never refresh or approve them. Replay proves local handling of recorded inputs. Current provider compatibility, model judgment and host behavior need separate evidence.

## Consumer runtime

<!-- canon-section: rules -->

- **Run what users receive.** Test the prepared executable, library exports or plugin entrypoint outside the checkout under the promised runtime. A test harness running under `bun` can launch a CLI with `node`. Running the CLI under `bun` alone cannot establish Node.js compatibility.
- **Exercise each supported adapter.** Where hosts interpret shared configuration differently, cover omitted, explicit, invalid and unavailable inputs. Keep runtime setup with the workflow and concrete checks with the product guide.

## Selecting checks

<!-- canon-section: rules -->

- **Start with the narrowest reliable check.** Broaden for distinct risks, repository rules or explicit requests. Preserve required gates. Honor explicit selections, report zero matches and distinguish focused local results, full suites and hosted runs.
- **Recheck for a reason.** Reuse verified results while the relevant inputs stay the same. Check again for an unmet requirement, a known defect, a material risk or an explicit request. Limit retries for delayed results and distinguish pending checks from failures.

## Keeping useful coverage

<!-- canon-section: rules -->

- **Keep tests for distinct failures.** A new function alone does not require another test. Before retiring a check, identify the failure it catches. Preserve coverage of identity, authorization, destinations, duplicate effects, uncertain outcomes and protocol or platform differences.
- **Weigh cost against risk.** Resolve conflicting expectations against the contract. Retire redundant or obsolete cases and explain any deliberate gap. Speed alone cannot determine value.
