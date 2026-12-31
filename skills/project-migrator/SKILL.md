---
name: tanaab-project-migrator
description: Preview, apply or verify a repository's migration to Canon across code, tests, docs, CI and packaging. Coordinate existing advisors.
license: MIT
disable-model-invocation: true
metadata:
  type: operation
  org: tanaab
  standard: project
  owner: project
  tags: [project, adoption]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🤖'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/project-migrator
---

<!--
model-template: skill-operation.md.mtpl.txt
model-template-partials: [skill-packaged-execution.md.mtpl.txt, skill-output.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Project Migrator

## Modes

| Mode      | Effect                                                                        | Instructions        |
| --------- | ----------------------------------------------------------------------------- | ------------------- |
| `preview` | Show proposed changes, risks and checks. Leave the project unchanged.         | [Preview](#preview) |
| `migrate` | Apply the authorized changes and verify the result.                           | [Migrate](#migrate) |
| `verify`  | Reassess the current project and available results without changing anything. | [Verify](#verify)   |

Default to `preview`. In read-only modes skip installation, generation, writes and checks that change state. Report missing evidence. For an ordinary audit use `$tanaab-project-review`.

## Target and inputs

Use one checkout, the requested components, paths or groups, and any explicit exclusions. Default to the local project. Include hosted settings only on explicit request for an identified repository.

Use the shared [project review checklist](./references/project-review.md) for groups 01–09, including the [project and naming inventories](./references/project-review.md#project-and-naming-inventories). Read the [migration checklist](./references/project-migration.md) for statuses, corrections and final verification. Keep migrations separate from changes to Canon’s standards.

Use installed Canon skills or the collection the caller supplied at one revision. Read each selected skill's instructions and use its own guide, templates and verification procedure.

## Workflow

### Resolve scope

1. Honor local instructions and the task's adoption decision. Otherwise check the root `AGENTS.md` Canon policy. For upstream contributions default to `skip`. For other projects use [owner defaults](./references/project-canon.json), skipping unknown owners. Offer `ask` once at the requested scope. Skip declined targets. A task decision grants no wider permissions.
2. Identify the revision, existing edits, project and component roots, documentation sources, interfaces, test runners and distribution targets. Preserve local decisions and unrelated work. Capture the existing public paths, test inventory, applicable runners and available results before moving anything.
3. Use `$tanaab-project-review` with `enforce` in every mode. Request every scoped ID and target, including required verification outcomes. Carry forward supported findings and matching evidence from an ordinary review. Reassess adoption differences and fill missing rows. Keep unrelated defects visible without expanding the authorized work. Fold results into the migration cards once.
4. Reconcile the results with the shared groups before adding final verification. Map each scoped check to its applicability, evidence, owner and next action. Split by component when answers differ. Deduplicate shared fixes. A missing result is unresolved, never a pass or an exclusion.

When local instructions conflict with the proposed migration, cite the rule and trace its consumers. Preserve justified exceptions with their reason and scope. A rule describing the old layout alone does not exempt it. Propose updating the instruction and its consumers together. If intent or approval is unclear, ask and pause only the affected change.

Give Leia a dedicated [E5 walkthrough pass](./references/project-review.md#e5--executable-examples). Use `$tanaab-selective-testing-advisor` to organize the suite migration and `$tanaab-leia-advisor` for individual walkthroughs. Include scenarios absent from CI. Reconcile the original inventory before closing E5. Keep walkthrough quality separate from discovery and hosted execution. Planning workflows doesn’t authorize enabling selection.

### Execute the requested mode

#### Preview

Show the proposed order, exact moves, edits, additions and removals, behavior to preserve and how to prove it. Separate setup, guide adoption, managed refreshes, replacements and remote mutations from local normalization. Identify decisions and dependencies before work starts. Stop after reporting.

#### Migrate

1. Reconcile the current inventory with the request or accepted preview. Apply only authorized changes. Surface new scope, conflicts or losses before acting on them. Capture baseline checks where safe. Before switching to selective testing, establish a passing full run. If a coupled change is outside scope, defer the whole move.
2. Work in checklist order unless dependencies require a different order. Keep a move with its callers, discovery and packaging changes. Use each owning advisor's `normalize` for existing material and `write` for authorized creation. Use the named operations for their own tasks. Follow their setup, adoption and replacement rules. Never infer permission to replace unmanaged files, change access, publish or deploy.
3. For E5, normalize each group with its fixtures, links and workflow entries. Route internal checks to the owning test advisor. Verify the replacement before removing old coverage. A blocked example leaves that item open. Continue with the rest.
4. Read back each change. Run the affected checks and compare with baseline. Rebuild affected inventory rows after moves, renames and generation. Revisit dependent criteria when inputs change, including newly applicable tooling, guides and CI. Reuse passing results for unchanged inputs.
5. Run [verification](#verification). If actionable findings remain, repeat only affected groups. Stop when satisfied, when work needs a decision or when a pass makes no progress. Report recurring or conflicting fixes instead of alternating between them.

#### Verify

Rebuild the scoped inventory from the checkout. Compare it to the requested outcome, earlier preview and baseline when available. Follow [verification](#verification) using read-only evidence. A missing baseline limits claims about preservation. Never repair a finding in this mode.

### Pause and resume

Continue independent checks while a decision or external result is outstanding. On resume recheck the target, changes, authorization and evidence. Recompute affected proposals if inputs changed. Skip verified work. Keep progress in chat.

## Verification

Compare actual files, public behavior, discovered cases and shipped contents with the intended result. Use `$tanaab-project-review` with `enforce` to recheck only changed inputs and affected relationships. Keep unaffected results. Reconcile the full original scope, including newly applicable checks. Match the evidence to each requested outcome. Source can verify a configured command. Confirming that it works needs a result for the current inputs. Keep unresolved inventory counts and missing required results blocked. Recompute the proposed changes from the final inventory once, without starting another verification loop. A scoped migration is complete only when required checks are verified, the preview proposes no further required work and no coverage gaps remain in scope. List accepted exceptions and exclusions. Never claim a whole-project result for a subset.

## Failure handling

Stop on an ambiguous target or unreadable checklist. Block only dependent checks for missing skills, denied access or unavailable evidence. On a failed or uncertain write, preserve completed changes and inspect the exact target before any retry. Never repeat a denied action or duplicate a possible success. Report what remains and the next safe step.

## Output

<!-- model-template-partial: skill-output.md.mtpl.txt -->

Report in chat using Markdown cards. Keep one result per scoped criterion and target. Count shared actions once and distinguish action counts from checks.

For each affected capability, show the old and new paths, the decisions extracted and what the original entry point still does. Name the docs changed and the guides added, refreshed or deferred, with both inventories checked. Show suite counts before and after, explain differences and say which groups run together or selectively and why. Group repeated moves by pattern and call out exceptions. Keep proposals separate from applied changes.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) and the matching [sample reports](./examples/cards.md). Use actual evidence throughout.

1. Start with **🧭 MIGRATION PREVIEW**, **🧭 MIGRATION RESULTS** or **🔎 MIGRATION VERIFICATION**. Give the target, scope, revision, effect and verdict. In previews, lead with separate counts for distinct changes, planned verification checks and decisions needed. Summarize criteria by group and status. Never count a future check as a change or a baseline pass as proof of a proposed edit. Name excluded work and distinguish local evidence from hosted results.
2. Give each selected group a numbered card in checklist order. Use the checklist titles. Show every criterion, whether it applies, its status and the proposed action or verified result. Cite paths and checks. Give the reason for each exception, exclusion or blocked check. On request, compact the report to the summary, changes, decisions and unresolved checks.
3. Close with **📋 NEXT STEPS** when decisions or follow-up remain. Separate authorized work from choices. Show **⚠️ MIGRATION INCOMPLETE** for blocked or partial results and **❌ MIGRATION FAILED** for a failed action. Preserve successes and identify recovery. For a failure before any checks, return the failure card alone. Omit empty cards.

<!-- /model-template-partial -->

## Related skills

- To audit a checkout without planning its migration, use `$tanaab-project-review`.
- To inspect or normalize GitHub repository settings, use `$tanaab-project-author`.
