---
id: ci
tags: [ci, github-actions, workflows, checks]
status: needs-review
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# CI

## Scope

We use GitHub Actions to run automated checks and report whether a change meets the project’s requirements.

- **Workflows.** Choose [where checks run](#workflows) and which results need a [stable identity](#check-identity).
- **Execution.** Set [permissions and triggers](#execution) for each job and account for [platform requirements](#runner-exceptions).

These decisions govern workflows and the repository rules that depend on their results. Testing defines what each check must prove.

## Workflows

<!-- canon-section: inventory -->

| Choice                                                  | Use                                                                               | Skills                                                                                                                                                                                  | Guides                                                                                                                                                |
| ------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| GitHub Actions                                          | Run project workflows and expose the results used by repository rules.            | <ul><li>[`$tanaab-github-workflow-advisor`](../skills/github-workflow-advisor/README.md)</li></ul>                                                                                      | <ul><li>[Write a GitHub Actions workflow](../guides/ci-github-workflow.md)</li></ul>                                                                  |
| Pull request checks                                     | Run checks against the proposed change. Rehearse releases without publishing.     | <ul><li>[`$tanaab-github-workflow-advisor`](../skills/github-workflow-advisor/README.md)</li></ul>                                                                                      | <ul><li>[Design a pull request check](../guides/ci-pull-request-checks.md)</li></ul>                                                                  |
| [Tanaab Actions](https://github.com/tanaabased/actions) | Prefer a maintained action when it supports the required runner, inputs and host. | <ul><li>[`$tanaab-github-workflow-advisor`](../skills/github-workflow-advisor/README.md)</li><li>[`$tanaab-github-action-advisor`](../skills/github-action-advisor/README.md)</li></ul> | <ul><li>[Write a GitHub Actions workflow](../guides/ci-github-workflow.md)</li><li>[Build a GitHub Action](../guides/code-github-action.md)</li></ul> |
| Ubuntu and macOS                                        | Prefer both for developer tools, CLIs and plugins that support Linux and macOS.   | <ul><li>[`$tanaab-github-workflow-advisor`](../skills/github-workflow-advisor/README.md)</li></ul>                                                                                      | <ul><li>[Write a GitHub Actions workflow](../guides/ci-github-workflow.md)</li></ul>                                                                  |

## Check identity

<!-- canon-section: rules -->

- **Give each gate a stable result.** Use a separate workflow file and stable check name for each independently required result. Combine checks when they share a runner, matrix, owner and failure outcome. Coordinate renames with repository rules.
- **Report what ran.** A skipped check or empty selection cannot establish a pass. Account for filters and failed prerequisites when deciding whether a gate can pass.

## Execution

<!-- canon-section: rules -->

- **Use the normal trigger.** Prefer the usual event or a rerun. Reserve manual triggers for a specific operator task. Decide which overlapping runs can safely cancel.
- **Limit trust to the job.** Grant only the permissions and credentials the operation needs. Keep untrusted pull request code and artifacts away from privileged execution. Verify the revision before running privileged work.
- **Validate the final result.** Format and check generated changes after the last rewrite and before publishing them.

## Runner exceptions

<!-- canon-section: exceptions -->

- **Add Windows for an explicit requirement.** Use a supported, versioned runner label. A PowerShell example alone does not establish Windows support.
