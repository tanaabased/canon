---
standard: ci
owner: ci
tags: [ci, test, pull-requests]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Select tests for a pull request

**STANDARD:** [CI](../standards/ci.md)

## Why

A pull request (PR) changes how the API encodes dates. The app still needs to read them. Select the tests that could catch a broken round trip without running an unrelated installer on three operating systems.

## Before you start

Open the PR, its full diff, checks and workflows. Note the base and head commits. You can preview a selection with read access. Applying it requires permission to manage the PR’s test labels and trigger the affected workflows. Creating or recoloring repository labels needs separate write access.

## Steps

1. **Find the groups.** Look for [test discovery](https://github.com/tanaabased/actions/tree/main/test-discovery) in the PR workflows. Check triggers, conditions, file patterns, exclusions and which jobs use the selected files. The workflow prefix and each matched file’s parent directory give you the label. For example, `examples/api/README.md` normally maps to `ci:api`. If no workflow uses selection, leave labels alone.
2. **Follow the change.** Check the author’s suggestions against the whole diff, including renames, deletions, shared dependencies and fixtures. For each affected workflow, [choose coverage](#choose-coverage) and explain what could break. Include required checks and smoke tests regardless of the selection.
3. **Preview the effect.** Compare the proposed groups with the labels already on the PR. Check every job a label could start, including jobs in other workflows. Note missing definitions, additions, removals and the reason for skipping any suite. Stop here for a preview.
4. **Apply the selection.** Recheck the open PR, base, head and labels. Follow [the label order](#label-order) for each affected prefix. If the inputs change, stop and reassess.
5. **Verify the result.** Check the saved labels and [what actually ran](#verification). Repeat the assessment on each push, even when the old selection runs automatically.

## Rules

### Choose coverage

- **Separate scope from risk.** How far does the change reach? How costly would a failure be? A single authentication check can matter more than forty debug strings.
- **Follow the behavior.** Include every group that tests the change directly or through a clear dependency. Broaden coverage to plausible indirect failures as reach or consequences grow.
- **Skip only what you can rule out.** If the complete diff and inventory show no affected group, record why for this revision and skip that selective suite. Check executable examples, build inputs and package contents before calling an edit prose-only.
- **When uncertain, run everything.** If the impact is unclear, select every group after checking discovery against the full suite’s files and runners. If discovery is incomplete or broken, use a separate full run or report the gap and withhold approval. An empty selection alone proves nothing.

### Label order

1. Reuse existing names regardless of case. Create missing group and `discovery-done` labels in the repository as needed. Use the workflow’s group color or `ededed` by default. Correct existing group colors only when the trusted base explicitly assigns that group an unambiguous color.
2. Remove the affected `ci:discovery-done` marker before revising a finalized selection. Remove superseded test labels from the PR only when the workflow or a verified earlier selection identifies them. Leave unrelated labels and repository definitions intact.
3. Add the chosen groups, then apply the marker separately and last. Use the workflow’s actual prefix throughout. For a verified empty selection, clear the previous selection without adding a marker. Leave unchanged selections alone.

## Examples

| Change                                                      | Selection                                                             | Why                                                   |
| ----------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------- |
| Fix a release date typo in `CHANGELOG.md`                   | None                                                                  | Neither the build nor any scenario consumes the date. |
| Change an installer command in an executable Leia example   | `ci:setup`                                                            | The Markdown itself runs in CI.                       |
| Change the shared date encoder after `ci:api` was finalized | Remove `ci:discovery-done`, add `ci:app`, restore `ci:discovery-done` | Keep the API test and check the app’s round trip too. |

## Verification

Read back the labels. Match the PR, revision, workflow and actual jobs to the expected groups and platforms. Check existing runs for an unchanged selection. A marker can survive a push, and a green discovery job can select zero tests. Neither establishes coverage.

For a verified skip, report the revision and rationale alongside the checks that still apply. Don’t wait for a marker or run that shouldn’t exist. For a missing or unexpected run, investigate the trigger and coverage before relying on it. Don’t toggle the marker to retry.

## Related material

- To change how the repository discovers test groups, see [Adopt selective testing](https://github.com/tanaabased/canon/blob/main/guides/ci-selective-testing.md).
- To evaluate coverage and recommend a verdict after checks settle, see [Review a pull request](https://github.com/tanaabased/canon/blob/main/guides/test-pull-request-review.md).
