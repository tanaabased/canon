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
  - skill-seed-materials.md.mtpl.txt
  - skill-update-materials.md.mtpl.txt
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

## Seed materials

<!-- canon-partial: skill-seed-materials.md.mtpl.txt -->

1. Limit setup to what this skill offers. Select only applicable files from the governing **Inventory**. Resolve destinations from the requested directory, otherwise the stated base or the target repository root. Reuse effective local or inherited settings. Leave parent projects outside the selected scope unchanged. Keep guide adoption a separate choice.
2. During a non-preview `write`, group missing files and necessary dependency changes into one offer per scope. Offer replacement of an unmanaged file only at a declared managed destination. Never reseed an existing starter. For missing dependencies, propose only the native command that extends it. Skip unrelated files, managed files and incomplete management headers. Report unreadable paths and leave them alone.
3. Prepare the proposed file from the declared source. Render a guided template using its opening instructions. Keep only the finished body and drop the final `.mtpl.txt` for new files. Copy finished files, including portable guides, unchanged. Keep the existing path for replacements. Skip that file and explain if the source or required instructions are missing or invalid.
4. Validate the rendered format and preserve template markers where supported. For managed files, verify `managed-by: tanaab/canon`, the expected `source` and the installed `version`. Leave starters under repository control without management metadata.
5. Show the proposed changes, including any local content that would be lost. Obtain explicit approval for setup and each replacement. Recheck destinations before writing. Skip and report changed paths. Verify the approved result. If declined, use the existing setup and report any blocked checks.

<!-- /canon-partial -->

## Update materials

<!-- canon-partial: skill-update-materials.md.mtpl.txt -->

Use existing files during ordinary work. Never prompt for updates. On request, use the same base and ownership as setup. Confirm each destination before editing. A template marker or version alone does not establish management.

For a supported, explicitly requested starter edit, prefer a native command for dependency changes. Otherwise render the applicable template on a copy. Propose only the needed changes, preserve local choices and verify the approved edit. Keep the file repository-owned.

For a requested managed refresh, skip starters and unmanaged files.

1. Check the local file and new distribution copy for `managed-by: tanaab/canon`, the same expected `source` and a `version`. Confirm the new copy matches the installed version. Recover the baseline for the recorded version. If any check fails, preserve the file and explain why.
2. Compare the baseline, local file and new copy in their destination format. For guided templates, render both versions with their respective instructions and inputs. If either cannot be rendered, skip that file and explain why. Compare only finished bodies. Use finished files such as portable guides directly, even when they contain template examples.
3. Merge compatible local edits. If changes conflict, leave the affected file untouched and explain what needs a decision. Verify the result before recording the new version. Skip unchanged files.

<!-- /canon-partial -->

## Related skills

- `$tanaab-guide-advisor` to write a missing primary guide. In `write` mode, offer the handoff and wait for the guide before continuing with the advisor.
