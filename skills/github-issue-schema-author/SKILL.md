---
name: tanaab-github-issue-schema-author
description: Tanaab-based GitHub issue schema inspection and bounded synchronization. Use to compare repository schema with canonical task policy, add missing managed fields to an organization or personal account, align organization fields, or synchronize canonical labels without deletions.
license: MIT
metadata:
  type: integration
  owner: tanaab
  tags:
    - tanaab
    - integration
    - project-management
  openclaw:
    emoji: '🧩'
    homepage: 'https://github.com/tanaabased/canon/tree/main/skills/github-issue-schema-author'
---

# GitHub Issue Schema Author

## Overview

Inspect one explicit GitHub repository's issue types, organization fields, type pinning, field visibility, option colors, and repository labels against the shared Tanaab task-management schema. Bounded modes add only missing managed fields, replace only retained option colors, set only managed-field visibility, create or update only canonical repository-label definitions, or prepare the exact managed-field associations that must be saved through GitHub's organization settings UI.

Every mutation requires exact digest-bound authorization and post-write verification. Visibility and labels are separately authorized from other schema effects. Label sync preserves associations and every noncanonical label; field modes preserve unmanaged fields, including Effort. GitHub's public APIs expose pin state but no pin-assignment mutation, so never call the private web endpoint directly. This version exposes no deletion path.

Label batch mode discovers an explicit organization's accessible repositories and combines them with explicit repository targets. It owns label distribution only; organization defaults and issue-field changes remain separate effects.

## Required Reading

Read each applicable document in full, or the explicitly named section, before dependent work. Reuse complete reads already in context. If required material is unavailable, report the gap and pause only the dependent work.

- **Always:** [Project Management Model](./references/work-project-management-model.md), [Task Management Contract](./standards.old/task-management-contract.md), [Task Management Schema](./references/work-task-management-schema.json), and [GitHub CLI Routing](./guides.old/agents-github-cli-routing.md).
- **Before choosing validation checks:** [Verification Boundaries](./standards.old/verification-boundaries.md).
- **Before reviewing or optimizing this surface:** [Optimization Operations](./references/optimization-operations.md).

## When to Use

- Use when a user wants to inspect or compare GitHub issue schema for an explicit `OWNER/REPO`.
- Use before planning issue-field, issue-type, pinning, visibility, or canonical-label alignment.
- Use to determine whether a repository is aligned, missing definitions, drifted, needs a separately authorized migration, or cannot be fully inspected.
- Use additive mode to plan creation of missing canonical fields for an organization or the authenticated personal account and apply an explicitly approved plan.
- Use color mode when an organization owner explicitly authorizes the exact canonical color diff for the three managed single-select fields.
- Use pinning mode when an organization owner explicitly authorizes the exact managed field-to-type associations for Task, Bug, and Feature.
- Use visibility mode when an organization owner explicitly authorizes only the managed fields whose visibility differs from the canonical organization-members-only policy.
- Use label mode when a repository maintainer explicitly authorizes creation or definition-only updates for the canonical repository labels.
- Use label batch mode for a read-only drift check, a reviewable distribution plan, or authorized label synchronization across an organization and explicit repositories.

## When Not to Use

- Do not use for authoring or normalizing an individual task; use Task Author.
- Do not use for task-completion assessment; use Task Completion Check.
- Do not rename, migrate, or delete GitHub state.
- Do not update field or option names, descriptions, types, option order, or option membership; the only update path changes colors while retaining option IDs.
- Do not change pinning for Effort or any other unmanaged field, pin managed fields to issues without a type, or change pinned-field ordering.
- Do not call GitHub's private organization-settings endpoint from a script, CLI, or copied browser request.
- Do not create issue types, Priority, Start date, Target date, or any field outside Work size, Complexity, and Impact. Label mode may create only canonical repository labels.
- Do not infer a repository from the working directory. Require an explicit target.

## Prerequisites

- Resolve bundled `scripts/` paths relative to this `SKILL.md` and use the absolute skill directory as `<skill-path>`. Preserve the caller's working directory and environment when invoking commands.

- Require Bun and the GitHub CLI (`gh`).
- Apply [the shared GitHub CLI routing contract](./guides.old/agents-github-cli-routing.md): invoke bare `gh` through the inherited `PATH`, environment, and current working directory without an absolute executable or subprocess override.
- Read the requested repository or account schema through the GitHub CLI.
- Treat private repositories and organization schema as permission-sensitive. Preserve partial read results and mark inaccessible surfaces unresolved.
- Organization field-definition changes, including additions, visibility, and pinning, require an organization owner or equivalent organization Issue Fields write permission. Applying a pinning plan also requires a signed-in browser session with that access.
- Personal field additions require authentication as the repository owner. Planning requires personal Issue Fields read permission (`read:user` for OAuth or classic tokens). Applying requires personal Issue Fields write permission (`user` for OAuth or classic tokens). See [GitHub's personal issue field API](https://docs.github.com/en/rest/users/issue-fields).
- Setting a field value on an individual issue is separate from schema management and requires triage access or greater to that repository. Canonical field visibility exposes values to organization members and repository collaborators with read access or greater; it does not grant value-editing or schema-editing permission.

## Inputs

- Required: one explicit `OWNER/REPO` or GitHub repository URL; label batch mode instead accepts `--organization ORG`, repeatable `--repository OWNER/REPO`, or both.
- Optional: `--json` for the complete machine-readable report.
- Additive planning: `bun <skill-path>/scripts/add-fields.js plan OWNER/REPO --json`.
- For additive apply, rerun with `apply` and the previewed `--approved-digest`. Name the owner with `--approved-organization ORG` or `--approved-account LOGIN`, as shown in the plan.
- Color planning: `bun <skill-path>/scripts/recolor-fields.js plan OWNER/REPO --json`.
- Color apply: rerun with `apply`, the exact `--approved-organization`, and the previewed `--approved-digest`.
- Visibility planning and apply: use `scripts/set-field-visibility.js`, with a separate exact organization and digest approval.
- Label planning and apply: use `scripts/sync-labels.js`, with the exact `--approved-repository` and previewed digest.
- Label batch status, planning, and apply: use `scripts/sync-labels-batch.js inspect|plan|apply` with the same explicit selectors. Apply requires the previewed `--approved-digest` for the complete batch.
- Pinning planning: `bun <skill-path>/scripts/pin-fields.js plan OWNER/REPO --json`.
- Pinning authorization: rerun with `authorize`, the exact `--approved-organization`, and the previewed `--approved-digest`; then execute only that manifest through GitHub's signed-in organization settings UI.
- Canonical policy: [`./references/work-task-management-schema.json`](./references/work-task-management-schema.json).
- Human contract: [`./standards.old/task-management-contract.md`](./standards.old/task-management-contract.md).

## Outputs

- Return one report with `aligned`, `missing`, `drifted`, `migration_required`, or `unresolved` findings.
- Report organization issue types and fields separately from repository-effective types and visible fields. Report per-type pinning separately when GitHub withholds it.
- Report managed fields, options, visibility, Task/Bug/Feature pinning, canonical labels, unmanaged labels, automation-owned labels, and association counts.
- Classify GitHub's default `Effort` field as `preserved_unmanaged`. `Work size` is a distinct managed field; never rename, map, delete, or infer it from Effort.
- Report organization-default labels as `manual`: GitHub exposes the setting to humans but has no public API that lists its current definitions.
- Inspect mode produces no GitHub changes and no mutation plan.
- Additive planning returns `approval_required` with three or fewer exact POST operations, an owner-bound digest, and empty update and deletion lists.
- Additive apply returns `added` only after every created definition verifies; `partial` preserves successful additions after a later failure; `failed` means no field is known to have been created; and `aligned` is an idempotent no-op.
- Color planning returns `approval_required` with zero to three exact PATCH operations, empty create and deletion lists, all retained option identities, and each current-to-canonical color change.
- Color apply returns `updated` only after every field and option property verifies; `partial` preserves an earlier successful recolor after a later failure; `failed` means no field is known to have changed; and `aligned` is an idempotent no-op.
- Pinning planning returns `approval_required` with exact browser URLs, current and desired type sets, projected per-type field counts, empty create and deletion lists, and a digest bound to the complete manifest.
- Pinning authorization returns `ready_for_browser` without writing. After browser execution, a fresh plan must return `aligned`; otherwise stop and report the remaining partial drift.
- Visibility apply returns `updated` only when each complete field snapshot verifies with no change outside `visibility`.
- Label apply returns `updated` only when every canonical definition and retained association count verifies; noncanonical labels remain untouched.
- Label batch reports the discovered targets, archived or disabled exclusions, per-repository drift or exact operations, and create/update totals. Its digest binds the selection, inventory, exclusions, and repository plans. Apply reports completed results and remaining repositories; an uncertain outcome retains `mutatesGitHub: null` unless an earlier write is confirmed.

## Failure Handling

- Stop if the repository itself cannot be resolved or inspected.
- Preserve usable repository data when GitHub returns a partial GraphQL response.
- Mark a hidden field, type, or label surface `unresolved`; do not convert lack of access into a missing-schema claim.
- For personal repositories, inspect repository types, fields, and labels. Mark organization-only findings `not_applicable`.
- Never compensate for a read failure by attempting a write or a broader authorization flow.
- In additive-field mode, an unreadable or incomplete owner inventory blocks the plan. Apply requires the exact owner and digest from a fresh preview. For personal accounts, the active GitHub login must own the selected repository.
- Stop on the first failed create. Never delete a successfully created field to simulate rollback; re-read and report partial success instead.
- Stop color synchronization if any field is missing or has a different type, option membership, order, ID, or priority. Never use color synchronization to add, remove, recreate, or reorder an option.
- Stop on the first failed color update. Never roll back a successful update by issuing an unplanned second replacement; re-read and report partial success instead.
- Stop pinning if a managed field or Task/Bug/Feature is missing, a field migration is required, pin state is unresolved, a numeric settings-page field ID cannot be resolved, or the projected result exceeds GitHub's ten-field limit for a type.
- Stop on the first failed browser save. Do not retry through a private endpoint or change any field property outside the authorized pin selection; re-read and report partial success instead.
- Stop visibility sync if any managed field is missing or lacks a numeric REST ID. PATCH only `visibility`, stop on the first failure, and verify the entire field snapshot.
- Stop label sync when labels cannot be fully inspected. Never rename or delete a label, and verify association counts after definition updates.
- For label batches, inspect every target before any write. Block the entire batch on an incomplete inventory or unresolved label read. Reject a stale digest, recheck each changing repository before writing, and stop on the first failed or uncertain result. Preserve successful writes, report the remainder, and obtain a fresh plan before continuing; never automatically retry or roll back.

When running a command copied from the skill reader, use the temporary directory as `<skill-path>`.

<!-- packaged-execution -->

## Workflow

- Add only proven-missing canonical fields, synchronize retained colors or managed visibility, synchronize canonical label definitions, or apply an exact browser-backed pin manifest after authorization. Keep deletion, renaming, option membership or order changes, issue types, unmanaged pinning, and pinned-field ordering unavailable.

1. Resolve and validate the explicit target.
2. Read the canonical schema policy and no unrelated project canon.
3. Use the requested schema read to check access.
4. For read-only inspection, run:

   ```bash
   bun <skill-path>/scripts/inspect-schema.js inspect OWNER/REPO --json
   ```

5. Compare organization definitions, repository-effective definitions, fields, pinning, visibility, and all repository labels.
6. Present exact findings and preserve all unmanaged state. Explain that organization-default labels require manual inspection.
7. For additive fields, run the bundled plan command and review the owner, digest, and exact field definitions and options. Personal fields apply across the owner's repositories. Their restricted visibility gives access to the owner and repository collaborators.
8. After authorization for that exact owner and digest, run additive apply. It creates fields sequentially and stops on the first failure.
9. Check the verification result. Personal apply checks the canonical definitions and ordered options through both the account and the selected repository. A fresh plan shows whether any additions remain.
10. For canonical colors, run the bundled color plan and confirm it retains every option ID, name, description, and priority while changing only the displayed colors.
11. After authorization for that exact organization and digest, run color apply. Re-read through the organization REST field surface and verify every preserved field and option property plus each requested color.
12. For canonical pinning, run the bundled pin plan and confirm its only updates replace managed field associations with Task, Bug, and Feature, leave issues without a type unselected, preserve unmanaged pins, and project no more than ten fields per type.
13. After authorization for that exact organization and digest, rerun with `authorize`. For each operation, open its exact GitHub Settings URL in a signed-in browser, select only the planned types, save the field without changing any other control, and stop on the first failed save.
14. Rerun the pin plan. Report success only when it returns `aligned`; otherwise report the remaining partial drift and do not retry through GitHub's private web endpoint.
15. Plan visibility and labels separately. For each, show the exact bounded operations and digest, obtain its own authorization, stop on the first failed write, and re-read the complete affected surface.

### Label Distribution

Use the batch entrypoint for an organization plus any personal or separately selected repositories:

```bash
bun <skill-path>/scripts/sync-labels-batch.js inspect --organization tanaabased --repository pirog/me --json
bun <skill-path>/scripts/sync-labels-batch.js plan --organization tanaabased --repository pirog/me --json
```

`inspect` reports drift without a mutation plan. `plan` includes every exact create or definition update and preserved label. Discovery follows all accessible organization-repository pages, deduplicates targets, and reports archived or disabled repositories as excluded. It cannot discover repositories hidden from the authenticated account; state that boundary when reporting coverage.

Present the inventory, exclusions, changes, and digest for review. Preserve stock, automation-owned, and repository-specific labels outside the canonical set. Existing stock labels whose names are canonical, such as `documentation`, retain their identity and assignments while their definitions are aligned.

After authorization for that reviewed batch, use the same selectors and digest:

```bash
bun <skill-path>/scripts/sync-labels-batch.js apply --organization tanaabased --repository pirog/me --approved-digest SHA256 --json
```

Apply re-discovers and re-plans the entire selection before checking authorization, then uses the existing per-repository synchronizer and verification. It does not change organization defaults, fields, issue types, or issue assignments. Future canonical label changes use the same inspect → plan → apply workflow.

## Review Criteria

Use the shared operation lenses—**keep**, **reconcile**, **deduplicate**, **consolidate/merge**, **split**, **extract**, **move**, **tighten**, and **remove**—only where they fit this integration surface; do not manufacture changes to satisfy the list.

- **Inspect:** Resolve the explicit repository and read organization and repository-effective issue types, managed fields, option IDs and colors, visibility, type pinning, and repository labels; keep inaccessible surfaces unresolved.
- **Compare:** Compare the managed schema and label definitions with canonical policy. Distinguish missing fields from retained-option color drift, visibility drift, and Task/Bug/Feature pinning drift; preserve existing IDs, option membership and order, unmanaged pins, and Effort. Treat organization-default labels as a manual evidence gap.
- **Recommend:** Plan additive fields, retained-option colors, visibility, labels, and browser-backed pinning as separately authorized effects. Preserve aligned and unmanaged state; do not propose deletion or renaming.

## Bundled Resources

- `scripts/inspect-schema.js`: non-interactive inspect-only entrypoint.
- `scripts/add-fields.js`: digest-gated additive field entrypoint.
- `scripts/recolor-fields.js`: digest-gated retained-option color entrypoint.
- `scripts/pin-fields.js`: no-write field-pinning planner and digest authorization entrypoint.
- `scripts/set-field-visibility.js`: digest-gated visibility-only field entrypoint.
- `scripts/sync-labels.js`: digest-gated canonical repository-label entrypoint.
- `scripts/sync-labels-batch.js`: organization and explicit-repository label inspection, planning, and digest-gated distribution entrypoint.
- `lib/github-schema-client.js`: injected read-only GraphQL boundary.
- `lib/github-issue-field-client.js`: organization and personal field reads and additive POSTs, plus organization color and visibility PATCH requests.
- `lib/github-label-client.js`: repository-label create and definition-only update boundary.
- `lib/schema-label-batch-synchronizer.js`: repository discovery, batch authorization, and sequential per-repository synchronization.
- `lib/schema-inspector.js`: deterministic comparison orchestration.
- `lib/schema-field-synchronizer.js`: additive, retained-option color, and visibility planning, authorization, mutation, and verification orchestration.
- `lib/schema-field-pinning-planner.js`: pin-manifest planning and authorization without a private API write.
- `utils/`: target parsing, comparison, classification, status, and rendering units.
- `test/`: fake GitHub responses and deterministic schema fixtures.

## Validation

- Re-run the read-only inspection after an independently authorized change and report remaining drift or remote uncertainty.

- Confirm the result reports only the authorized operations and preserves unrelated schema state; use the workflow's read-back to identify partial results.

### When Maintaining This Skill

Run these checks only when changing the skill or its implementation, not during ordinary use.

- Run `bun run --bun mocha "skills/github-issue-schema-author/test/**/*.spec.js"`.
- Run Skill Author validation against this directory.
- Perform one live read-only inspection of an explicit repository and verify `mutatesGitHub: false` and an empty `operations` array.
- Exercise live additive apply only after the owner explicitly authorizes the complete digest-bound plan. Confirm the verification result and rerun the plan to check that it proposes zero additions.
- Exercise live color mode only after an organization owner explicitly authorizes the complete digest-bound plan. Confirm every existing option ID and non-color property is retained, then verify the installed skill is idempotent after the update.
- Exercise live pinning mode only after an organization owner explicitly authorizes the complete digest-bound manifest. Apply it through GitHub's signed-in settings UI, confirm no other field control changed, then verify the installed skill is idempotent after the update.
