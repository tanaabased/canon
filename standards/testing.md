---
id: test
tags: [test, javascript, typescript, unit, component, leia, integration, fixtures, regression]
status: in-progress
---

# Testing

## Scope

Testing governs which risks need coverage, which test approach and tools fit them, and what a passing result establishes. CI owns when those tests run and which results gate a change.

## Choose the test boundary

Use the smallest test that would catch a consequential mistake. Classify each assertion by the behavior it exercises. One file can cover several levels.

| Level      | What can go wrong?                                       | What to exercise                                                                                                                                             |
| ---------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Unit       | A decision or transformation gives the wrong answer.     | Supply controlled inputs and isolate incidental effects.                                                                                                     |
| Component  | Correct pieces fail to cooperate.                        | Exercise real internal wiring through the subsystem's interface. Substitute external services and use small native fixtures when the boundary requires them. |
| End-to-end | A supported user journey fails in the delivered product. | Exercise the real entrypoint in the promised environment. Use Leia for executable user journeys where it fits.                                               |

A product can need several levels. Test a CLI's option precedence in isolation, its command wiring with a fake service and its installed executable through a user scenario. For Vue, a pure helper can use a unit test and an interaction can use Vue Test Utils with Vitest. Use a browser when rendering or focus depends on it. A component test can cover a backend subsystem just as well.

## Evidence and cost

Derive expectations from the contract independently of the implementation and mocked answers. Keep a case when it exposes a meaningful failure that other checks miss at a reasonable cost. Preserve distinct safety and failure paths when consolidating tests. A new function alone doesn't require a new test.

Use the project's effective suite. For new JavaScript and TypeScript units and non-framework components, prefer Mocha and `node:assert/strict`. Name Mocha cases and executable scenario assertions with a lowercase `should` phrase describing the expected behavior. Keep setup comments distinct where the runner allows it.

## Consumer runtime

Test the prepared artifact outside the source checkout under the runtime promised to consumers. Exercise the installed executable, public library exports or plugin entrypoint that the product actually ships. A passing development suite alone cannot establish that a consumer can load the package.

Use the smallest check that proves the claim for each supported interface. A Bun test harness can launch a Node CLI. The CLI must actually run under Node for that result to establish Node compatibility. Keep runtime setup with the workflow and concrete checks with the product guide.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Evidence.** Compare Verification Boundaries and Recorded Responses. Which claims require a fixture or an installed host? A package listing cannot prove a plugin loads. Retain narrow structural checks for exact invariants. Distinguish local results, recorded evidence and hosted runs.
