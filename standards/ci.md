---
id: ci
tags: [ci, github-actions, workflows, checks]
status: todo
---

# CI

## Scope

CI governs the platform and workflows that run automated checks. It covers triggers, runners, permissions, credentials, and which checks are independent gates. Testing owns what each test must prove.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Gate identity.** Compare the archived CI Workflow Design with PR checks and release validation. Which checks need independent status names, permissions and cancellation? Renaming a required check can strand a protected branch. Allow one job for inseparable checks. Leave the assertions to Testing.
- **Execution.** Compare the workflow guide, Leia examples and release jobs. How should a selected test set reach the runner, and when should a trusted manual rerun be possible? An empty selection can mask a missed check. Distinguish an intentional skip from an expected job that never ran. Recheck generated changes before publishing them.
