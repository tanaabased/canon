---
id: work
tags: [work, issues, milestones, projects, pull-requests, planning, labels, commits]
status: in-progress
---

<!--
canon-template: standard.md.mtpl.txt
canon-partials: []
-->

# Work

## Scope

We track work in GitHub so everyone can tell what’s ready, what’s blocked and what’s done.

- How we organize projects, tasks, milestones and changes.
- Who can change a record and what evidence to keep.
- When a task counts as complete.

## Records

<!-- canon-section: inventory -->

| Record                                                   | Use                                                                                                                                     | Skills                                                                             | Guides                                                                                                                                                                 |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Project](../definitions/project.md)                     | One GitHub repository per project. Organization definitions apply across projects. Each project owns its labels and can add local ones. | <ul><li>[$tanaab-project-author](../skills/project-author/README.md)</li></ul>     | <ul><li>[Set up a GitHub project repository](../guides/work-project-authoring.md)</li></ul>                                                                            |
| [Task](../definitions/task.md)                           | Each task owns one outcome and its state, recorded in a GitHub issue. Child tasks follow the same conventions.                          | <ul><li>[$tanaab-task-author](../skills/task-author/README.md)</li></ul>           | <ul><li>[Create a GitHub issue](../guides/work-task-authoring.md)</li><li>[Split an issue into sub-issues](../guides/work-task-decomposition.md)</li></ul>             |
| [Project milestone](../definitions/project-milestone.md) | Group tasks by outcome or timebox.                                                                                                      | <ul><li>[$tanaab-milestone-author](../skills/milestone-author/README.md)</li></ul> | <ul><li>[Plan and create a GitHub milestone](../guides/work-milestone-authoring.md)</li><li>[Check issue dependencies](../guides/work-issue-dependencies.md)</li></ul> |
| [Change](../definitions/change.md)                       | Deliver repository work through a linked [pull request](../templates/task-completion-pull-request.md).                                  |                                                                                    | <ul><li>[Take a task from intake to completion](../guides/work-task-lifecycle.md)</li></ul>                                                                            |

## Task metadata

<!-- canon-section: rules -->

- Repository forms define what to ask. GitHub issue types, fields and labels determine what the project can assign. Native values take precedence over suggestions and fallback metadata.
- Estimates describe work and uncertainty. Priority and dates need human direction or established policy. Estimates never authorize changes.

## Relationships

<!-- canon-section: rules -->

- A child task owns part of the parent’s outcome. A blocker supplies a result another task needs. Neither parentage nor milestone membership implies a dependency.
- Assess a split explicitly at work size 13. Normally split at 21. Consider complexity and whether the smaller outcomes can be assigned and verified independently.

## Authority and evidence

<!-- canon-section: rules -->

- Use the explicitly selected repository and issue or verify one unambiguous project binding. A directory name alone is insufficient.
- Previews and proposed text are read-only. Creating or updating a draft on GitHub requires authorization for that write. A clear instruction can authorize a specific effect without a second confirmation.
- Distinguish assigning existing values from changing their definitions. Assignment, implementation, schema changes and publication each need authority for that effect.
- Keep credentials, private context and restricted values out of public text and reports. Use the project’s private reporting route for sensitive vulnerabilities. Preserve safe evidence.
- Verify the exact target. Report partial and uncertain outcomes separately. Reconcile uncertain writes before retrying. Never widen permissions or change definitions to compensate for a failed update.

## Completion

<!-- canon-section: rules -->

| Work                 | Required evidence                                                                         |
| -------------------- | ----------------------------------------------------------------------------------------- |
| Repository change    | The linked pull request merged into the default branch and the issue closed as completed. |
| No repository change | The issue closed as completed.                                                            |

Closing as duplicate or not planned, queuing a check or accepting a request cannot establish delivery.
