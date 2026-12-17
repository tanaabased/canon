---
name: tanaab-markdown-card-advisor
description: Write, review or normalize Markdown cards in documentation, GitHub issue forms, chat messages and reports, including compact summaries.
license: MIT
metadata:
  type: advisor
  org: tanaab
  standard: docs
  owner: docs
  tags: [docs, markdown]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🦉'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/markdown-card-advisor
---

<!--
canon-template: skill-advisor.md.txt
canon-partials:
  - skill-packaged-execution.md.txt
  - skill-review-procedure.md.txt
  - skill-normalize-procedure.md.txt
-->

# Markdown Card Advisor

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Workflow

### Load primary guidance

The bundled guide is [Format a Markdown card](./guides/markdown-card.md).

**Read the selected primary guide in full before acting in any mode.** If you cannot read it, stop for that target.

Identify the destination and compare the card with the supplied facts. Flag missing evidence instead of guessing a status. For a new card, respond in chat unless the caller requests a file. When editing, preserve the underlying result, verified links and surrounding content.

### Execute the requested mode

For `write`, follow the primary guide and verify the result. For template-based updates, confirm the selection against the guide before reusing a marker. Preserve markers on unrelated edits. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

## Search criteria

Within the requested scope, inspect Markdown, prompts and GitHub issue form Markdown blocks. Look for quoted headings, bold compact titles and recognizable cards with missing or broken quote markers. Check for explicitly requested cards that are absent. Skip ordinary quotations, native alerts, literal examples and generated copies unless specifically targeted. Review shared sources once.

## Review

1. Use the search criteria within the requested scope to find targets and identify missing items. Follow each advisor's workflow to select the primary guide for each target. Read each applicable guide in full once. For direct investigations, follow the stated method.
2. Check the result against the guide's **Why** and **Rules** when present. Use **Examples**, **Violations**, exceptions, caveats and local decisions to interpret them. Check observable requirements in **Steps** without assuming how the author worked.
3. For each target the guide covers with a template, check the opening comment after any required header for `canon-template` and `canon-partials`. Match names only to the guide's known resources. Select the template by the target's current purpose even if the marker is missing or stale. Report ambiguous choices as coverage gaps.
   - Read the applicable template in full. Resolve its conditions first. Read only selected includes relative to the template in the same bundle or revision. Reuse those decisions for their conditions and fills. Report missing or invalid partials and nested includes as coverage gaps.
   - Compare the artifact with the assembled structure, fixed text and fill instructions. Allow documented variations. Flag missing or incorrect markers on template-produced files. Exempt generator-owned output when the template is only a reference. Check the source filename and ordered list of selected includes.
4. Apply the selected guide's **Verification** section when present. Skip duplicate checks and any that would change the target. Compare related targets for duplication, conflicts, gaps and unclear ownership. Preserve distinct behavior when recommending consolidation.
5. Make one more pass from the original scope, even if the first pass found nothing. Look for missed targets and requirements. Challenge each finding against the evidence and any exceptions. Reuse completed checks and drop unsupported findings.
6. Report what you inspected, coverage gaps and checks you couldn't run. Give evidence, impact and a suggested correction for each finding. Separate defects from preferences. Leave the target unchanged.

## Normalize

Run [Review](#review) first. In `preview`, show the proposed corrections and stop. Resolve unclear choices before editing. On each pass, apply only authorized corrections for unresolved findings from the latest review. Do not reapply earlier fixes.

For template changes, reconcile the content first. Correct the marker only after confirming the artifact matches the selected template and partials. Preserve management metadata.

Verify the result and repeat the review. Stop when no actionable findings remain, progress stalls or you need a decision, missing resource or further authorization. Report remaining findings and checks you couldn't run.
