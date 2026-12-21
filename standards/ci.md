---
id: ci
tags: [ci, github-actions, workflows, checks]
status: in-progress
---

<!--
canon-template: standard.md.mtpl.txt
canon-partials: []
-->

# CI

## Scope

CI governs the platform and workflows that run automated checks. It covers triggers, runners, permissions, credentials, and which checks are independent gates. Workflow authors and maintainers of repository rules must agree on check names so a required result can reach its gate. Testing owns what each test must prove.

## Check identity

Give independently required results separate workflow files and stable check names. Combine checks when they share a runner, matrix, owner and failure outcome. Coordinate renames with repository rules so required checks remain reachable. A skipped or empty selection cannot establish a pass.

## Execution

Use the normal event or an existing rerun unless a named operator task needs a manual trigger. Limit permissions, credentials, inputs and trusted revisions to the operation. Decide which overlapping runs can safely cancel. Format and validate generated changes after the last rewrite and before publishing them.

For developer tools, CLIs and plugins that support Linux and macOS, prefer Ubuntu and macOS jobs. Maintain Windows jobs only for an explicit requirement, using a supported versioned runner label. A PowerShell example alone does not establish Windows support.
