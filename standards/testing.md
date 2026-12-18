---
id: test
tags: [test, unit, component, leia, integration, fixtures, regression]
status: in-progress
---

# Testing

## Scope

Testing governs which risks need coverage, which test approach and tools fit them, and what a passing result establishes. CI owns when those tests run and which results gate a change.

## Consumer runtime

Test the prepared artifact outside the source checkout under the runtime promised to consumers. Exercise the installed executable, public library exports or plugin entrypoint that the product actually ships. A passing development suite alone cannot establish that a consumer can load the package.

Use the smallest check that proves the claim for each supported interface. A Bun test harness can launch a Node CLI. The CLI must actually run under Node for that result to establish Node compatibility. Keep runtime setup with the workflow and concrete checks with the product guide.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Evidence.** Compare Verification Boundaries and Recorded Responses. Which claims require a fixture or an installed host? A package listing cannot prove a plugin loads. Retain narrow structural checks for exact invariants. Distinguish local results, recorded evidence and hosted runs.
- **Behavior names.** Compare Testing Defaults in Code Stack Preferences with Writing Leia Scenarios and the guide template. Should Mocha names and executable example comments both start with lowercase `should`? A shared rule would let readers recognize expected results in both. Preserve required runner syntax and distinguish setup comments from assertions.
- **Test level.** Compare JavaScript and TypeScript unit and component tests, including Vue components, with Leia scenarios. Which risks need a unit, component, process or model test? Keep tests of user-visible behavior at the narrowest level that exposes the failure. Preserve useful existing suites and leave runner-specific fixtures with the guide.
