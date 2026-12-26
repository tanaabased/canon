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
model-template: skill-advisor.md.mtpl.txt
model-template-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-review-procedure.md.mtpl.txt
  - skill-normalize-procedure.md.mtpl.txt
  - skill-seed-materials.md.mtpl.txt
  - skill-update-materials.md.mtpl.txt
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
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

### Set up supporting files

Check the selected guide’s prerequisites and the **Inventory** rows that apply to the requested target. Follow [Seed materials](#seed-materials) for setup and [Update materials](#update-materials) for requested changes. Keep preview and review read-only.

Resolve the selected inventory beside each target `SKILL.md`. For Canon plugin builds, check the plugin’s existing renderer before proposing setup. If it is missing, report the packaging gap and continue independent checks. Leave plugin-wide setup to the plugin owner.

### Execute the requested mode

For `write`, follow the primary guide and verify the result. When rendering `.mtpl.txt` files, use `$tanaab-render-model-template` or its workflow from the same source revision. For template-based updates, confirm the selection against the guide before reusing a marker. Preserve markers on unrelated edits. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

<!-- model-template-partial: skill-packaged-execution.md.mtpl.txt -->

<!-- packaged-execution -->

<!-- /model-template-partial -->

## Search criteria

Start with the requested skill directory or find `SKILL.md` files under the requested roots. Include each skill's README, `agents/openai.yaml`, linked resources and any callers affected by a rename. Check for missing companion files. Skip generated copies and review shared sources once.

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

## Seed materials

<!-- model-template-partial: skill-seed-materials.md.mtpl.txt -->

1. Select applicable **Inventory** files offered by this skill. Use the requested directory, otherwise the stated base or repository root. Reuse effective local or inherited settings. Leave out-of-scope parents unchanged. Offer guide adoption separately.
2. In non-preview `write`, group missing files and dependency changes into one offer per scope. Offer unmanaged replacements only at managed destinations. Never reseed starters. Extend them for missing dependencies by native command only. Skip unrelated files, existing managed files and incomplete management headers. Report unreadable paths without touching them.
3. Use `$tanaab-render-model-template` for `.mtpl.txt` sources. Preview the result before writing. Copy finished sources such as portable guides unchanged. Retain replacement paths. Skip and explain missing or invalid sources or instructions.
4. Validate format and supported template markers. Verify managed files have `managed-by: tanaab/canon`, expected `source` and installed `version`. Leave starters repository-owned without management metadata.
5. Show changes and any local losses. Require explicit approval for setup and each replacement. Recheck destinations before writing. Skip and report changed paths. Verify results. On decline, use existing setup and report blocked checks.

<!-- /model-template-partial -->

## Update materials

<!-- model-template-partial: skill-update-materials.md.mtpl.txt -->

Use existing files without update prompts. On explicit request, confirm destinations using setup's scope and ownership. A marker or version alone cannot establish management.

For supported starter edits, prefer native dependency commands. Otherwise render on a copy. Propose only necessary changes, preserve local choices, verify approved edits and retain repository ownership.

Refresh only requested managed files. Skip starters and unmanaged files. If any check or render fails, or edits conflict, skip the file unchanged and explain why.

1. Verify local and distributed copies carry `managed-by: tanaab/canon`, matching expected `source` and a `version`. Check the distribution against the installed version. Recover the recorded baseline.
2. Compare baseline, local file and distribution in destination format. Use `$tanaab-render-model-template` to preview each template version with its own inputs and matching partials. Compare finished bodies only. Use finished files directly, even portable guides containing template examples.
3. Merge compatible local edits. Skip unchanged files. Verify before recording the new version.

<!-- /model-template-partial -->

## Related skills

- `$tanaab-guide-advisor` to write a missing primary guide. In `write` mode, offer the handoff and wait for the guide before continuing with the advisor.
