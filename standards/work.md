---
id: work
tags: [work, issues, pull-requests, planning]
status: complete
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Work

## Scope

This is how we work together at Tanaab, from taking on a [task](../definitions/task.md) to delivering the result.

- **Workspaces.** Manage [projects](../definitions/project.md) in [GitHub](#github) and collaborate in [Google Workspace](#google-workspace).
- **Coordination.** Choose [where to talk](#communication), [share decisions and handoffs](#coordination) and agree on [what counts as done](#completion).
- **Records.** Decide [where information belongs](#record-keeping) and how to connect it across tools.

These decisions apply to people and agents handling both project work and day-to-day company business.

## GitHub

<!-- canon-section: inventory -->

[GitHub](https://github.com/tanaabased) is where we manage project work. Track each project task as an issue in its repository, even when it requires no repository change. A GitHub Projects board is an optional view across issues.

We follow [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow). Work on a short-lived branch and [link the pull request](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue) to the issues it addresses. Once review is complete and [CI checks](./ci.md#rules) pass, merge directly into the intended branch. Use the [default branch](./projects.md#repository-defaults), usually `main`, unless the work targets another branch, as with a [maintenance fix](./releases.md#delivery).

| Concept                                                   | GitHub record | Use                                                                           | Skills                                                                                           | Guides                                                                                        |
| --------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| [Project](../definitions/project.md)                      | Repository    | Keep each project in one repository.                                          | <ul><li>[`$tanaab-project-author`](../skills/project-author/README.md)</li></ul>                 | <ul><li>[Set up a GitHub project repository](../guides/work-project-authoring.md)</li></ul>   |
| [Project task](../definitions/task.md)                    | Issue         | Track one outcome and how to verify it.                                       | <ul><li>[`$tanaab-task-author`](../skills/task-author/README.md)</li></ul>                       | <ul><li>[Split an issue into sub-issues](../guides/work-task-decomposition.md)</li></ul>      |
| [Project milestone](../definitions/project-milestone.md)  | Milestone     | Group tasks around a shared outcome or timebox.                               | <ul><li>[`$tanaab-milestone-author`](../skills/milestone-author/README.md)</li></ul>             | <ul><li>[Plan and create a GitHub milestone](../guides/work-milestone-authoring.md)</li></ul> |
| [Change](../definitions/change.md)                        | Pull request  | Review and deliver repository work for one or more tasks.                     |                                                                                                  |                                                                                               |
| [Commit](https://git-scm.com/docs/gitglossary#def_commit) | `git` commit  | After the initial commit, prefix issue-backed subjects with the issue number. | <ul><li>[`$tanaab-commit-message-advisor`](../skills/commit-message-advisor/README.md)</li></ul> | <ul><li>[Write a commit subject](../guides/work-commit-subject.md)</li></ul>                  |

## Google Workspace

<!-- canon-section: inventory -->

We use [Google Workspace](https://workspace.google.com/) for everyday collaboration and administration. Keep shared work where the people responsible can find it.

| Tool     | Use                                                                               |
| -------- | --------------------------------------------------------------------------------- |
| Calendar | Meetings, appointments and time commitments.                                      |
| Contacts | People and their contact details.                                                 |
| Docs     | Collaborative writing and planning.                                               |
| Drive    | Shared files and business documents.                                              |
| Gmail    | Email correspondence.                                                             |
| Sheets   | Tabular records, calculations and analysis.                                       |
| Tasks    | Administrative reminders and delegated follow-ups without a natural project home. |

## Communication

<!-- canon-section: inventory -->

These are our usual channels. Check who can see the conversation before sharing [private information](./security.md#protecting-information).

| Channel  | Usual visibility | Use                                                                                |
| -------- | ---------------- | ---------------------------------------------------------------------------------- |
| GitHub   | Public           | Discuss project work on the relevant issue or review a change on its pull request. |
| Codex    | Private          | Talk directly with a personal or assistant agent.                                  |
| Gmail    | Private          | Send correspondence and reports, such as updates for TANAABOT to compile.          |
| iMessage | Private          | Reach someone away from their computer when both parties have it set up.           |
| OpenClaw | Private          | Talk directly with an autonomous agent.                                            |

## Coordination

<!-- canon-section: rules -->

- **Work in the open.** Discuss project work publicly on GitHub by default. Keep sensitive discussions with the people who need to know.
- **Agree on the outcome.** Record who’s taking the task and how to tell when it’s done.
- **Keep estimates separate from commitments.** Set priorities and dates only with human direction or an established policy.
- **Keep decisions with the work.** If a conversation elsewhere changes the plan, record the decision and next step on the task without exposing private details.
- **Close the loop.** Tell the people counting on the result when it’s ready, blocked or needs a decision. For a handoff, name who’s taking over and what remains.

## Completion

<!-- canon-section: rules -->

- **Verify the task.** Keep acceptance criteria on the task and match each one to evidence. Give integration work its own issue when it needs a separate check.
- **Close the task.** For repository changes, merge the linked pull request into the intended branch first. Close project issues as completed and mark other tasks done where they’re tracked.
- **Close milestones deliberately.** A milestone groups issues around a shared objective and scope. It’s ready to close when it has at least one issue and all its issues are closed, regardless of reason. Close it only on request.

## Record keeping

<!-- canon-section: rules -->

- **Start with the native record.** Keep each fact in the tool that already manages it. Link to the original from reports, reminders and other records. Update a task’s status in one place.
- **Capture ideas before committing to them.** Keep [proposals worth revisiting](../guides/work-idea-authoring.md) in `ideas/`. When we decide to proceed, track the work in the owning project and link the proposal to the task.
- **Store what’s missing.** Prefer PostgreSQL on [Crunchy Bridge](https://www.crunchydata.com/products/crunchy-bridge) for records without a natural home or relationships specific to Tanaab. For example, a CRM can link a contact, a task and a proposal by ID while the originals stay in Google Workspace.
