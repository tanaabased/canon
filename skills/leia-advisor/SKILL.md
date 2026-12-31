---
name: tanaab-leia-advisor
description: Write, review or normalize runnable Markdown examples for @lando/leia. Check what readers can do with the installed product and what the tests actually prove.
license: MIT
metadata:
  type: advisor
  org: tanaab
  standard: test
  owner: test
  tags: [test]
  status: complete
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🦉'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/leia-advisor
---

<!--
model-template: skill-advisor.md.mtpl.txt
model-template-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-review-procedure.md.mtpl.txt
  - skill-normalize-procedure.md.mtpl.txt
  - skill-seed-materials.md.mtpl.txt
  - skill-update-materials.md.mtpl.txt
  - skill-guide-links.md.mtpl.txt
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Leia Advisor

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Workflow

### Locate the guide

For each target, start at its directory and look for `contributing/leia.md` under each documentation source, from the nearest component up to the repository. If the filename is absent, check that directory for a guide with `managed-by: tanaab/canon` and `source: guides/test-leia-scenario.md`. Ask about multiple matches. Move up only if neither lookup finds a guide.

Default to `docs/contributing/`. For VitePress, use `contributing/` under the site root or its configured `srcDir`. Honor the requested scope. Seed at project scope unless the guide belongs to a component. Check existing links and resolve conflicting locations before adding a copy.

During a non-preview `write`, check for [guide adoption](#adopt-the-guide). For a requested refresh, follow [Update the guide](#update-the-guide). Guide adoption and refresh require the installed portable copy.

### Load primary guidance

Use the selected repository guide as the primary guide. Follow its rules and resource links. Use the bundled guide only when the repository guide is absent.

The bundled guide is [Write a Leia scenario](./guides/leia.md).

**Read the selected primary guide in full before acting in any mode.** If it is empty or unreadable, report the problem and stop for that target.

Read the repository's example instructions and execution restrictions. Inspect commands and helpers before running anything. In review or preview, skip runs that would change the target or host and report what remains unverified.

### Set up supporting files

Check the selected guide’s prerequisites and the **Inventory** rows that apply to the requested target. Follow [Seed materials](#seed-materials) for setup and [Update materials](#update-materials) for requested changes. Keep preview and review read-only.

Use the package that owns the examples. Honor an explicit setup target. If the selected guide has no inventory, skip file setup. Report unavailable requirements and continue independent work.

### Read the example as a user

State the one result a reader came for. Use a short introduction in place of “What belongs here” unless local guidance requires those headings. Keep useful limits and regression context near the step they explain.

For existing scenarios, follow the selected guide’s rework instructions. Start with the `# should` outline and check it against every block and helper. For a suite migration, return the proposed journeys and runner needs to the workflow planner before writing commands. In preview, show paths and representative command blocks. In normalization, write each walkthrough from its reader’s task and observable result. Account for displaced checks and name missing evidence.

### Execute the requested mode

For `write`, follow the primary guide and verify the result. When rendering `.mtpl.txt` files, use `$tanaab-render-model-template` or its workflow from the same source revision. For template-based updates, confirm the selection against the guide before reusing a marker. Preserve markers on unrelated edits. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

Read Testing as usage documentation. Compare the most complicated blocks with the originals. If a split just moves the script, show a simpler version in review or preview. Apply it only in an authorized write or normalization. Keep fixture construction and process bookkeeping outside the walkthrough. Keep the actual command and observable result visible. When a simpler check needs a missing interface or another test, name the gap, retain coverage and leave the example open.

## Search criteria

Start with the requested journey or scenario. Look for `examples/*/README.md` at the root and in relevant packages. Include other Markdown files explicitly selected by the request, Leia scripts or CI. Check executable blocks and runner selection in both directions. Flag missing paths, skipped checks and scenarios that never exercise the promised result.

- Match each promise to evidence and each action or assertion back to the promise, even inside a single `# should` block. For unrelated checks, identify the smallest useful home or existing coverage. Don’t broaden the introduction to make them fit.
- Follow the example by hand from its directory using only documented prerequisites. Flag hidden CI paths, dependencies on earlier shells or scenarios, redundant preflights, brittle log checks and cleanup of disposable state.
- Would you publish each block as usage documentation? When the answer is no, show a simpler command or consumer. If an interface is missing, describe the proposed command’s inputs, result and failure behavior separately. Keep the action and the evidence visible even when setup needs a helper.

Trace the candidate from build or installation to the command the example runs. Compare the public behavior with the assertions and identify which plausible failures would still pass. Check for missing coverage at the installed boundary even when no scenario exists. For a new scenario, start guide lookup at its intended directory.

Limit repairs to scenario Markdown and the fixtures and helpers it owns. Check other consumers before changing shared support. Use product code, package scripts and workflows as evidence. Report defects there separately. Skip ordinary documentation, generated and vendored copies, unit tests and component suites.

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

## Seed materials

<!-- model-template-partial: skill-seed-materials.md.mtpl.txt -->

1. Select only **Inventory** rows this skill offers. Resolve from the requested directory, otherwise the stated base or repository root. Reuse local or inherited settings. Leave out-of-scope parents alone. Offer guide adoption separately.
2. Never reseed starters. Prefer native commands for missing dependencies. Compare each relevant starter’s proposed state with its template, even if dependencies are already present. Include only missing configuration required for this setup. Preserve equivalent settings and unrelated local choices.
3. In non-preview `write`, offer missing files, dependencies and required configuration together per scope. Offer unmanaged replacements only at managed destinations. Skip unrelated files, managed copies and incomplete management headers. Report and skip unreadable paths.
4. Use `$tanaab-render-model-template` to preview `.mtpl.txt` results before writing. Copy finished files unchanged. Keep replacement paths. Skip and explain missing or invalid sources or instructions.
5. Check format and supported markers. Managed files need `managed-by: tanaab/canon`, expected `source` and installed `version`. Starters remain repository-owned without management metadata.
6. Show changes and losses. Require explicit approval for setup and each replacement. Recheck paths before writing. Skip and report changed destinations. Verify results. On decline, use existing setup and report blocked checks.

<!-- /model-template-partial -->

## Update materials

<!-- model-template-partial: skill-update-materials.md.mtpl.txt -->

Use existing files without prompting. Update only on explicit request within setup’s scope and ownership rules.

**Starters.** For supported edits, prefer native dependency commands. Otherwise render on a copy. Propose minimal changes, preserve local choices and repository ownership, and verify approved edits.

**Managed files.** Skip starters and unmanaged files. A template marker or version alone cannot establish management. On conflict, failed check or failed render, leave that file unchanged and explain why.

1. Require `managed-by: tanaab/canon`, expected `source` and a `version` on both copies. Match the distribution to the installed version. Recover the recorded baseline.
2. Compare baseline, local and distributed bodies in destination format. Preview each template with `$tanaab-render-model-template`, its own inputs and matching partials. Use finished files directly, including guides containing template examples.
3. Skip unchanged files. Merge compatible local edits and verify before recording the new version.

<!-- /model-template-partial -->

## Adopt the guide

Follow [Seed materials](#seed-materials) using this installed skill's `portable/leia.md` as the managed source for `contributing/leia.md` under the selected documentation root. Include the [guide links](#link-contributor-guides) in the offer.

After adoption, [link the guide](#link-contributor-guides).

## Update the guide

Follow [Update materials](#update-materials) using the selected repository guide at its existing path and this installed skill's `portable/leia.md`. Retrieve the original portable guide from the recorded Canon release or verified build.

[Check the guide links](#link-contributor-guides) after updating the guide or confirming it is current.

## Link contributor guides

<!-- model-template-partial: skill-guide-links.md.mtpl.txt -->

Include proposed edits in the adoption offer. After adoption or an explicit refresh succeeds, check both documents even if the guide was current. Skip ordinary use, previews, declines and failed refreshes.

1. From the owning project or component, search up to the repository root for the nearest `AGENTS.md` and contributor document independently. At each scope, check for `CONTRIBUTING.md` at its root, in `.github/` and in `docs/`. Check README links for an existing equivalent. If a target is ambiguous or unreadable, report it and pause that update. Create missing files at the owning root as `AGENTS.md` or `CONTRIBUTING.md`. Start new or empty files with `# Agent instructions` or `# Contributing`, respectively.
2. Read both. Follow the [agent](./templates/agents-guides.md.mtpl.txt) and [contributor](./templates/contributing-guides.md.mtpl.txt) templates. Describe the local guide’s task, name the component in shared documents and resolve links from each document.
3. For **Applies to**, use the guide’s full scope from **Search criteria** or, if absent, its declared targets. Exclude context-only resources. Resolve patterns and exclusions relative to `CONTRIBUTING.md`. Use exact paths if globs overreach and plain language for non-file targets such as commit messages.
4. Pin the contributor source comment using the guide’s `source` and exact tag or full commit from pinned Canon links or a verified build. If uncertain, keep the local link and report missing provenance. Never infer it from a development version.
5. Match resolved paths across headings. Reuse equivalent sections or insert missing ones. Update in place. Rename **Files** to **Applies to**. Keep one entry per guide and one fallback per section. Preserve other entries, local instructions and file markers. Report conflicts without overwriting.
6. Verify links and agent instructions. Check coverage against intended targets, nested exclusions and neighboring components. Fix misses or overreach and recheck. Leave matches unchanged.

<!-- /model-template-partial -->

## Related skills

- To test collaborating modules without installing the product, use `$tanaab-typescript-component-test-advisor`.
- To select independent examples by change, use `$tanaab-selective-testing-advisor`.
- To run scenarios in a CI matrix, use `$tanaab-github-workflow-advisor`.
- To link a working example from the product README, use `$tanaab-readme-advisor`.
