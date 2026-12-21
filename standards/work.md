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

Work governs how we take in, organize, prioritize, deliver, and close work. It covers the systems of record for projects, tasks, milestones, and changes, who can update them, and what counts as completion. Releases owns the decision to publish a completed change.

## Projects

One GitHub repository represents a project. Organization issue definitions apply across projects. Each repository owns its label definitions and can keep additional labels. An issue uses the definitions available in its repository.

## Issues

An issue owns one outcome. Repository forms define what to ask. Native issue types, fields and labels define what can be assigned. Assigning an existing value and changing its definition are separate decisions. A child issue follows the same conventions as a standalone issue.

Estimates describe the work and its uncertainty. Priority and dates require human direction or established policy. Native values take precedence over suggestions and fallback metadata. Restricted values stay out of public text.

## Relationships

A sub-issue owns part of its parent’s outcome. A milestone groups issues around a broader outcome or timebox. A blocker identifies a result another issue needs before work can proceed. Neither grouping implies a dependency.

Work size 13 warrants an explicit assessment of whether to split. Size 21 normally calls for a split. Complexity informs the decision. The deciding factor is whether smaller results can be assigned and verified independently. Estimates never authorize changes.

## Authority and evidence

Use the explicitly selected repository and issue, or verify one unambiguous project binding. A directory name alone cannot identify a GitHub target.

Previews and proposed text are read-only. Creating or updating a draft on GitHub requires authorization for that write. A clear instruction can authorize the specified change without a second confirmation. Assignment, implementation, schema changes and publication each need authority for that effect.

Keep credentials, private context and restricted values out of public text and reports. Use the project's private reporting route for sensitive vulnerabilities. Preserve useful evidence in a safe form.

Verify the result at the exact target. Report partial and uncertain outcomes separately. Reconcile an uncertain write before retrying. Never widen permissions or change definitions to compensate for a failed update.

## Completion

- When work requires a repository change, the task is complete once the linked pull request has merged into the default branch and the issue is closed as completed.
- When work requires no repository change, closing the issue as completed is enough.

Closing an issue as a duplicate or as not planned does not establish delivery. A queued check or an accepted request alone cannot prove completion.

## Consumers

| Decision       | Where to check                                           | What can go wrong                                                                 |
| -------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Issue metadata | Project Author, Task Author and the issue form templates | A form requires a value the project cannot assign.                                |
| Relationships  | Task decomposition and milestone planning                | Grouping tasks creates a false blocker.                                           |
| Completion     | Task lifecycle guidance and delivery reports             | A report calls a task complete while the required change is still awaiting merge. |

## Definitions

- [Project](../definitions/project.md)
- [Task](../definitions/task.md)
- [Project milestone](../definitions/project-milestone.md)
- [Change](../definitions/change.md)
