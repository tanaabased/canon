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

For `write`, follow the primary guide and verify the result. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

## Search criteria

Within the requested scope, inspect Markdown, prompts and GitHub issue form Markdown blocks. Look for quoted headings, bold compact titles and recognizable cards with missing or broken quote markers. Check for explicitly requested cards that are absent. Skip ordinary quotations, native alerts, literal examples and generated copies unless specifically targeted. Review shared sources once.

## Review

1. Use the search criteria within the requested scope to find targets and identify missing items. Follow each advisor's workflow to select the primary guide for each target. Read each applicable guide in full once. For direct investigations, follow the stated method.
2. Check the result against the guide's **Why** and **Rules** when present. Use **Examples**, **Violations**, exceptions, caveats and local decisions to interpret them. Check observable requirements in **Steps** without assuming how the author worked.
3. When the guide uses templates, read each applicable template in full. Resolve conditions first. Read only selected includes relative to the original template in the same bundle or revision. Apply the same decisions to their conditions and fills. Report missing or invalid partials and nested includes as coverage gaps. Compare the result with the assembled structure, fixed text and fill instructions. Allow documented variations.
4. Apply the selected guide's **Verification** section when present. Skip duplicate checks and any that would change the target. Compare related targets for duplication, conflicts, gaps and unclear ownership. Preserve distinct behavior when recommending consolidation.
5. Make one more pass from the original scope, even if the first pass found nothing. Look for missed targets and requirements. Challenge each finding against the evidence and any exceptions. Reuse completed checks and drop unsupported findings.
6. Report what you inspected, coverage gaps and checks you couldn't run. Give evidence, impact and a suggested correction for each finding. Separate defects from preferences. Leave the target unchanged.

## Normalize

Run [Review](#review) first. In `preview`, show the proposed corrections and stop. Resolve unclear choices before editing. On each pass, apply only authorized corrections for unresolved findings from the latest review. Do not reapply earlier fixes. Verify the result and repeat the review. Stop when no actionable findings remain, progress stalls or you need a decision, missing resource or further authorization. Report remaining findings and checks you couldn't run.
