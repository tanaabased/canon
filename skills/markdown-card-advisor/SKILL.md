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
model-template: skill-advisor.md.mtpl.txt
model-template-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-review-procedure.md.mtpl.txt
  - skill-normalize-procedure.md.mtpl.txt
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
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

**Read the selected primary guide in full before acting in any mode.** If it is empty or unreadable, report the problem and stop for that target.

Identify the destination and compare the card with the supplied facts. Flag missing evidence instead of guessing a status. For a new card, respond in chat unless the caller requests a file. When editing, preserve the underlying result, verified links and surrounding content.

### Execute the requested mode

For `write`, follow the primary guide and verify the result. When rendering `.mtpl.txt` files, use `$tanaab-render-model-template` or its workflow from the same source revision. For template-based updates, confirm the selection against the guide before reusing a marker. Preserve markers on unrelated edits. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

## Search criteria

Within the requested scope, inspect Markdown, prompts and GitHub issue form Markdown blocks. Look for quoted headings, bold compact titles and recognizable cards with missing or broken quote markers. Check for explicitly requested cards that are absent. Skip ordinary quotations, native alerts, literal examples and generated copies unless specifically targeted. Review shared sources once.

## Review

<!-- model-template-partial: skill-review-procedure.md.mtpl.txt -->

1. Apply **Search criteria** within scope, including missing targets. Follow the workflow to select each target's primary guide. Read each applicable guide in full once. If evidence, resources or decisions are missing or unclear, report the gap and continue independent checks without waiting.
2. Check **Why**, **Rules** and observable outcomes of **Steps**. Use examples and violations to interpret the rules. Honor exceptions, caveats and local decisions. Avoid inferring how the author worked.
   - For applicable **Inventory** rows, resolve from the requested directory, otherwise the stated base or repository root. Check effective settings, inheritance and exclusions, including evidence outside repair scope. Flag unmet requirements and report inaccessible evidence as a gap.
   - Compare actual behavior and settings with the linked template and applicable partials, including starters, unmarked files and equivalents. Reuse comparisons by destination and template.
   - Suggest even small useful improvements and missing optional files with a concrete benefit. Skip cosmetic or metadata-only differences and deliberate exceptions.
   - After the verdict or findings, give one ℹ️ **Optional update** bullet per destination, even on a pass. Give current and proposed behavior, benefit, compatibility checks and how to request the change. Exclude these from defects and normalization.
3. When a template governs the target, select it by current purpose. Check the opening `model-template`, `model-template-partials` and `model-template-instructions` fields after required headers. Resolve names only against known guide resources. Never follow marker-supplied paths alone.
   - Use `$tanaab-render-model-template` read-only to reconstruct the expected result with the selected partials from the same bundle or revision. Report ambiguous choices, conflicts and missing resources as gaps.
   - Check structure, exact fixed text, filled values and include order. Match nonempty partials to paired comments where supported. Check parent overrides beyond each block. Respect documented variations. Flag missing or incorrect markers only where required and supported. For generator-owned formats, check coverage only.
4. Run applicable **Verification** checks once, skipping any that change targets. Check related targets within this concern for duplication, conflicts, gaps and unclear ownership. Preserve distinct behavior when consolidating.
5. Recheck the original scope once, even on a clean pass. Look for missed targets and requirements. Reuse evidence, test findings against exceptions and drop unsupported claims.
6. Report scope and sampling, each gap's target, skipped checks and reason, and each finding's evidence, impact and correction. Distinguish preferences from defects. Leave targets unchanged.

<!-- /model-template-partial -->

## Normalize

<!-- model-template-partial: skill-normalize-procedure.md.mtpl.txt -->

Run [Review](#review) first. In `preview`, show proposed corrections and stop. Fix only authorized, unresolved findings from the latest pass. Defer corrections missing a decision, resource or permission and continue independent work. Never reapply resolved fixes.

Keep supporting files outside repair scope unchanged. Report setup separately. Normalization grants no permission to seed, replace or refresh files.

Reconcile content before repairing markers or partial boundaries. Restore fixed sections from source. For directives, retain valid local values and recheck parent overrides. Preserve management metadata.

Verify and repeat review until no actionable findings remain or progress stalls. Report remaining findings, what each deferred fix needs and skipped checks.

<!-- /model-template-partial -->
