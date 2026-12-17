---
name: tanaab-readme-advisor
description: Write, review or normalize a README for a repository or an individual component. Check navigation, badges and examples against the published interfaces.
license: MIT
metadata:
  type: advisor
  org: tanaab
  standard: docs
  owner: docs
  tags: [docs, readme]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🦉'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/readme-advisor
---

# README Advisor

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Workflow

### Offer guide adoption

During a non-preview `write`, check for `contributors/readme.md` in the target repository. If this path is missing or contains an unmarked guide, check for `portable/readme.md` in this installed skill. When available, offer to [adopt the guide](#adopt-the-guide). Continue with existing guidance if declined. Never seed or refresh from GitHub or unbuilt source.

### Load primary guidance

If `contributors/readme.md` exists in the target repository, use it as the primary guide. If it is empty or unreadable, report the problem and stop for that target. Use the bundled guide only when the repository guide is absent.

The bundled guide is [Write a README](./guides/readme.md).

**Read the selected primary guide in full before acting in any mode.** If you cannot read it, stop for that target.

### Execute the requested mode

For `write`, follow the primary guide and verify the result. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

## Search criteria

Find the requested `README.md` at the repository root or beside a component such as a package, action, tool or skill. For a repository-wide review, include independently usable components and flag missing landing pages. Skip generated copies, vendored files, fixtures and runnable example scenarios. Check each page against its own directory, published interfaces, inventory, artwork and linked documentation. Use the owning repository for shared support and policy links. Limit edits to the requested pages and explicitly scoped companions. Leave site pages, repository policies and generated API references to their owners.

## Review

1. Use the search criteria within the requested scope to find targets and identify missing items. Follow each advisor's workflow to select the primary guide for each target. Read each applicable guide in full once. For direct investigations, follow the stated method.
2. Check the result against the guide's **Why** and **Rules** when present. Use **Examples**, **Violations**, exceptions, caveats and local decisions to interpret them. Check observable requirements in **Steps** without assuming how the author worked.
3. When the guide uses templates, read each applicable template in full. Resolve conditions first. Read only selected includes relative to the original template in the same bundle or revision. Apply the same decisions to their conditions and fills. Report missing or invalid partials and nested includes as coverage gaps. Compare the result with the assembled structure, fixed text and fill instructions. Allow documented variations.
4. Apply the selected guide's **Verification** section when present. Skip duplicate checks and any that would change the target. Compare related targets for duplication, conflicts, gaps and unclear ownership. Preserve distinct behavior when recommending consolidation.
5. Make one more pass from the original scope, even if the first pass found nothing. Look for missed targets and requirements. Challenge each finding against the evidence and any exceptions. Reuse completed checks and drop unsupported findings.
6. Report what you inspected, coverage gaps and checks you couldn't run. Give evidence, impact and a suggested correction for each finding. Separate defects from preferences. Leave the target unchanged.

## Normalize

Run [Review](#review) first. In `preview`, show the proposed corrections and stop. Resolve unclear choices before editing. On each pass, apply only authorized corrections for unresolved findings from the latest review. Do not reapply earlier fixes. Verify the result and repeat the review. Stop when no actionable findings remain, progress stalls or you need a decision, missing resource or further authorization. Report remaining findings and checks you couldn't run.

## Adopt the guide

For an existing unmarked guide, show the replacement diff, including any local instructions that would be lost. Require explicit approval for that replacement. Skip unreadable files, partial management headers and files managed elsewhere. If declined, continue using the repository guide.

On acceptance, copy this installed skill's complete `portable/readme.md` unchanged to the target repository's `contributors/readme.md`. Before copying, confirm the destination is still missing or matches the approved original. Check that the portable guide carries `managed-by: tanaab/canon`, a Canon `source` path and the installed version. If the file or its metadata is unavailable, skip adoption and explain why. Preserve unrelated content. In the target repository, link the guide from `CONTRIBUTING.md` with the source release or commit and add a direct read instruction to `AGENTS.md`. Reuse matching entries and create missing root files as needed.

## Update the guide

Refresh only on request. Use the target repository's `contributors/readme.md` as written during ordinary work. Never prompt for updates. If the local guide lacks `managed-by: tanaab/canon`, leave it under repository control. A version alone doesn't establish management.

Compare the local guide, its recorded baseline and this installed skill's `portable/readme.md`. Check that both copies carry the Canon marker, identify the same source and each have a version. If the baseline or matching portable copy is unavailable, leave the guide unchanged and explain why. Merge compatible local edits. Preserve the file and report unresolved conflicts. Verify the result and its links before recording the new version and updating the source reference in `CONTRIBUTING.md`. Leave an aligned repository untouched.

## Related skills

- `$tanaab-github-action-advisor` when the action implementation or metadata needs a change.
- `$tanaab-vitepress-advisor` for site pages, navigation and configuration.
- `$tanaab-changelog-advisor` for changes to release history.
