---
id: work
tags:
  [
    work,
    communication,
    records,
    google-workspace,
    issues,
    milestones,
    projects,
    pull-requests,
    planning,
    labels,
    commits,
  ]
status: needs-review
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Work

## Scope

This is how we organize work, communicate and keep records at Tanaab.

- **Records.** Choose [where to track the work](#records) and [how to connect related information](#record-keeping).
- **Coordination.** Decide [how to plan tasks](#planning) and [where to share decisions](#communication).
- **Delivery.** Check [what counts as done](#completion).

These decisions apply to people and agents handling both project work and day-to-day company business.

## Records

<!-- canon-section: inventory -->

### GitHub

[GitHub](https://github.com/tanaabased) is our primary home for project work. If a [project](../definitions/project.md) owns a [task](../definitions/task.md), track it in that repository’s issues, even when the outcome requires no code change. A GitHub Projects board is an optional view across issues.

| Concept                                                  | GitHub record | Use                                                       | Skills                                                                                           | Guides                                                                                                                                                     |
| -------------------------------------------------------- | ------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project                                                  | Repository    | Keep each project in one repository.                      | <ul><li>[`$tanaab-project-author`](../skills/project-author/README.md)</li></ul>                 | <ul><li>[Set up a GitHub project repository](../guides/work-project-authoring.md)</li></ul>                                                                |
| Project task                                             | Issue         | Track one outcome and how to verify it.                   | <ul><li>[`$tanaab-task-author`](../skills/task-author/README.md)</li></ul>                       | <ul><li>[Create a GitHub issue](../guides/work-task-authoring.md)</li><li>[Split an issue into sub-issues](../guides/work-task-decomposition.md)</li></ul> |
| [Project milestone](../definitions/project-milestone.md) | Milestone     | Group tasks around a shared outcome or timebox.           | <ul><li>[`$tanaab-milestone-author`](../skills/milestone-author/README.md)</li></ul>             | <ul><li>[Plan and create a GitHub milestone](../guides/work-milestone-authoring.md)</li></ul>                                                              |
| [Change](../definitions/change.md)                       | Pull request  | Review and deliver repository work for one or more tasks. |                                                                                                  | <ul><li>[Take a task from intake to completion](../guides/work-task-lifecycle.md)</li></ul>                                                                |
| Commit                                                   | `git` commit  | Start issue-backed subjects with the issue number.        | <ul><li>[`$tanaab-commit-message-advisor`](../skills/commit-message-advisor/README.md)</li></ul> | <ul><li>[Write an issue-backed commit subject](../guides/work-commit-subject.md)</li></ul>                                                                 |

### Google Workspace

Prefer these [Google Workspace](https://workspace.google.com/) tools for everyday collaboration and administration. Choose the account, list, calendar or folder where the people responsible can find the work.

| Tool         | Use                                                                               |
| ------------ | --------------------------------------------------------------------------------- |
| Calendar     | Meetings, appointments and time commitments.                                      |
| Contacts     | People and their contact details.                                                 |
| Docs         | Collaborative writing and planning.                                               |
| Drive        | Shared files and business documents.                                              |
| Gmail        | Email correspondence.                                                             |
| Sheets       | Tabular records, calculations and analysis.                                       |
| Google Tasks | Administrative reminders and delegated follow-ups without a natural project home. |

## Record keeping

<!-- canon-section: rules -->

- **Start with the native record.** Keep each fact in the tool that already manages it. Link to the original from reports, reminders and other records. Update a task’s status in one place.
- **Store what’s missing.** Prefer PostgreSQL on [Crunchy Bridge](https://www.crunchydata.com/products/crunchy-bridge) for records without a natural home or relationships specific to Tanaab. For example, a CRM can link a contact, a task and a proposal by ID while the originals stay in Google Workspace.

## Planning

<!-- canon-section: rules -->

- **Define the outcome.** Describe how to tell when the task is done. Record who’s responsible when someone takes it on. Keep estimates separate from commitments. Set priorities and dates only with human direction or an established policy.
- **Split by outcome.** Give each child task its own acceptance criteria and a result someone can verify independently. Keep the steps of a single fix together. Consider both size and complexity when [deciding whether to split](../guides/work-task-decomposition.md#rules).
- **Group by purpose.** Use a project milestone for tasks that share an outcome or deadline in one repository. A prerequisite can sit outside the milestone.
- **Name the blocker.** Record a dependency only when one task needs a result from another. A shared parent, milestone or preferred order alone doesn’t make a task a blocker. [Check new links](../guides/work-issue-dependencies.md) and reject self-links and cycles.

For [GitHub issues](../references/work-project-management-model.md#task-metadata), the organization defines issue types and fields. Each repository manages its forms and labels. Native values take precedence over suggestions and fallback metadata.

## Communication

<!-- canon-section: rules -->

- **Keep decisions with the work.** Discuss a task where people track it. If a conversation elsewhere changes the plan, record the decision and next step on the task. Keep [private information](./security.md#protecting-information) with its intended audience.
- **Close the loop.** Tell the people counting on the result when it’s ready, blocked or needs a decision. For a handoff, name who’s taking over and what remains.

## Completion

<!-- canon-section: rules -->

**Verify the outcome.** Match each acceptance criterion to a check, artifact or observable result. For a milestone, verify the shared outcome even when every issue is closed. Report partial results as partial.

| Work                                     | What counts as done                                                                       |
| ---------------------------------------- | ----------------------------------------------------------------------------------------- |
| Project task with a repository change    | The linked pull request merged into the default branch and the issue closed as completed. |
| Project task without a repository change | The outcome was verified and the issue closed as completed.                               |
| Administrative task outside a project    | The outcome was verified and the task marked complete where it’s tracked.                 |

Link each [pull request](../templates/task-completion-pull-request.md) to the issues it delivers.

Queuing a check or accepting a request doesn’t establish delivery. Neither does closing an issue as a duplicate or as **Not planned**.
