---
id: work
tags: [work, issues, milestones, projects, pull-requests, planning, labels, commits]
status: in-progress
---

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

## Completion

- When work requires a repository change, the task is complete once the linked pull request has merged into the default branch and the issue is closed as completed.
- When work requires no repository change, closing the issue as completed is enough.

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Authority and completion.** Compare the project mapping, Task Management Contract and the completion notes above. What evidence should task intake, project changes and PR handoffs preserve when an effect is uncertain? Check the exact target before retrying. Keep provider commands with each operation and preserve the path for work without a repository change.
