---
name: tanaab-task-author
description: Tanaab-based GitHub-backed task assessment, drafting, creation, revision, normalization, and fallback migration. Use when a user wants to turn supported evidence into one canonical Task, Bug, or Feature with provenance-aware estimates, native metadata, portable fallbacks, digest-gated writes, and exact verification.
license: MIT
metadata:
  type: integration
  owner: tanaab
  tags:
    - tanaab
    - integration
    - project-management
  openclaw:
    emoji: '📝'
    homepage: 'https://github.com/tanaabased/canon/tree/main/skills/task-author'
---

# Task Author

## Overview

Assess, draft, create, revise, or normalize one canonical GitHub-backed Task, Bug, or Feature. Inspect issue types, issue fields, and labels for the target repository. Show the source and rationale for accepted estimates, use native values where available, and render fallback metadata only where needed. Verify every managed value after a write.

Existing-issue modes preserve unmanaged labels and earlier comments. Ordinary revision and normalization keep existing fallback keys in fallback even when native fields later appear. The separately authorized migration mode writes and verifies native values before removing only their verified fallback keys. Task Author does not own schema definitions or relationship mutations.

## Required Reading

Read each applicable document in full, or the explicitly named section, before dependent work. Reuse complete reads already in context. If required material is unavailable, report the gap and pause only the dependent work.

- **Always:** [Project Management Model](./references/project-management-model.md), [Task Management Contract](./references/task-management-contract.md), [Task Management Schema](./references/task-management-schema.json), and [GitHub CLI Routing](./references/github-cli-routing.md).
- **Before assessing, drafting, creating, revising, normalizing, or migrating a task:** read [Shared Assertions](./references/task-management-fixtures.md#shared-assertions) and the [Fixture Matrix](./references/task-management-fixtures.md#fixture-matrix), then read the case sections matching the task kind, repository capabilities, lifecycle operation, and evidence gaps.
- **When maintaining this skill or reviewing cross-skill convergence:** read the complete [Task Management Fixtures](./references/task-management-fixtures.md).
- **Before proposing documentation deliverables:** [Documentation Standards — Documentation Change Gate](./references/documentation-standards.md#documentation-change-gate).
- **Before choosing validation checks:** [Verification Boundaries](./references/verification-boundaries.md).

## When to Use

- Draft a new Task, Bug, or Feature against one explicit GitHub repository.
- Use Task for any bounded unit of work that does not fit the more specific Bug or Feature shape, including repository, operational, administrative, research, content, purchasing, scheduling, or external work.
- Create one fully evidenced Task, Bug, or Feature after the exact publication plan is displayed and authorized.
- Treat an explicit create, revise, normalize, or fallback-migration imperative for one exact task as authorization for that bounded mode; keep planning, drafting, previewing, questions, and exploratory discussion read-only.
- Revise one material task against newly accepted evidence and preserve its earlier discussion.
- Normalize an existing external submission into canonical headings without inventing missing facts.
- Migrate verified fallback metadata into newly available native fields through a separate two-phase plan.
- Assess Work size, Complexity, and Impact from supported evidence before invoking the deterministic helper.
- Preview native issue type and issue-field values, fallback metadata, existing labels, relationships, assessment evidence, and comments.
- Inspect native metadata in both organization-owned and personal repositories.
- Identify missing evidence or incomplete capabilities before creation.

## When Not to Use

- Do not close, reopen, delete, assign, or change relationship state. Route milestone lifecycle and explicit task-membership changes to `$tanaab-project-milestone-author`.
- Do not create, recolor, rename, or delete label definitions; create mode may apply only observed existing canonical labels.
- Do not create or change issue types, organization issue fields, field options, milestones, dependencies, parents, or sub-issues; route shallow hierarchy and dependency publication to `$tanaab-task-decomposer`.
- Do not set assignees through the current create mode, and do not bundle milestone membership with task creation.
- Do not create a task with requested relationship mutations; keep that preview blocked until relationship support is implemented.
- Do not use this skill to assess completion; use `$tanaab-task-completion-check`.
- Do not infer a target from a directory name. If neither an explicit target nor one unambiguous verified GitHub binding exists, request `OWNER/REPO`.

## Prerequisites

- Choose the GitHub route before the first read or helper invocation, including for read-only previews. If the host exposes `agent_system_github`, call it directly with noninteractive GitHub CLI arguments for discovery, authorized writes, and read-back. Do not run a Task Author helper that invokes `gh` on this route.
- Only when the host does not expose `agent_system_github`, use the bundled helpers with `bun` and bare `gh` under [the shared GitHub CLI routing contract](./references/github-cli-routing.md). Use the host-supplied local skill directory as `<skill-path>` and run the commands from the current project. On this route, check `gh auth status`; report a failed probe because public reads may still work, and never conceal failed private-repository discovery.
- Prefer an explicit `OWNER/REPO` or `OWNER/REPO#NUMBER`; otherwise accept only an unambiguous repository binding verified through the selected route. Pass the resolved repository explicitly in subsequent GitHub calls.
- Create mode requires GitHub Issues write access. Native type, label, and issue-field values require repository push access and may otherwise be silently dropped, so a successful create response is never sufficient verification.
- Apply [the task management contract](./references/task-management-contract.md) and the applicable cases from its [fixture corpus](./references/task-management-fixtures.md), selected under Required Reading. Do not independently redefine task shapes, metadata, or labels.

When running a command copied from the skill reader, use the temporary directory as `<skill-path>`.

<!-- packaged-execution -->

## Inputs

- Required for a ready draft: title, Task/Bug/Feature kind, one exact repository target or verified binding, a supported problem or requested outcome, and checkable acceptance criteria. Use the compact body defaults in the shared contract; separate outcome, scope, exclusions, and delivery sections are conditional, not readiness requirements.
- Apply the shared [title guidance and examples](./references/task-management-contract.md#task-kinds-and-body-shapes) when creating tasks or explicitly revising titles; retain the exact title in the publication preview and approval plan.
- Apply the shared contract's [scope and proportionality rules](./references/task-management-contract.md#scope-and-proportionality) before drafting obligations. Preserve material evidence, boundaries, and task-specific verification without copying routine PR mechanics or creating speculative deliverables.
- For a Bug, preserve observed and expected behavior plus reporter reproduction or direct evidence. Keep worker-owned verification proportional and use the safest suitable environment; preserve unresolved reproduction gaps and approval boundaries.
- For a Feature, identify one useful, bounded capability and its consumer-visible acceptance conditions. Keep an oversized or umbrella request unready and recommend decomposition rather than inventing a delivery checklist.
- Optional canonical metadata: Priority, Work size, Complexity, Impact, Start date, and Target date. Priority and dates require human, policy, or existing provenance; never submit them as agent estimates.
- Every accepted metadata value requires an `assessment` entry with `source` equal to `agent`, `human`, `policy`, or `existing`. Agent estimates require a concise evidence-based `rationale`.
- A GitHub issue-form handoff is intake evidence, not deterministic draft input. Semantically normalize its responses into supported canonical sections and assessment records first; preserve missing evidence as questions.
- Classify labels using the canonical schema descriptions. Set `signals.blocked` or `relationships.externalBlocker` only for a documented external condition that prevents work; a native dependency alone does not qualify. Preserve an existing label during unrelated edits unless its removal is explicitly supported.
- Optional label signals must be explicit. `regression`, `needs reproduction`, `good first issue`, and `help wanted` still pass their canonical eligibility checks.
- For label reassessment, send supported boolean `signals` and `reproductionAvailable` values; omit unassessed values. To clear resolved conditions, use `signals.blocked: false`, `signals.needsTriage: false`, or `reproductionAvailable: true` only after reviewing the evidence. Explicit signals still pass eligibility checks; missing inputs never authorize removing an existing label.
  The command instructions below apply only to the bundled-helper route. The native route follows the same task contract and workflow without these commands.

- For agent-owned command execution, prefer `--input -` and send the JSON request through the execution session's standard input. Start the Bun command directly; do not use `printf`, `echo`, a here-document, or a shell pipeline to feed the request because that can embed publication data in a command approval rule. Request elevated execution only for the stable Task Author command prefix, never for request content. If the harness cannot provide standard input, use a repository-local ignored scratch path under the active workspace, verify the intended path with `git check-ignore` before writing, and do not add a tracked placeholder merely to retain the directory.
- Run `bun <skill-path>/scripts/draft-task.js --input <path|->` for a read-only draft.
- Run `bun <skill-path>/scripts/create-task.js --input <path|->` first without publication approval to obtain the exact plan and digest. If an explicit imperative already authorizes that exact bounded creation and the inspected plan contains no material surprise, rerun in the same turn with `publication.safetyReviewed: true`, the exact `publication.approvedTarget`, and the returned `publication.approvedDigest`; do not ask for a second approval solely because the digest is now known.
- Run `bun <skill-path>/scripts/update-task.js --input <path|->` with `mode` set to `revise` or `normalize`. Revision defaults to `revisionKind: "material"` and requires a concise `revisionSummary` when the issue changes. Use `revisionKind: "minor"` only for wording, formatting, or typo corrections that preserve task meaning; the classification is part of the exact approved plan. Incomplete normalization may preserve raw evidence and apply lifecycle labels without claiming completion.
- Run `bun <skill-path>/scripts/migrate-fallback.js --input <path|->` only after an explicit fallback-migration imperative for the exact task. Preview its separately bounded two-phase plan first, then use the same exact publication approval fields in the same turn only when the plan contains no material surprise.
- Every command accepts `--input -`; file input is the fallback. Use `--help` for the stable command contract.

## Outputs

- Draft mode returns `ready`, `partial`, or `needs_input` and always sets `mutatesGitHub: false`.
- Create mode returns `blocked`, `publication_blocked`, or `approval_required` without mutation; `approval_required` is the deterministic input gate and does not by itself require another conversational turn when an earlier explicit imperative already authorized the bounded plan. Create mode returns `created` only after exact read-back verification, `partial` when an issue exists but any write or managed value failed verification, and `failed` when no issue is known to have been created.
- Update mode returns `updated` only after the issue, fields, labels, and new comments verify. An incomplete normalization may return `needs_input`; fallback migration returns `migrated` only after native verification followed by verified capsule cleanup.
- Show the resolved target, normalized title and body, expected delivery evidence, effective metadata values, assessment provenance and rationale, native plan, fallback-only capsule, unresolved metadata, desired/applicable/missing labels, relationships, planned comments, capability evidence, and warnings.
- Show the complete creation payload, comments, publication digest, write results, created issue URL, and per-value verification checks.
- Treat `partial` as an honest discovery result, not permission to guess whether unavailable fields or labels exist.
- Use fallback metadata when inspection establishes that a field or required option is unavailable. Leave placement unresolved when a read fails, pagination is incomplete, or a visibility-limited result omits the field.

## Failure Handling

- Stop on an invalid target, failure to read the target repository, or missing `bun` or `gh` on the bundled-helper route.
- Report routing, identity, credential, and policy failures on the selected route; a failure is not tool absence and never permits switching routes. If a write outcome is uncertain, re-read through the same route. Do not repeat the write to resolve uncertainty; report any result you cannot verify.
- Keep optional issue-type, issue-field, and label discovery failures as explicit capability warnings; do not mutate schema or assume fallback eligibility to compensate.
- Preserve underspecified external evidence, add focused questions, and propose `needs triage` only when the label is known to exist.
- Report absent requested labels as unapplied and never create their definitions.
- Fail closed before mutation when native-versus-fallback placement is unresolved, publication safety is not attested, credential-shaped text is detected, the target differs, or the approved digest does not match the exact plan.
- Do not translate Plan mode, “plan,” “draft,” “preview,” “show me the diff,” questions, or exploratory discussion into publication approval. An explicit mutation imperative authorizes only its exact target and bounded mode. Stop for fresh direction if the preview reveals a different target, missing required evidence, broader scope, nonstandard public text, or another material surprise.
- After any mutation, do not delete, close, or issue an unplanned compensating write to simulate rollback. Preserve current state and report every failed write or mismatched value.
- Treat `issue_field_values` in an issue update as a replacement set. Preserve every currently observed set field, including unmanaged values, and overlay intended changes into one complete payload; stop if any current value cannot be represented safely.
- During fallback migration, stop before body cleanup whenever a native write cannot be observed. Preserve conflicting native values and their fallback keys.

## Workflow

1. Resolve and display one exact target. Stop if it remains ambiguous. Draft only the supported outcome and necessary obligations under the shared scope rules.
2. Before rendering the publication preview, discover and read the authoring agent's applicable voice skill from the available skills; do not select a voice from the assignee or impose a Canon-wide persona. An explicitly requested voice or house style wins; use plain prose when no voice skill is available. Preserve facts, uncertainty, quotations, technical identifiers, acceptance conditions, and permission boundaries; keep sensitive and machine-facing content plain. Trim repetition after styling, then freeze the text for preview and digest approval. A later wording change requires a fresh digest.
3. Inspect repository issue types, issue fields, and labels before any write. On the native route, make those reads with `agent_system_github` and construct the preview locally. On the bundled-helper route, run the applicable command from Inputs.
4. Review missing substantive evidence, task-specific verification, authorization boundaries, and metadata errors. Ask focused questions instead of filling gaps with low values or generic acceptance criteria.
5. Review assessment provenance and rationales. Keep agent estimates evidence-based and human-controlled values out of agent ownership.
6. Review native versus fallback planning. Native values win; the fallback capsule includes only proven-unavailable native concepts.
7. Assess all eight canonical labels during creation and normalization using the shared contract; during revision, reassess labels affected by new evidence or scope changes. Pass the supported decisions through the existing signals. Show proposed additions and removals with concise evidence, plus unresolved decisions; preserve unassessed labels and keep missing or unverified labels unapplied. Consider `good first issue` proactively when eligible, and require maintainer intent or repository policy for `help wanted`.
8. For Plan mode or planning, drafting, preview, question, and exploratory intent, return the complete read-only preview and stop without populating publication approval. On the native route, for any write mode, compute the digest of the frozen plan locally and bind the safety attestation and authorization to that exact target and digest. Check each outgoing payload against the authorized plan; if you cannot establish a match, do not write.
   - Immediately before each native `PATCH` to an existing issue, re-read the state the pending update depends on through `agent_system_github`. Rebuild that update’s plan from the fresh state and the same requested changes. If the update replaces `issue_field_values`, use the complete current set, including unmanaged values. Stop without writing if any required state is unavailable or incomplete. If the rebuilt plan differs from the authorized plan for that update, show the refreshed preview and digest, and stop for fresh authorization.
9. For create mode, first return the complete payload, comments, exact target, and digest without mutation. Screen every GitHub-facing string for publication safety. An earlier explicit imperative for that exact bounded creation supplies the user authorization; a material surprise requires fresh direction.
10. When authorized, create one issue with native type, existing labels, native field values, and fallback metadata, then post only the planned comments. On the bundled-helper route, rerun create mode with the exact safety attestation, target, and digest. Do not ask the user to repeat the authorization merely because the digest is now known.
11. Re-read the issue, issue-field values, labels, and comments. Return `created` only when every managed value verifies; otherwise preserve the issue URL and return `partial` with exact mismatches.
12. For revision or normalization, re-read current state first, preserve unmanaged labels and earlier comments, and show the complete semantic and storage diff. If an explicit imperative already authorized that exact bounded mode and the diff contains no material surprise, bind its target and digest and continue to PATCH and verification in the same turn; otherwise stop at the preview.
13. For an explicitly requested fallback migration, preview two phases and confirm the plan is limited to that mode. Accept only the current fallback schema, write native values, re-read them, and only then remove the verified fallback keys. Keep conflicts or unavailable supported representations in the capsule and stop for fresh direction on any material surprise.

## Bundled Resources

- [task-management-contract.md](./references/task-management-contract.md): shared semantic contract
- [task-management-fixtures.md](./references/task-management-fixtures.md): cross-skill golden cases
- [draft-task.js](./scripts/draft-task.js): JSON-in/read-only-preview-out Bun entrypoint
- [create-task.js](./scripts/create-task.js): digest-gated JSON-in/create-and-verify Bun entrypoint
- [update-task.js](./scripts/update-task.js): digest-gated revise/normalize entrypoint
- [migrate-fallback.js](./scripts/migrate-fallback.js): two-phase fallback migration entrypoint
- [task-draft-author.js](./lib/task-draft-author.js): draft orchestration over an injected GitHub client
- [task-create-author.js](./lib/task-create-author.js): publication, mutation, and verification orchestration over an injected GitHub client
- [task-state-reader.js](./lib/task-state-reader.js): shared issue, field, and comment read-back normalization
- [github-capability-client.js](./lib/github-capability-client.js): read-only `gh` discovery boundary
- [github-task-client.js](./lib/github-task-client.js): narrow `gh api` create, comment, and read-back boundary
- [task-management-fixtures.js](./test/task-management-fixtures.js): shared executable fixture inputs used across task-management skills

## Validation

- Confirm the issue and metadata match the authorized plan through the workflow's exact read-back; report partial results without repeating successful writes.

### When Maintaining This Skill

Run these checks only when changing the skill or its implementation, not during ordinary use.

- Run `bun run test` for the fast behavior checks, including shared consumers.
- Run `bun skills/skill-author/scripts/validate-skill.js --skill-dir skills/task-author --container codex-plugin --namespace tanaab`.
- Exercise a live create only against an explicitly approved disposable repository, first showing the exact digest-bound plan. Verify the live issue through the installed skill and retain any partial result for diagnosis rather than deleting evidence automatically.
