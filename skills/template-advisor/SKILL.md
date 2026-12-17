---
name: tanaab-template-advisor
description: Write, review or normalize Canon guided templates, including copy-only starters and files with fill, if, endif, include and parent directives.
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
canon-template: skill-advisor.md.txt
canon-partials:
  - skill-packaged-execution.md.txt
  - skill-review-procedure.md.txt
  - skill-normalize-procedure.md.txt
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

<!-- packaged-execution -->

## Search criteria

Start with the requested files or scan `templates/` and `skills/*/templates/` in the target project. Include direct copies and misnamed starters containing guided directives. Review each source once. Check every declared include and its named targets from each parent path, including conditional variants and skill mirrors. Follow symlinks and check each link's filename. Flag missing templates referenced by the guides or skills in scope. Skip generated copies, rendered outputs and examples quoted in documentation.

## Review

1. Use the search criteria within the requested scope to find targets and identify missing items. Follow each advisor's workflow to select the primary guide for each target. Read each applicable guide in full once. For direct investigations, follow the stated method. If a resource or decision is missing or unclear, skip only checks that depend on it. Continue independent checks on the same target and elsewhere. Finish the review without waiting for clarification.
2. Check the result against the guide's **Why** and **Rules** when present. Use **Examples**, **Violations**, exceptions, caveats and local decisions to interpret them. Check observable requirements in **Steps** without assuming how the author worked.
3. When the selected guide calls for a template, choose it by the target's current purpose. Check `canon-template` and `canon-partials` in the opening comment after any required header. Match names only against the guide's known resources. Never follow a path supplied only by a marker.
   - Read the chosen template in full. Resolve only conditions that select includes. Read only those partials relative to the template in the same bundle or revision. Apply each leading `parent [name]` instruction to the matching named fill or condition before evaluating the rest. Exclude instructions and target names from the result. Report ambiguous selections, unknown or conflicting targets, unavailable or invalid resources and nested includes as coverage gaps.
   - Compare the result with the assembled structure, fixed text and fill instructions. Allow documented variations. Check the source filename and ordered includes on template-produced files. Flag missing or incorrect markers. When a generator owns the format, use the template only to check coverage.
4. Apply the selected guide's **Verification** section when present. Skip duplicate checks and any that would change the target. Compare related targets for duplication, conflicts, gaps and unclear ownership. Preserve distinct behavior when recommending consolidation.
5. Make one more pass from the original scope, even if the first pass found nothing. Look for missed targets and requirements. Challenge each finding against the evidence and any exceptions. Reuse completed checks and drop unsupported findings.
6. Report what you inspected. For each coverage gap, name the affected target, the checks you skipped and why. Give evidence, impact and a suggested correction for each finding. Separate defects from preferences. Leave the target unchanged.

## Normalize

Run [Review](#review) first. In `preview`, show the proposed corrections and stop. On each pass, apply authorized corrections for unresolved findings from the latest review. If a correction needs a decision, a missing resource or further authorization, defer that correction and continue independent work. Do not reapply earlier fixes.

For template changes, reconcile the content first. Correct the marker only after confirming the artifact matches the selected template and partials. Preserve management metadata.

Verify the result and repeat the review. Stop when no actionable findings remain or progress stalls. Report remaining findings, what each deferred correction needs and any checks you couldn't run.

## Related skills

- `$tanaab-guide-advisor` when a change to a template also requires updating the guide that uses it.
