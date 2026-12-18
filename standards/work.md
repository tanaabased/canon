---
id: work
tags: [work, issues, milestones, projects, pull-requests, planning, labels, commits]
status: in-progress
---

# Work

## Scope

Work governs how we take in, organize, prioritize, deliver, and close work. It covers the systems of record for projects, tasks, milestones, and changes, who can update them, and what counts as completion. Releases owns the decision to publish a completed change.

## Notes to organize

- When work requires a repository change, the task is complete once the linked pull request has merged into the default branch and the issue is closed as completed.
- When work requires no repository change, closing the issue as completed is enough.

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Issue values and definitions.** Compare Task Management Contract, the task schema and Task Author with Task Decomposer and GitHub Issue Schema Author. Which types, field meanings and labels must agree for a child to mean the same thing as a standalone issue? Keep exact definitions in the schema. Distinguish assigning existing values from changing definitions. Preserve repository-specific labels and verify a native field before removing its fallback.
- **Work relationships.** Compare the decomposition and milestone guides. Distinguish a blocker, a parent and a milestone so grouping work never creates a false dependency. Check the different wording about work sizes 13 and 21 before adopting a threshold. A size alone cannot authorize a split.
- **Authority and completion.** Compare the project mapping, Task Management Contract and the completion notes above. What evidence should task intake, project changes and PR handoffs preserve when an effect is uncertain? Check the exact target before retrying. Keep provider commands with each operation and preserve the path for work without a repository change.
