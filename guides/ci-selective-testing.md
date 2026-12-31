---
standard: ci
owner: ci
tags: [ci, test]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Adopt selective testing

**STANDARD:** [CI](../standards/ci.md)

## Why

A change to an export flag shouldn’t have to wait for every slow import test. Selective testing lets a pull request (PR) run the groups that cover the change while keeping a reliable set of checks on every push.

## Before you start

Choose a repository and revision. Gather the PR workflows, test commands, required checks and recent run timings. Confirm which checks actually gate merges with a maintainer or the repository rules. Mark missing evidence as unknown.

## Steps

1. **Find the wait.** Compare similar runs. Separate queue time, setup and test execution. Compare both time to feedback and total runner minutes, including repeated setup. [Decide whether a split is worth it](#is-it-worth-it).
2. **Map the coverage.** For each expensive suite, trace the behaviors it checks to the code, shared dependencies and fixtures that can break them. Compare current and proposed test paths, triggers, jobs, runners and required checks. Separate estimates from measured results.
3. **Choose groups.** Start with independently runnable capabilities or modules. For Leia, [plan the walkthroughs](#migrate-leia-examples) before choosing jobs. Several focused examples can still run together when they cover the same changes or selection saves little time. Map shared code to every affected group.
4. **Wire the selection.** Follow [the label flow](#label-flow) and pass the selected files to the project’s runner. Start with a draft or a trial alongside the full run. Keep the existing checks until you’ve [verified coverage](#verification) and agreed on any change to required checks.

## Rules

### Is it worth it?

| Suite                                          | Default                                                     | When to reconsider                                                                                                    |
| ---------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Lint and fast unit tests                       | Run the whole suite on every push.                          | A slow outlier accounts for most of the time. Investigate that test first.                                            |
| Component tests                                | Run them together when the whole suite takes a few minutes. | Independent modules have distinct coverage and repeated setup or multiple operating systems make full runs expensive. |
| Expensive integration tests and Leia scenarios | Look for groups that common changes can safely skip.        | Keep a journey intact when its sequence is what the test proves.                                                      |

Keep required checks and a small set of essential smoke tests on every revision. If a suite finishes while a longer required job runs, splitting it may save runner minutes without getting anyone an answer sooner. Count the cost of maintaining the groups too.

Start with the groups the current layout gives you. A flat `test/` directory gives you one group, `ci:test`. Specs in `test/import/` and `test/export/` give you two. Even two broad groups can save time when a change affects only one. Recommend moving specs beside their owners, but don’t wait for that move to adopt selective testing.

### Migrate Leia examples

1. **Inventory the promises.** Collect the `# should` lines from setup, testing and cleanup across the suite, including examples missing from CI. Keep their source paths. Read the bodies and helpers for missing or misleading promises. A first install can hide a second install that verifies existing jobs survive.
2. **Outline the examples.** Group the promises by reader task before moving commands. Give each task a path, starting state, action and observable result. Combine duplicates. Account for every distinct failure, including checks that need a different home.
3. **Plan the workflows.** Map each path to its runners, setup, access, fixtures and cleanup. Reuse a matrix for compatible jobs. Separate materially different environments when that removes branching or expensive preparation. Check that cleanup still recognizes the workflow and its resources.
4. **Rewrite and review.** Write each walkthrough from the public command and the result a reader can verify. Review the result as documentation. Revisit failed examples and their dependencies until they pass or you can name the obstacle.
5. **Reconcile the suite.** Identify the failures only the combined run catches. If there are none, propose retiring it. Count repeated setup across runners and map shared inputs to every affected group. Match each original failure to working evidence, an agreed retirement or an open gap. Compare actual discovery with the workflow plan and run the full suite successfully before enabling selection.

### Label flow

- **Make groups predictable.** Call [`tanaabased/actions/test-discovery`](https://github.com/tanaabased/actions/tree/main/test-discovery) directly with literal repository-relative globs and a verified action ref. The immediate parent directory names the group. A single call matching both `import/test/` and `export/test/` fails because both produce `ci:test`. Use distinct parent names or separate calls with nonoverlapping globs and distinct prefixes. If a label selects tests in another workflow unintentionally, give that workflow its own prefix.
- **Separate selection from execution.** Subscribe to `pull_request` events `labeled` and `synchronize`. An authorized reviewer or agent applies the group labels, then adds `ci:discovery-done` separately. To revise a selection, remove the done label, adjust the groups and reapply it. Use the workflow’s prefix for both kinds of label.
- **Reassess every push.** With the done label present, a push reruns the previous selection. Check it against the entire current PR diff, including renames, deletions and shared dependencies. A new push can invalidate a perfectly good selection.
- **Select nothing when nothing applies.** If the complete diff and inventory rule out every group in a suite, record why for that revision and leave its marker off. Check executable examples, generated inputs, builds and packaging before treating an edit as prose-only. Required checks still run.
- **Keep a full run available.** If the impact is unclear, select every group. First compare discovery with the suite’s own file and runner inventory at the same revision. Verify that every expected job ran. If discovery is incomplete or broken, use a separate full run or block completion until coverage is restored.
- **Keep setup simple.** Share harmless preparation across a matrix, including a scoped test credential on the test step when every scenario is trusted to use it. Split jobs for different privileges and workflows for different triggers. A label never grants access to secrets.

## Examples

For a label-driven PR check, render [selective Leia tests](../templates/pr-selective-examples-tests.yml.mtpl.txt) into `.github/workflows/pr-examples-tests.yml` or [selective component tests](../templates/pr-selective-component-tests.yml.mtpl.txt) into `.github/workflows/pr-component-tests.yml`. Leia runs a matrix of paths. A component runner can consume the whole file list in one job. Preserve required check names and a way to run the full suite without labels on the same revision.

An eight-minute component suite runs on three operating systems. Two export components share a module and fixtures. Keep them in one group. A change to a shared format parser needs both import and export coverage. If setup consumes seven of those eight minutes on every runner, keep the suite together unless measurements show a worthwhile saving.

| Pattern                          | Example match                             | Group label     |
| -------------------------------- | ----------------------------------------- | --------------- |
| `modules/**/*.component.spec.js` | `modules/export/flags.component.spec.js`  | `ci:export`     |
| `modules/**/*.component.spec.js` | `modules/import/format.component.spec.js` | `ci:import`     |
| `examples/*/README.md`           | `examples/round-trip/README.md`           | `ci:round-trip` |

Keep the round trip together if exporting and reimporting the same file is the behavior under test. Include it for changes to that contract.

For the component job, check out the revision under test, then select the specs. This step expects the default `ci:` prefix.

```yaml
- id: components
  uses: tanaabased/actions/test-discovery@v1
  with:
    patterns: modules/**/*.component.spec.js
```

Pass `steps.components.outputs.files` to the runner as a JSON list. Check that runner defaults don’t add every spec back in. See the [Mocha](https://github.com/tanaabased/actions/blob/main/test-discovery/examples/mocha.yml) and [Leia](https://github.com/tanaabased/actions/blob/main/test-discovery/examples/leia.yml) examples. Both show selected runs. Compare the all-group selection with a passing full run before switching to selection.

## Verification

1. Compare the proposed groups with the full suite. Account for every existing assertion and required runner. Check a narrow change, a combined selection, shared code, docs and an unmapped path. A Markdown file can be an executable example.
2. Check the exact paths each runner receives, including exclusions and unintended matches. With Node.js 24.8+ and `@tanaab/actions` available, you can use [`buildTestCatalog` and `discoverTests`](https://github.com/tanaabased/actions/blob/main/test-discovery/API.md) against the checkout. Inspect unresolved inputs, indirect calls, job conditions and runner defaults separately.
3. In an authorized trial, compare a narrow PR with a second push that broadens it. Check that group labels alone don’t start a selected run, the done label does and the new revision gets all affected tests. Verify that a confirmed skip leaves required checks running and that unresolved coverage gets a full run. Match actual jobs and results to each revision. Local file matches alone can’t prove this.
4. Compare coverage and timing with full runs, including a known regression. If a selected check fails, is canceled or never runs, keep the gate closed. If coverage is missing or savings don’t hold up, restore full runs and revisit only the affected groups.

## Related material

- To separate independent tasks into readable examples, see [Write a Leia scenario](https://github.com/tanaabased/canon/blob/main/guides/test-leia-scenario.md).
- To adjust workflow permissions, triggers or required checks, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md).
- To suggest test groups in a PR description, see [Write a pull request](https://github.com/tanaabased/canon/blob/main/guides/work-pull-request.md).
- To preview test selection or apply labels to one PR when authorized, see [Select tests for a pull request](https://github.com/tanaabased/canon/blob/main/guides/ci-pull-request-labeling.md).
