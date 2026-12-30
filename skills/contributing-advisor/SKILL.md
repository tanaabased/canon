---
name: tanaab-contributing-advisor
description: Write, review or normalize CONTRIBUTING.md for source setup, development, testing, guide links and submitting changes.
license: MIT
metadata:
  type: advisor
  org: tanaab
  standard: docs
  owner: docs
  tags: [docs]
  status: complete
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🦉'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/contributing-advisor
---

<!--
model-template: skill-advisor.md.mtpl.txt
model-template-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-review-procedure.md.mtpl.txt
  - skill-normalize-procedure.md.mtpl.txt
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Contributing Advisor

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Workflow

### Load primary guidance

The bundled guide is [Write a contributor document](./guides/contributing.md).

**Read the selected primary guide in full before acting in any mode.** If it is empty or unreadable, report the problem and stop for that target.

Write only the selected `CONTRIBUTING.md`. Use the [starter](./templates/CONTRIBUTING.md.mtpl.txt) and its [Guides section](./templates/contributing-guides.md.mtpl.txt). Preserve project-specific guidance. During migration, propose follow-up link changes and retirements separately. Never install guides, change host state or run setup commands to review documentation.

### Execute the requested mode

For `write`, follow the primary guide and verify the result. When rendering `.mtpl.txt` files, use `$tanaab-render-model-template` or its workflow from the same source revision. For template-based updates, confirm the selection against the guide before reusing a marker. Preserve markers on unrelated edits. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

## Search criteria

Inspect the requested repository or component and its applicable contributor document. Check the root, `.github/`, `docs/` and README links for an existing equivalent. Look for an opening `model-template: CONTRIBUTING.md.mtpl.txt` comment to find renamed or unlinked documents and confirm their purpose from the content. Report a missing target separately from an unreadable one. Skip dependencies, fixtures and generated copies.

Compare the instructions with development docs, manifests, version files, scripts, test configuration, workflows and examples. Check the Guides section against local and adopted files in the document’s scope. Report missing, duplicate, stale or overly broad entries. Flag conflicts for review before dropping local material. Suggest adoption separately only when a specific guide would replace substantial repeated instructions.

## Review

<!-- model-template-partial: skill-review-procedure.md.mtpl.txt -->

1. Apply **Search criteria** within scope, including missing targets. Follow **Workflow** and read each selected primary guide in full once. Report missing or unclear evidence, resources or decisions and continue independent checks.
2. Check **Why**, **Rules** and observable results of **Steps**. Use examples and violations to interpret requirements. Respect exceptions, caveats and local decisions. Don’t infer how someone worked.
   - Resolve applicable **Inventory** rows from the requested directory, otherwise the stated base or repository root. Check effective settings, inheritance and exclusions even outside repair scope. Flag unmet requirements. Report inaccessible evidence as a gap.
   - Compare effective behavior and settings with linked templates and partials once per destination and template, including starters, unmarked files and equivalents. Suggest even small improvements or missing optional files with concrete benefits. Skip cosmetic or metadata-only suggestions and deliberate exceptions.
3. Where a template applies, select it by current purpose. For generator-owned formats, check coverage only. Otherwise, reconstruct the expected result read-only with `$tanaab-render-model-template` and matching partials from the same bundle or revision. Trust only known guide resources. Report ambiguous choices, conflicts or missing resources as gaps.
   - Check structure, exact fixed text, fills, include order, paired comments around nonempty partials and overrides outside them. Respect documented variations.
   - Where required and supported, verify `model-template`, `model-template-partials` and `model-template-instructions` in the opening comment after any required headers. Never follow marker paths alone.
4. Run applicable **Verification** checks once, skipping checks that change targets. Compare related targets for duplication, conflicts, gaps and unclear ownership. Preserve distinct behavior.
5. Recheck the original scope once, even on a pass. Reuse evidence, look for missed requirements and targets, apply exceptions and drop unsupported claims.
6. Leave targets unchanged. Report scope, sampling, gaps by target and reasons for skipped checks. Give evidence, impact and a correction for each finding. Distinguish preferences from defects.
   - After findings or a pass, give one ℹ️ **Optional update** bullet per destination with a useful improvement. Explain current and proposed behavior, benefit, compatibility checks and how to request it. Exclude optional updates from defects and normalization.

<!-- /model-template-partial -->

## Normalize

<!-- model-template-partial: skill-normalize-procedure.md.mtpl.txt -->

Run [Review](#review) first. In `preview`, show proposed corrections and stop. Fix only authorized, unresolved findings from the latest pass. Defer corrections missing a decision, resource or permission and continue independent work. Never reapply resolved fixes.

Keep supporting files outside repair scope unchanged. Report setup separately. Normalization grants no permission to seed, replace or refresh files.

Reconcile content before repairing markers or partial boundaries. Restore fixed sections from source. For directives, retain valid local values and recheck parent overrides. Preserve management metadata.

Verify and repeat review until no actionable findings remain or progress stalls. Report remaining findings, what each deferred fix needs and skipped checks.

<!-- /model-template-partial -->

## Related skills

- To link to the source setup instructions from the README, use `$tanaab-readme-advisor`.
- To direct agents to the same contributor guides, use `$tanaab-agents-md-advisor`.
