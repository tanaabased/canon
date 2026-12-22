---
id: work
tags: [work, issues, milestones, projects, pull-requests, planning, labels, commits]
status: needs-review
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Work

## Scope

We track work in GitHub so everyone can tell what’s ready, what’s blocked and what’s done.

- **Planning.** Choose the [record](#records), describe the [task](#task-metadata) and identify [relationships](#relationships) between outcomes.
- **Delivery.** Check [authority](#authority-and-evidence) before making a change and [completion evidence](#completion) before reporting it done.

These decisions govern people and agents planning, changing or closing work across Tanaab projects.

## Records

<!-- canon-section: inventory -->

Use these GitHub records for project work. A GitHub Projects board can display work across repositories. Each task’s state stays with its issue.

| Record                                                   | Use                                                                                                                                     | Skills                                                                               | Guides                                                                                                                                                                 |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Project](../definitions/project.md)                     | One GitHub repository per project. Organization definitions apply across projects. Each project owns its labels and can add local ones. | <ul><li>[`$tanaab-project-author`](../skills/project-author/README.md)</li></ul>     | <ul><li>[Set up a GitHub project repository](../guides/work-project-authoring.md)</li></ul>                                                                            |
| [Task](../definitions/task.md)                           | Each task owns one outcome and its state, recorded in a GitHub issue. Child tasks follow the same conventions.                          | <ul><li>[`$tanaab-task-author`](../skills/task-author/README.md)</li></ul>           | <ul><li>[Create a GitHub issue](../guides/work-task-authoring.md)</li><li>[Split an issue into sub-issues](../guides/work-task-decomposition.md)</li></ul>             |
| [Project milestone](../definitions/project-milestone.md) | Group tasks by outcome or timebox.                                                                                                      | <ul><li>[`$tanaab-milestone-author`](../skills/milestone-author/README.md)</li></ul> | <ul><li>[Plan and create a GitHub milestone](../guides/work-milestone-authoring.md)</li><li>[Check issue dependencies](../guides/work-issue-dependencies.md)</li></ul> |
| [Change](../definitions/change.md)                       | Deliver repository work through a linked [pull request](../templates/task-completion-pull-request.md).                                  |                                                                                      | <ul><li>[Take a task from intake to completion](../guides/work-task-lifecycle.md)</li></ul>                                                                            |

## Task metadata

<!-- canon-section: rules -->

- **Use the project’s definitions.** Repository forms determine what to ask. GitHub issue types, fields and labels determine what the project can assign. Native values take precedence over suggestions and fallback metadata.
- **Separate estimates from commitments.** Estimates describe work and uncertainty. Priority and dates need human direction or established policy. An estimate never authorizes a change.

## Relationships

<!-- canon-section: rules -->

- **Split by outcome.** A child task owns an independently assignable and verifiable part of its parent’s outcome. Assess a split explicitly at work size 13 and normally split at 21. Consider complexity as well as size.
- **Require a real dependency.** A blocker supplies a result another task needs. Parentage, milestone membership and preferred order alone do not establish dependencies. Check proposed links together with existing ones and reject self-links and cycles.

## Authority and evidence

<!-- canon-section: rules -->

- **Confirm the target.** Use the selected repository and issue or verify one unambiguous project binding. A directory name alone is insufficient.
- **Match authority to the effect.** Previews and proposed text are read-only. Writing a GitHub draft, assigning values, changing definitions, implementing work and publishing each require authority for that effect. A clear instruction can authorize it without a second confirmation.
- **Protect private information.** Keep credentials, private context and restricted values out of public text and reports. Use the project’s private reporting route for sensitive vulnerabilities. Preserve safe evidence.
- **Verify before retrying.** Check the exact target and report partial and uncertain outcomes separately. Reconcile an uncertain write before retrying. Never widen permissions or change definitions to compensate for a failed update.

## Completion

<!-- canon-section: rules -->

| Work                 | Required evidence                                                                         |
| -------------------- | ----------------------------------------------------------------------------------------- |
| Repository change    | The linked pull request merged into the default branch and the issue closed as completed. |
| No repository change | The issue closed as completed.                                                            |

Closing as duplicate or not planned, queuing a check or accepting a request cannot establish delivery.
