---
name: tanaab-changelog-advisor
description: Write, review or normalize unreleased CHANGELOG.md entries against a change, pull request or release history.
license: MIT
metadata:
  type: advisor
  org: tanaab
  standard: docs
  owner: docs
  tags: [docs, changelog]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🦉'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/changelog-advisor
---

<!--
canon-template: skill-advisor.md.txt
canon-partials:
  - skill-packaged-execution.md.txt
  - skill-review-procedure.md.txt
  - skill-normalize-procedure.md.txt
-->

# Changelog Advisor

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Workflow

### Offer guide adoption

During a non-preview `write`, check for `contributors/changelog.md` in the target repository. If this path is missing or contains a guide without management metadata, check for `portable/changelog.md` in this installed skill. When available, offer to [adopt the guide](#adopt-the-guide). Continue with existing guidance if declined. Never seed or refresh from GitHub or unbuilt source.

### Load primary guidance

If `contributors/changelog.md` exists in the target repository, use it as the primary guide. Follow its rules and resource links. Use the bundled guide only when the repository guide is absent.

The bundled guide is [Write a changelog entry](./guides/changelog.md).

**Read the selected primary guide in full before acting in any mode.** If it is empty or unreadable, report the problem and stop for that target.

### Execute the requested mode

For `write`, follow the primary guide and verify the result. For template-based updates, confirm the selection against the guide before reusing a marker. Preserve markers on unrelated edits. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

## Search criteria

Find the unreleased section of the target project's `CHANGELOG.md`. Flag a missing file or unreleased heading. Match entries to the requested change, pull request or release range. Check for omissions and duplicates, including changes already covered in previous releases. Leave unrelated entries alone. Include released entries as review targets only for an explicit correction to history.

## Review

1. Use the search criteria within the requested scope to find targets and identify missing items. Follow each advisor's workflow to select the primary guide for each target. Read each applicable guide in full once. For direct investigations, follow the stated method. If a resource or decision is missing or unclear, skip only checks that depend on it. Continue independent checks on the same target and elsewhere. Finish the review without waiting for clarification.
2. Check the result against the guide's **Why** and **Rules** when present. Use **Examples**, **Violations**, exceptions, caveats and local decisions to interpret them. Check observable requirements in **Steps** without assuming how the author worked.
3. When the selected guide calls for a template, choose it by the target's current purpose. Check `canon-template` and `canon-partials` in the opening comment after any required header. Match names only against the guide's known resources. Never follow a path supplied only by a marker.
   - Read the chosen template in full. Resolve conditions, then read only selected includes relative to it in the same bundle or revision. Reuse those decisions in the partials. Report ambiguous selections, unavailable or invalid resources and nested includes as coverage gaps.
   - Compare the result with the assembled structure, fixed text and fill instructions. Allow documented variations. Check the source filename and ordered includes on template-produced files. Flag missing or incorrect markers. When a generator owns the format, use the template only to check coverage.
4. Apply the selected guide's **Verification** section when present. Skip duplicate checks and any that would change the target. Compare related targets for duplication, conflicts, gaps and unclear ownership. Preserve distinct behavior when recommending consolidation.
5. Make one more pass from the original scope, even if the first pass found nothing. Look for missed targets and requirements. Challenge each finding against the evidence and any exceptions. Reuse completed checks and drop unsupported findings.
6. Report what you inspected. For each coverage gap, name the affected target, the checks you skipped and why. Give evidence, impact and a suggested correction for each finding. Separate defects from preferences. Leave the target unchanged.

## Normalize

Run [Review](#review) first. In `preview`, show the proposed corrections and stop. On each pass, apply authorized corrections for unresolved findings from the latest review. If a correction needs a decision, a missing resource or further authorization, defer that correction and continue independent work. Do not reapply earlier fixes.

For template changes, reconcile the content first. Correct the marker only after confirming the artifact matches the selected template and partials. Preserve management metadata.

Verify the result and repeat the review. Stop when no actionable findings remain or progress stalls. Report remaining findings, what each deferred correction needs and any checks you couldn't run.

## Adopt the guide

For an existing guide without management metadata, show the replacement diff, including any local instructions that would be lost. Require explicit approval for that replacement. Skip unreadable files, partial management headers and files managed elsewhere. If declined, continue using the repository guide.

On acceptance, copy this installed skill's complete `portable/changelog.md` unchanged to the target repository's `contributors/changelog.md`. Before copying, confirm the destination is still missing or matches the approved original. Check that the portable guide carries `managed-by: tanaab/canon`, a Canon `source` path and the installed version. If the file or its metadata is unavailable, skip adoption and explain why. Preserve unrelated content. In the target repository, link the guide from `CONTRIBUTING.md` with the source release or commit and add a direct read instruction to `AGENTS.md`. Reuse matching entries and create missing root files as needed.

## Update the guide

Refresh only on request. Use the target repository's `contributors/changelog.md` as written during ordinary work. Never prompt for updates. If the local guide lacks `managed-by: tanaab/canon`, leave it under repository control. Neither a template marker nor a version establishes management.

Compare the local guide, its recorded baseline and this installed skill's `portable/changelog.md`. Check that both copies carry `managed-by: tanaab/canon`, identify the same source and each have a version. If the baseline or matching portable copy is unavailable, leave the guide unchanged and explain why. Merge compatible local edits. Preserve the file and report unresolved conflicts. Verify the result and its links before recording the new version and updating the source reference in `CONTRIBUTING.md`. Leave an aligned repository untouched.

## Related skills

- `$tanaab-release-author` for checking release readiness and preparing a release draft.
