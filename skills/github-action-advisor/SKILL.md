---
name: tanaab-github-action-advisor
description: Build, review or normalize standalone, catalog and repository-local GitHub Actions, including action.yml or action.yaml, implementation, input tests, caller behavior and release refs.
license: MIT
metadata:
  type: advisor
  org: tanaab
  standard: code
  owner: code
  tags: [code, javascript, typescript, bun]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🦉'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/github-action-advisor
---

<!--
canon-template: skill-advisor.md.txt
canon-partials:
  - skill-packaged-execution.md.txt
  - skill-review-procedure.md.txt
  - skill-normalize-procedure.md.txt
  - skill-guide-links.md.txt
-->

# GitHub Action Advisor

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Workflow

### Locate the guide

For each target, start at its directory and look for `contributors/github-action.md` at each level up to and including the repository root. Use the nearest match. For an explicit adoption or refresh, honor the requested scope. For a new guide, use the repository root unless the request or local conventions identify a component as its home.

During a non-preview `write`, if the selected path is missing or contains a guide without management metadata, check for `portable/github-action.md` in this installed skill. When available, offer to [adopt the guide](#adopt-the-guide) once per destination. Continue with existing guidance if declined. Never seed or refresh from GitHub or unbuilt source.

### Load primary guidance

If the selected `contributors/github-action.md` exists in the target repository, use it as the primary guide. Follow its rules and resource links. Use the bundled guide only when the repository guide is absent.

The bundled guide is [Build a GitHub Action](./guides/github-action.md).

**Read the selected primary guide in full before acting in any mode.** If it is empty or unreadable, report the problem and stop for that target.

### Execute the requested mode

For `write`, follow the primary guide and verify the result. For template-based updates, confirm the selection against the guide before reusing a marker. Preserve markers on unrelated edits. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

## Search criteria

Find `action.yml` or `action.yaml` at the repository root, in catalog directories and under `.github/actions/` within scope. Follow local `uses:` paths and catalog links to catch missing or renamed actions. Skip fixtures, vendored actions and build copies of metadata.

Trace each action's inputs and outputs through its wrapper, scripts, helpers, tests and any build sources and shipped artifacts. Include referenced shared helpers once. Use examples and the adjacent README as evidence of what callers expect. Report missing public READMEs and discrepancies with the implementation. Route README changes to README Advisor. Inspect callers, PR tests and releases for evidence. Limit workflow edits to requested action calls and assertions. Leave job design, triggers, gates and publishing automation to their owners. Correct generated files through their source and build.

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

## Adopt the guide

For an existing guide without management metadata, show the replacement diff, including any local instructions that would be lost. Require explicit approval for that replacement. Skip unreadable files, partial management headers and files managed elsewhere. If declined, continue using the repository guide.

On acceptance, copy this installed skill's complete `portable/github-action.md` unchanged to the selected project’s `contributors/github-action.md`. Before copying, confirm the destination is still missing or matches the approved original. Check that the portable guide carries `managed-by: tanaab/canon`, a Canon `source` path and the installed version. If the file or its metadata is unavailable, skip adoption and explain why. Preserve unrelated content. [Link the adopted guide](#link-contributor-guides).

## Update the guide

Refresh only on request. Use the selected project’s `contributors/github-action.md` as written during ordinary work. Never prompt for updates. If the local guide lacks `managed-by: tanaab/canon`, leave it under repository control. Neither a template marker nor a version establishes management.

Compare the local guide, its recorded baseline and this installed skill's `portable/github-action.md`. Check that both copies carry `managed-by: tanaab/canon`, identify the same source and each have a version. If the baseline or matching portable copy is unavailable, leave the guide unchanged and explain why. Merge compatible local edits. Preserve the file and report unresolved conflicts. Verify the result before recording the new version. [Check the guide links](#link-contributor-guides) after updating the guide or confirming it is current.

## Link contributor guides

Include the proposed document edits in the adoption offer. Check both documents for each guide successfully adopted or explicitly refreshed, even when the guide is already current. Leave them alone on a decline, preview, failed refresh or ordinary use.

1. Start in the directory containing the seeded guide. Walk up through the repository root, looking independently for the nearest `AGENTS.md` and `CONTRIBUTING.md`. Stop searching for each file as soon as you find it. Never cross the repository boundary or bypass an unreadable file. If a file is missing throughout, create it beside the project's `contributors/` directory. Start a new or empty file with `# Agent instructions` or `# Contributing`, respectively.
2. Read the selected documents and this skill's [agent section](./templates/agents-guides.md.txt) and [contributor section](./templates/contributing-guides.md.txt). Use the local guide to describe the task. Resolve links from each document's directory and name the component in shared documents.
3. For **Files**, apply this skill's **Search criteria** to the full scope of the adopted guide, including targets outside the current edit. If the skill has no search criteria, use its declared targets and the guide's scope. Exclude files inspected only for context. Translate the targets and applicable exclusions into globs relative to `CONTRIBUTING.md` using the project's layout. Inspect links and file contents when needed. List exact paths where a glob would overreach.
4. For the contributor source comment, use the guide's `source` path and the exact tag or full commit from its pinned Canon links or verified build revision. Never infer a revision from a development version. If uncertain, keep the local link and report the missing source.
5. Match entries by resolved local path, even under another heading. Update them in place, reuse an equivalent section or add the filled section if missing. Keep one entry per guide and one fallback per section. Preserve local instructions, unrelated entries and file markers. Report conflicts instead of overwriting them.
6. Compare the glob matches with the targets you found. Check for missed targets and unintended matches, including nested exclusions and neighboring components. Refine the patterns and recheck. Verify each link and the agent instruction for the task. Leave matching content unchanged.

## Related skills

- `$tanaab-github-workflow-advisor` for triggers, job structure, permissions and gates.
- `$tanaab-release-author` for release preparation and publication.
- `$tanaab-javascript-advisor` for shared JavaScript or TypeScript conventions and tooling.
- `$tanaab-readme-advisor` to write, review or normalize action READMEs, artwork, catalog pages and companion documents.
