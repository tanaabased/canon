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

This is how we plan, track and finish work at Tanaab.

- **GitHub.** Find [the right record](#records) and [the details it needs](#task-metadata).
- **Planning.** Decide [when to split work, group it or record a dependency](#relationships).
- **Delivery.** Check [what’s authorized](#authority-and-evidence) and [what counts as done](#completion).

These decisions apply to people and agents working on Tanaab [projects](../definitions/project.md).

## Records

<!-- canon-section: inventory -->

GitHub is our system of record for project work. Each [task](../definitions/task.md) owns its state and acceptance criteria. Record both on the issue, even when you use a GitHub Projects board to plan across repositories.

| Concept                                                  | GitHub record | Use                                                       | Skills                                                                               | Guides                                                                                                                                                     |
| -------------------------------------------------------- | ------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project                                                  | Repository    | Keep each project in one repository.                      | <ul><li>[`$tanaab-project-author`](../skills/project-author/README.md)</li></ul>     | <ul><li>[Set up a GitHub project repository](../guides/work-project-authoring.md)</li></ul>                                                                |
| Task                                                     | Issue         | Track one outcome and how to verify it.                   | <ul><li>[`$tanaab-task-author`](../skills/task-author/README.md)</li></ul>           | <ul><li>[Create a GitHub issue](../guides/work-task-authoring.md)</li><li>[Split an issue into sub-issues](../guides/work-task-decomposition.md)</li></ul> |
| [Project milestone](../definitions/project-milestone.md) | Milestone     | Group tasks around a shared outcome or timebox.           | <ul><li>[`$tanaab-milestone-author`](../skills/milestone-author/README.md)</li></ul> | <ul><li>[Plan and create a GitHub milestone](../guides/work-milestone-authoring.md)</li></ul>                                                              |
| [Change](../definitions/change.md)                       | Pull request  | Review and deliver repository work for one or more tasks. |                                                                                      | <ul><li>[Take a task from intake to completion](../guides/work-task-lifecycle.md)</li></ul>                                                                |

## Task metadata

<!-- canon-section: rules -->

- **Use the project’s definitions.** The organization defines issue types and fields. Repository forms determine what to ask. Each repository manages its labels and can add local ones. Native GitHub values take precedence over suggestions and fallback metadata.
- **Keep estimates separate from commitments.** Work size, complexity and impact describe the work. An estimate never authorizes a change. Set priority and dates only with human direction or an established policy.

## Relationships

<!-- canon-section: rules -->

- **Split by outcome.** Give each child task its own acceptance criteria and a result someone can verify independently. Keep the steps of a single fix together. Consider both size and complexity when [deciding whether to split](../guides/work-task-decomposition.md#rules).
- **Group by purpose.** Group tasks from the same repository by the outcome or deadline they share. A prerequisite can sit outside the milestone.
- **Name the blocker.** Record a dependency only when one task needs a result from another. A shared parent, milestone or preferred order alone doesn’t make a task a blocker. [Check new links against existing ones](../guides/work-issue-dependencies.md) and reject self-links and cycles.

## Authority and evidence

<!-- canon-section: rules -->

- **Confirm the target.** Verify the intended repository and any affected issues. A directory name alone is insufficient.
- **Act within the request.** Previews and proposed wording are read-only. Check that the request covers each action, including saving a draft on GitHub, changing metadata, implementing work or publishing it. One clear request can authorize several actions.
- **Protect private information.** Keep secrets and private context out of public reports. Use the project’s private reporting channel for sensitive vulnerabilities.
- **Check before retrying.** Report partial results and verify uncertain writes against the original target before retrying. Never expand permissions or change definitions to get around a failed update.

## Completion

<!-- canon-section: rules -->

- **Show the result.** Match each acceptance criterion to a check, artifact or observable result. For a milestone, verify the shared outcome even when every issue is closed.
- **Trace the work.** Link each [pull request](../templates/task-completion-pull-request.md) to the issues it delivers. Start [issue-backed commit subjects](../guides/work-commit-subject.md) with the issue number. [`$tanaab-commit-message-advisor`](../skills/commit-message-advisor/README.md) can write or check them.

| Work                 | What counts as done                                                                       |
| -------------------- | ----------------------------------------------------------------------------------------- |
| Repository change    | The linked pull request merged into the default branch and the issue closed as completed. |
| No repository change | The outcome was verified and the issue closed as completed.                               |

Queuing a check or accepting a request doesn’t establish delivery. Neither does closing an issue as a duplicate or as **Not planned**.
