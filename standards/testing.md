---
id: test
tags: [test, javascript, typescript, frontend, fixtures, review]
status: complete
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Testing

## Scope

This is how we test software at Tanaab, decide when we’ve tested enough and interpret the results. Our goal is to catch the failures that matter with as little test code as possible.

- **Levels.** Choose [what to exercise and which tools to use](#levels) and [where to put tests](#placement).
- **Coverage.** Decide [how much to test](#how-much-to-test) and [how to design reliable tests](#design).
- **Evidence.** Decide [which conclusions the results support](#evidence).

These decisions govern our software tests. The evidence rules also apply to reviews.

## Levels

<!-- canon-section: inventory -->

Classify each assertion by what it exercises. A single file can cover several levels. Keep an effective existing suite and prefer these tools for new coverage where they fit.

| Level      | What we test                                       | Tools                                                                                                                                                                                                        | Skills                                                                                                                                                                                                                | Guides                                                                                                                                                                      |
| ---------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unit       | A single decision or transformation.               | <ul><li>[`mocha`](https://mochajs.org/) and [`node:assert/strict`](https://nodejs.org/api/assert.html)</li></ul>                                                                                             | <ul><li>[`$tanaab-typescript-unit-test-advisor`](../skills/typescript-unit-test-advisor/README.md)</li></ul>                                                                                                          | <ul><li>[Write a TypeScript or JavaScript unit test](../guides/test-typescript-unit.md)</li></ul>                                                                           |
| Component  | How parts work together, including Vue components. | <ul><li>[`mocha`](https://mochajs.org/) and [`node:assert/strict`](https://nodejs.org/api/assert.html)</li><li>[`vitest`](https://vitest.dev/) and [Vue Test Utils](https://test-utils.vuejs.org/)</li></ul> | <ul><li>[`$tanaab-typescript-component-test-advisor`](../skills/typescript-component-test-advisor/README.md)</li><li>[`$tanaab-vue-component-test-advisor`](../skills/vue-component-test-advisor/README.md)</li></ul> | <ul><li>[Write a TypeScript or JavaScript component test](../guides/test-typescript-component.md)</li><li>[Test a Vue component](../guides/test-vue-component.md)</li></ul> |
| End-to-end | A user task through the delivered product.         | <ul><li>[`leia`](https://github.com/lando/leia)</li></ul>                                                                                                                                                    | <ul><li>[`$tanaab-leia-advisor`](../skills/leia-advisor/README.md)</li></ul>                                                                                                                                          | <ul><li>[Write a Leia scenario](../guides/test-leia-scenario.md)</li></ul>                                                                                                  |

Use these supporting tools across levels as needed.

- [`c8`](https://github.com/bcoe/c8) measures code coverage.
- [`@copilotkit/aimock`](https://github.com/CopilotKit/aimock) supplies predictable responses for [agent scenarios](../guides/test-leia-scenario.md#model-backed-scenarios) when the model’s judgment is incidental.

## Placement

<!-- canon-section: rules -->

- **Keep tests beside their owner.** Place a unit test beside its source and a component test beside the entry point whose behavior it exercises. Match the [filename and casing](./naming.md). Recommend moving detached suites when reviewing existing projects.
- **Reserve `test/` for shared needs.** Keep shared fixtures, harnesses and tests with no single owner there. Preserve paths a runner requires. Keep Leia scenarios in `examples/`.

## How much to test

<!-- canon-section: rules -->

- **Start with a risk.** Name a plausible mistake and its cost to users. Prioritize consequential failures and known regressions. For partial failures, check side effects and whether a retry is safe.
- **Use the smallest effective test.** Choose the least expensive test that reliably catches the mistake. A new function alone doesn’t justify a new test.
- **Make tests earn their keep.** Stop when existing tests cover the risk. Weigh each test’s value against its running and maintenance costs. Before removing it, identify what still catches the failure or why the risk no longer warrants a test.

Coverage percentages can reveal untested code. They can’t tell us whether we’ve tested enough.

## Design

<!-- canon-section: rules -->

- **Test what we own.** Check what we promise callers and how we use dependencies. Leave dependency internals to their maintainers. A mock can supply inputs, but our code must make the decision under test. Use real collaborators when a substitute could hide the failure.
- **Test the test.** Identify a plausible mistake the assertion would catch. For a regression, confirm the test fails for the right reason before the fix and passes afterward whenever practical.
- **Make tests repeatable.** Isolate mutable state and control incidental dependencies so tests can run independently and in any order.
- **Keep tests simple.** Apply the same care to test code as to production code. Choose inputs and helpers that make the expected outcome easy to see.
- **Fail clearly.** A failure should tell you which behavior broke, what you expected and what actually happened.

For installation or runtime compatibility, test the delivered product outside the checkout in the supported environment.

## Evidence

<!-- canon-section: rules -->

- **Match the claim to the check.** Draw only the conclusions the evidence supports. A package listing can establish which files shipped. It can’t establish that the package works.
- **Separate gaps from defects.** Report demonstrated violations as findings. Explain what sampling, substitutions or skipped checks leave unverified. A [recorded response](../guides/test-recorded-responses.md) can show how we handle that input. It can’t tell us what the provider returns today.
