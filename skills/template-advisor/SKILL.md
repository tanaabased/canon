---
name: tanaab-template-advisor
description: Write, review or normalize Canon guided templates, including fixed starters, partials and files with fill, if, endif, include and parent directives.
license: MIT
metadata:
  type: advisor
  org: tanaab
  standard: docs
  owner: docs
  tags: [docs, templating]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🦉'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/template-advisor
---

<!--
canon-template: skill-advisor.md.mtpl.txt
canon-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-review-procedure.md.mtpl.txt
  - skill-normalize-procedure.md.mtpl.txt
-->

# Template Advisor

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Workflow

### Load primary guidance

The bundled guide is [Write a guided template](./guides/template.md).

**Read the selected primary guide in full before acting in any mode.** If it is empty or unreadable, report the problem and stop for that target.

### Execute the requested mode

For `write`, follow the primary guide and verify the result. For template-based updates, confirm the selection against the guide before reusing a marker. Preserve markers on unrelated edits. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

<!-- canon-partial: skill-packaged-execution.md.mtpl.txt -->

<!-- packaged-execution -->

<!-- /canon-partial -->

## Search criteria

Scan only files ending in `.mtpl.txt` under `templates/` and `skills/*/templates/` in the target project, including dotfiles and fixed starters. Check a misnamed file only when explicitly requested. Review each source once. Compare embedded instructions with the shared checklist in the guide. Check that partials have paired boundaries. Check every declared include and its named targets from each parent path, including conditional variants and skill mirrors. Follow symlinks and check each link's filename. Flag missing templates referenced by the guides or skills in scope. Skip generated copies, rendered outputs and examples quoted in documentation.

## Review

<!-- canon-partial: skill-review-procedure.md.mtpl.txt -->

1. Use **Search criteria** within the requested scope to find targets and identify missing items. Follow this advisor's workflow to select the primary guide for each target. Read each applicable guide in full once. If a resource or decision is missing or unclear, skip only checks that depend on it. Continue independent checks and report gaps without waiting for clarification.
2. Check the result against the guide's **Why** and **Rules** when present. Use **Examples**, **Violations**, exceptions, caveats and local decisions to interpret them. Check observable requirements in **Steps** without assuming how the author worked.
   - For each applicable **Inventory** row, resolve the effective file from the requested directory, otherwise the stated base or repository root. Check inherited settings and honor exclusions. Inspect supporting files as evidence even when they are outside the advisor’s repair scope. Flag unmet requirements with their impact. Report inaccessible evidence as a gap.
   - Read the linked template and applicable partials. Compare what they would produce for this project with the actual settings and behavior, even for unmarked files, starters and working equivalents. Reuse comparisons for the same destination and template.
   - Report ℹ️ **Optional update** for even small, useful changes that align working setup with Canon. Include a missing optional file when it would serve a concrete project need. Skip cosmetic or metadata-only differences and deliberate exceptions.
   - After the verdict or findings, list optional updates in one bullet per destination, even when all checks pass. Show the current state, proposed change, benefit and how to request it. Mention any compatibility check needed. Keep these suggestions outside defect counts and normalization.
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

- `$tanaab-guide-advisor` when a change to a template also requires updating the guide that uses it.
