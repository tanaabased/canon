---
name: tanaab-task-completion-check
description: Tanaab-based read-only task completion assessment. Use when a user wants to determine whether a GitHub issue is complete or ready to close from its acceptance criteria, linked pull requests, reviews, checks, and failure evidence.
license: MIT
metadata:
  type: workflow
  owner: tanaab
  tags:
    - tanaab
    - workflow
    - project-management
  openclaw:
    emoji: '🚦'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/task-completion-check
    requires:
      bins:
        - bun
        - gh
---

# Task Completion Check

## Overview

Assess a GitHub-backed task using its issue state, closure reason, and any linked delivery pull requests. The workflow is read-only: the GitHub issue remains the authority for task state, and the skill never closes it or mutates its pull requests.

## Required Reading

Read each applicable document in full, or the explicitly named section, before dependent work. Reuse complete reads already in context. If required material is unavailable, report the gap and pause only the dependent work.

- **Always:** [task closure](./standards.old/task-management-contract.md#closure), [Project Management Model](./references/work-project-management-model.md), [GitHub CLI Routing](./guides.old/agents-github-cli-routing.md), and [Verification Boundaries](./standards.old/verification-boundaries.md).

## When to Use

- Check whether an explicit GitHub issue is ready to close.
- Review acceptance criteria, linked pull requests, reviews, merge state, and checks as one task-completion decision.
- Inspect failing GitHub-hosted CI checks and extract useful Actions failure snippets when they block a task.
- Check an issue closed directly for work that needed no repository change.

## When Not to Use

- Do not create, edit, label, assign, or close tasks.
- Do not merge pull requests, approve reviews, rerun checks, or apply a proposed fix.
- Do not report an open issue as complete.
- Do not author workflow YAML or diagnose external CI providers through this skill.

## Preconditions

- Require one explicit task identity as a GitHub issue URL or `OWNER/REPO#NUMBER`; never infer the task from a checkout or current pull request.
- Read the task first, then inspect the linked pull requests, checks, and Actions logs that the assessment needs.
- Apply [the shared GitHub CLI routing contract](./guides.old/agents-github-cli-routing.md): invoke bare `gh` through the inherited `PATH`, environment, and current working directory without an absolute executable or subprocess override.
- Resolve [the bundled command](./scripts/check-task-completion.js) relative to this `SKILL.md`, then run `bun <resolved-path> OWNER/REPO#NUMBER --json`.
- Add repeatable `--pr <value>` arguments only to supply missing or disambiguating pull request evidence. Automatic discovery remains the default.

<!-- packaged-execution -->

## Workflow

1. Normalize the explicit task target and inspect the GitHub issue state, closure reason, body, comments, and milestone without writing.
2. Extract Markdown acceptance-criteria checkboxes from the issue body. Use them to assess work still in progress.
3. Discover closing and manually linked pull requests through GitHub's issue relationship, then merge any explicit `--pr` evidence without duplicates.
4. Inspect each pull request's target branch, state, draft state, mergeability, review decision, and checks. For open tasks with failing GitHub Actions checks, include the run identity and a bounded failure snippet when logs are available.
5. For a closed issue, use its closure reason. Report `not_completed` for not planned or duplicate, and `uncertain` if the reason is unavailable. For an issue closed as completed, verify that a linked delivery merged into the default branch. If there are no delivery PRs, the closure itself records completion.
6. For an open issue, report `ready` when linked delivery has landed and no active delivery path remains. Otherwise assess readiness from criteria, review, and check evidence. An open issue with checked criteria and no PR stays `pending` until delivery or direct closure.
7. Report the normalized evidence and stop. Flag evidence-backed label corrections for Task Author without applying them. A `blocked` completion result, including failing checks or incomplete criteria, does not establish the hard external blocker required by the issue label. A separate user-authorized workflow owns any fix, merge, or task closure.

## Checkpoints

- Stop when the task identity is missing or malformed rather than guessing from local Git state.
- Treat missing authentication or task access as a failed prerequisite.
- Preserve `uncertain` when linked evidence cannot be queried, the closure reason is unknown, or required evidence is missing or contradictory.
- Surface failing checks on draft pull requests as evidence, but keep the pull-request path `pending` until it is marked ready for review. Do not extend that allowance to a ready pull request.
- Treat external check providers as evidence links only; do not claim to have inspected unavailable logs.

## Completion Criteria

- The report names the exact task and one normalized status with a concrete reason.
- Every structured acceptance criterion is shown as complete or incomplete.
- An issue is complete only when closed as completed and any required repository delivery has landed.
- Every discovered or explicitly supplied pull request is accounted for as landed, pending, blocked, discarded, or uncertain.
- For open tasks, report bounded failure evidence for failing GitHub Actions checks when available.
- No GitHub state was mutated.

## Bundled Resources

- [./scripts/check-task-completion.js](./scripts/check-task-completion.js): thin Bun command for deterministic read-only assessment
- [./lib/github-task-client.js](./lib/github-task-client.js): injected `gh` command boundary for task, pull request, check, and log reads
- [./lib/task-completion-inspector.js](./lib/task-completion-inspector.js): task evidence orchestration and failure-log enrichment
- [./references/task-completion-check-license.txt](./references/task-completion-check-license.txt): Apache-2.0 provenance retained for the adapted GitHub checks inspection logic
- [./references/work-project-management-model.md](./references/work-project-management-model.md): GitHub-backed project terminology

## Validation

- Confirm the task target is explicit and every GitHub operation is read-only.
- Confirm a merged delivery can make an open issue ready to close even if its acceptance checkboxes are stale.
- Verify both direct closure and PR-backed completion, including closure for another reason and delivery into the wrong branch.

### When Maintaining This Skill

Run these checks only when changing the skill or its implementation, not during ordinary use.

- Confirm draft, review-required, pending-check, failed-check, conflict, non-default-target, merged, and closed-unmerged pull request paths classify correctly.
- Confirm fake-client tests cover task and pull request API failures without live GitHub calls.
- Build and smoke the bundled command, then run the skill validator and focused flat test suite.
