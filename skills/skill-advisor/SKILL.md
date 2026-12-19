---
name: tanaab-skill-advisor
description: Write, review or normalize agent skills and their companion files. Check a skill collection for overlapping triggers and gaps.
license: MIT
metadata:
  type: advisor
  org: tanaab
  standard: skill
  owner: skill
  tags: [skill, discovery, adoption]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🦉'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/skill-advisor
---

<!--
canon-template: skill-advisor.md.mtpl.txt
canon-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-review-procedure.md.mtpl.txt
  - skill-normalize-procedure.md.mtpl.txt
-->

# Skill Advisor

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Types

| Type        | Choose for                                             | Primary guide                                                     |
| ----------- | ------------------------------------------------------ | ----------------------------------------------------------------- |
| `advisor`   | Applying guidance to one kind of artifact              | [Write an advisor skill](./guides/skill-advisor-authoring.md)     |
| `operation` | Delivering a result for a specific target              | [Write an operation skill](./guides/skill-operation-authoring.md) |
| `review`    | Investigating a question or comparing several concerns | [Write a review skill](./guides/skill-review-authoring.md)        |
| `generic`   | Other reusable behavior, such as adopting a voice      | [Write a generic skill](./guides/skill-generic-authoring.md)      |

## Workflow

### Load primary guidance

Select one row in [Types](#types) for each target based on the job it does, independently of the requested mode. If the choice is ambiguous, resolve it before proceeding. For a collection, read each applicable guide once and apply it only to matching targets.

**Read the selected primary guide in full before acting in any mode.** If it is empty or unreadable, report the problem and stop for that target.

Inspect the target and its callers. Flag any mismatch between the job and `metadata.type` before changing it. For an advisor, flag any instructions a human needs to complete or verify the task that appear only in `SKILL.md`. Preserve the project's publisher, namespace, layout, host settings and branding. Stop for that target if required material is unavailable.

### Execute the requested mode

For `write`, follow the primary guide and verify the result. For template-based updates, confirm the selection against the guide before reusing a marker. Preserve markers on unrelated edits. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

<!-- canon-partial: skill-packaged-execution.md.mtpl.txt -->

<!-- packaged-execution -->

<!-- /canon-partial -->

## Search criteria

Start with the requested skill directory or find `SKILL.md` files under the requested roots. Include each skill's README, `agents/openai.yaml`, linked resources and any callers affected by a rename. Check for missing companion files. Skip generated copies and review shared sources once.

## Review

<!-- canon-partial: skill-review-procedure.md.mtpl.txt -->

1. Use **Search criteria** within the requested scope to find targets and identify missing items. Follow this advisor's workflow to select the primary guide for each target. Read each applicable guide in full once. If a resource or decision is missing or unclear, skip only checks that depend on it. Continue independent checks and report gaps without waiting for clarification.
2. Check the result against the guide's **Why** and **Rules** when present. Use **Examples**, **Violations**, exceptions, caveats and local decisions to interpret them. Check observable requirements in **Steps** without assuming how the author worked.
   - For each applicable **Inventory**, resolve destinations from the requested directory, otherwise the stated base or the target repository root. Check each effective destination once. Accept working local or inherited equivalents. Flag unmet requirements with their impact. Report inaccessible evidence as a gap. Skip absent optional files. Keep setup read-only and distinguish supporting evidence from repair targets.
   - If an applicable inventory file still works but a newer template offers a verified improvement, report one ℹ️ **Optional update** per destination. Name the file, benefit and how to request the update. A version difference alone is insufficient. Keep optional updates out of defect counts and normalization.
3. When a template governs the target, select the template by the target's current purpose. Check `canon-template` and `canon-partials` in the opening comment after any required header. Match names only against the guide's known resources. Never follow a path supplied only by a marker.
   - Follow the template’s instructions to reconstruct the expected result without writing it. Read the selected partials from the same bundle or revision. Report ambiguous choices, conflicts or missing resources as coverage gaps.
   - Check the structure, fixed text, filled values and ordered includes. Match each nonempty partial to its paired comments where supported. Compare fixed sections exactly. For partials with directives, also check affected parent targets outside the pair. Allow documented variations. Flag missing or incorrect markers only when required and supported by the format. When a generator owns the format, check coverage only.
4. Apply the guide's **Verification** instructions when present. Skip duplicate checks and any that would change the target. Check related targets within the same concern for duplication, conflicts, gaps and unclear ownership. Preserve distinct behavior when recommending consolidation.
5. Make one more pass from the original scope, even if the first pass found nothing. Look for missed targets and requirements. Challenge findings against evidence and exceptions. Reuse completed checks and drop unsupported findings.
6. Report what you inspected. Distinguish a sample from complete coverage. For each gap, name the affected target, the checks you skipped and why. Give evidence, impact and a suggested correction for each finding. Separate defects from preferences. Leave the target unchanged.

<!-- /canon-partial -->

## Normalize

<!-- canon-partial: skill-normalize-procedure.md.mtpl.txt -->

Run [Review](#review) first. In `preview`, show the proposed corrections and stop. On each pass, apply authorized corrections for unresolved findings from the latest review. If a correction needs a decision, a missing resource or further authorization, defer that correction and continue independent work. Do not reapply earlier fixes.

Leave supporting files outside the authorized repair scope unchanged. Report needed setup separately. Never treat normalization as approval to seed, replace or refresh files.

For template changes, reconcile the content before correcting the file marker or partial boundaries. Restore fixed sections from their sources. For sections with directives, preserve valid local values and recheck affected parent targets. Preserve management metadata.

Verify the result and repeat the review. Stop when no actionable findings remain or progress stalls. Report remaining findings, what each deferred correction needs and any checks you couldn't run.

<!-- /canon-partial -->

## Related skills

- `$tanaab-guide-advisor` to write a missing primary guide. In `write` mode, offer the handoff and wait for the guide before continuing with the advisor.
