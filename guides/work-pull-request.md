---
standard: work
owner: work
tags: [work, pull-requests]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a pull request

**STANDARD:** [Work](../standards/work.md)

## Why

The issue tells reviewers what you agreed to do. The pull request (PR) shows what changed, why it works and where a second pair of eyes would help.

## Before you start

Read the project’s contribution instructions and applicable PR template. Check the linked issues and discussion for the latest agreed outcome. Compare the entire branch with its intended base and gather results for the current change.

## Steps

1. **Name the change.** Start with the primary issue number when known and a lowercase verb, as in `#42: prevent duplicate assignments`. Describe what this PR delivers, even if the issue covers more.
2. **Reference each issue.** Use `Refs #43` for any issue this merge should leave open, including partial work and related issues. Use [`Closes #42`](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue) only when merging into the default branch should finish that issue. For work that finishes an issue on a maintenance branch, use `Refs`, link the issue manually and confirm completion after merge.
3. **Summarize the result.** Explain the change and why it matters. Follow the project’s template or use [the example](#examples). Mention a tradeoff or direct reviewers to a tricky part only when it helps. For future PRs, consider the [optional starter](#inventory).
4. **Show the evidence.** Match each agreed outcome to an observed result or an explicit gap. Check whether the project uses [test labels](#test-labels).
5. **Check the draft** against [Verification](#verification). To [open the PR on GitHub](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request), push your branch, select the base and compare branches, then enter the title and description. Choose a draft if work remains. Routine CI can still be pending when you request review.

## Inventory

Reuse the project’s [PR templates](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository) in `.github/`, `docs/` or the repository root, including any inherited default. If none apply, you can copy this starter unchanged. Resolve the destination from the repository root.

| Destination                        | Template                                                      | When needed                                             | Ownership |
| ---------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------- | --------- |
| `.github/PULL_REQUEST_TEMPLATE.md` | [PR template](../templates/PULL_REQUEST_TEMPLATE.md.mtpl.txt) | Optional prompts for contributors opening a PR by hand. | `starter` |

## Rules

- **Keep the criteria on the issue.** One check can demonstrate several criteria. Use the agreed outcome even when it differs from the original report.
- **Be specific about results.** Distinguish local results from CI. Say what failed, what’s pending and what you couldn’t check. Preserve useful context when revising a description.

| Change  | Useful evidence                                                                 |
| ------- | ------------------------------------------------------------------------------- |
| Bug     | A reproducer that failed before the fix and passed afterward, when safe to run. |
| Feature | An example showing the agreed behavior, including what a user sees.             |
| Task    | Where to find the deliverable and how you checked it works.                     |

### Test labels

If labels select tests, read the workflow and its group definitions. Suggest the smallest set of groups and exact labels that cover the full diff and affected dependencies. If no group applies, explain why for this revision. Keep required checks. Recommend the full suite if coverage is uncertain. Reassess after a push.

Give reviewers a short rationale, separate from results. For example, if `ci:api` selects the retry tests, suggest it for a change to retry handling. Flag any separate label that starts the run.

## Examples

For `#42: prevent duplicate assignments`, the same retry that exposed the bug can demonstrate the fix.

```markdown
Closes #42
Refs #43

## Summary

Reuse the existing assignment when GitHub delivers the same event twice.
This keeps the second delivery from starting another agent.
The retry limit tracked in #43 stays unchanged.

## Verification

Replayed one event twice in the local regression test. It started two agents
before the fix and one afterward. CI is pending.
```

## Verification

Preview the Markdown. Leave the starter’s source comment in the template and remove unused prompts and empty sections from the PR. Check the title, issue numbers and base against the actual change. Check commit messages, existing issue links and publication settings for anything that could close an issue you meant to leave open.

Trace each claim to the diff or a result that still applies. Correct stale claims and identify missing evidence before sharing.

If you added the optional starter, compare it with the source. Once it’s on the default branch, open the PR form and check the prompts without submitting it.

## Related material

- To preview test labels or apply them separately when authorized, see [Select tests for a pull request](https://github.com/tanaabased/canon/blob/main/guides/ci-pull-request-labeling.md).
- To review the change and recommend a verdict, see [Review a pull request](https://github.com/tanaabased/canon/blob/main/guides/test-pull-request-review.md).
