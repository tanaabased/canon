---
standard: test
owner: test
tags: [test, review, pull-requests]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Review a pull request

**STANDARD:** [Testing](../standards/testing.md)

## Why

The checks passed. Then someone pushed another commit. A pull request (PR) review tells the author whether the change in front of you delivers what you agreed on and what, if anything, still stands in the way of approval.

## Before you start

Open the PR, its linked issues and the project’s contribution instructions. You’ll need the intended base, current head commit, full diff, prior reviews and check results. State any limits on what you can inspect. A focused second opinion covers only the question asked.

## Steps

1. **Establish the promise.** Read the latest agreement in the discussion. For a PR that closes an issue, check every material criterion. For an agreed partial delivery, check that the slice works and the remaining work stays open.
2. **Follow the change.** Trace changed behavior through callers, dependencies and affected interfaces. Include renames and deletions. Check applicable conventions and local exceptions. Look for regressions and complexity that a simpler implementation could avoid.
3. **Check the tests.** Name the failure each important assertion would catch. Before calling a test redundant, compare the actual assertions at both boundaries. A dependency’s tests can’t prove the caller configured it correctly.
4. **Check the selection.** If PR labels select tests, compare the author’s suggestions with the entire diff, shared dependencies and the groups each workflow runs. Have an authorized reviewer finalize the selection before waiting for those checks. Accept a skip only when the complete diff and inventory rule out every group in that suite on this revision. Keep required checks and use the full suite when coverage is uncertain.
5. **Read it as a user.** Check [documentation and the changelog](#documentation-and-changelog) even when neither appears in the diff.
6. **Verify CI.** Match the jobs that actually ran to the current head or its verified test merge. Check that they covered the intended groups and platforms. Follow [incomplete checks](#incomplete-checks) before deciding.
7. **Give one review.** Recheck the base and head. If either changed, [revisit the change](#re-review) before choosing a [verdict](#verdicts). Put specific findings on the relevant changed lines and summarize the verdict, evidence and remaining gaps together. For each required fix, show the affected scenario, consequence and smallest sufficient correction.

## Rules

### Documentation and changelog

- **Document where people and agents meet the software.** What must someone do differently to call the API, run a command, configure the project or recover from an error? Try the existing instructions against the new behavior. Request the smallest correction in the same PR, starting with the interface itself, such as `--help`.
- **Cut the detour.** Flag stale, duplicated or unnecessary prose too. Leave implementation details in the code unless they change a reader’s decision. Put a useful advanced walkthrough in a focused reference or an executable Leia example and link it where needed.
- **Record the outcome once.** Check the root `CHANGELOG.md` for an unreleased entry covering a user-visible feature, fix, security change or migration. Extend an existing entry when appropriate. Internal refactors, CI housekeeping and typos usually need nothing. Preserve the single introductory entry for a project’s first release.

### Incomplete checks

| Evidence                                                                 | What to do                                                                                                                                                                              |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A job is queued, running or superseded                                   | Follow the current attempt or its replacement. A queue delay alone is no reason to restart.                                                                                             |
| One failing job canceled its siblings                                    | Investigate the first failure. Distinguish a defect in the change from an infrastructure problem.                                                                                       |
| A confirmed automatic cancellation is recoverable and has no replacement | Check for an existing request. Ask the author once for that attempt, naming the job, revision and run. Reassess a newly canceled attempt. Escalate persistent failures to the operator. |
| A cancellation was manual or its cause is unclear                        | Report the missing result. Don’t guess who canceled it or ask for a blind retry.                                                                                                        |

### Verdicts

| GitHub verdict    | When to use it                                                                                                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_CHANGES` | A demonstrated defect or unmet requirement warrants holding the PR. Explain how to verify the fix.                                                                            |
| `COMMENT`         | A question or evidence gap prevents approval without a demonstrated blocker. Use this for a focused opinion that uncovers no blocker.                                         |
| `APPROVE`         | A full review confirms the agreed outcome, prior blockers are resolved and current checks provide sufficient evidence. Include useful optional suggestions with the approval. |

### Re-review

Revisit the PR when the author responds, a new revision lands or check results change. Check prior requests and inline findings against the new evidence. An explanation can resolve a concern. A later comment alone doesn’t withdraw a request for changes.

Review the delta, recheck affected assumptions and reassess test selection against the full current diff. Labels left on a PR can rerun yesterday’s selection on today’s code. Carry forward evidence only where the relevant inputs still match.

Approve as soon as the criteria hold. Otherwise name the remaining blocker and what would resolve it. Raise a new blocker only if it independently warrants holding the PR. With no new evidence, wait for the identified change or escalate a stalled check instead of repeating the review.

## Examples

The same export PR can earn all three verdicts as it changes.

- **`REQUEST_CHANGES`** — The default changed from CSV to JSON, but `export --help` still promises CSV. Correct the default in help and verify it against an export without flags. The unreleased entry already covers the change.
- **`COMMENT`** — The help now matches. Windows passed on the previous commit. Run 125, attempt 1 on `e5dd7a1` was automatically canceled for lack of capacity. I found no replacement or prior request. Please rerun the Windows job on `e5dd7a1`.
- **`APPROVE`** — The Windows rerun and remaining required checks passed on the reviewed head. The default export produces JSON, explicit CSV still works and the help matches both paths.

## Verification

Before submitting, confirm the PR still targets the reviewed base and head. If you can’t inspect the current revision, withhold the verdict and tell the person who requested the review what you need to resume. Can the author tell which fixes are required, which suggestions are optional and what evidence would earn approval?

## Related material

- To revise the PR description or suggested metadata, see [Write a pull request](https://github.com/tanaabased/canon/blob/main/guides/work-pull-request.md).
- To check how the repository groups tests and handles uncertain coverage, see [Adopt selective testing](https://github.com/tanaabased/canon/blob/main/guides/ci-selective-testing.md).
- To preview which test labels cover the changed behavior, see [Select tests for a pull request](https://github.com/tanaabased/canon/blob/main/guides/ci-pull-request-labeling.md).
