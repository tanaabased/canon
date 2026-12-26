---
standard: work
owner: work
tags: [work, issues, pull-requests]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Take a task from intake to completion

**STANDARD:** [Work](../standards/work.md)

## Why

For a project task tracked in GitHub, a linked change tells reviewers where to find the work. Acceptance evidence tells them whether it actually delivers the requested outcome.

## Steps

1. Start with the [issue](./work-task-authoring.md), discussion and linked work. Identify the outcome, constraints, responsible project and evidence needed for each acceptance criterion. Inspect the affected work and propose an approach and a way to verify it. Resolve open decisions before making changes that depend on them.
2. For a repository change, use the [commit convention](./work-commit-subject.md) and open a draft pull request against the intended branch. Use a closing keyword for the default branch. For another target, [link the issue manually](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue) and close it as completed after merge when authorized.
3. Fill the [completion pull request template](../templates/task-completion-pull-request.md). Map each criterion to a check, artifact or safe external result. Omit unused sections. Mark the change ready when it can be assessed.
4. Check [completion](../standards/work.md#completion) against the actual issue state and merge target. For work outside the repository, verify the outcome and close the issue as completed when authorized.

## Rules

- For a bug, preserve the failing baseline and the passing result with the fix on the same pull request. Record the environment, regression check and any approved exception.
- Report failures during draft work. A failing required check blocks completion assessment once the change is ready.
- Keep private evidence private. A task or pull request alone does not authorize spending, account changes or external communication.

## Examples

For a broken package export, link the failing import from the original tarball and the passing import from the candidate. A source build alone leaves the consumer outcome unverified.

## Verification

Confirm the linked pull request merged into the intended branch and the issue closed as completed. For work without a repository change, confirm the evidence and closure reason directly. Report any remaining gap.
