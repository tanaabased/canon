---
name: tanaab-javascript-cli-advisor
description: Write, review or normalize JavaScript and TypeScript CLIs built with Bun, including parsers, help, option precedence, package entrypoints and shipped executables.
license: MIT
metadata:
  type: advisor
  org: tanaab
  standard: code
  owner: code
  tags: [code, cli, javascript, typescript, bun]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🦉'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/javascript-cli-advisor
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

# JavaScript CLI Advisor

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Workflow

### Locate the guide

For each target, start at its directory and look for `contributors/javascript-cli.md` at each level up to and including the repository root. Use the nearest match. For an explicit adoption or refresh, honor the requested scope. For a new guide, use the repository root unless the request or local conventions identify a component as its home.

During a non-preview `write`, check for [guide adoption](#adopt-the-guide). For a requested refresh, follow [Update the guide](#update-the-guide). Guide adoption and refresh require the installed portable copy.

### Load primary guidance

If the selected `contributors/javascript-cli.md` exists in the target repository, use it as the primary guide. Follow its rules and resource links. Use the bundled guide only when the repository guide is absent.

The bundled guide is [Build a JavaScript or TypeScript CLI](./guides/javascript-cli.md).

**Read the selected primary guide in full before acting in any mode.** If it is empty or unreadable, report the problem and stop for that target.

Read **Design command-line output** in full when the selected guide links to it. Follow the selected guide’s own links and local decisions. When adapting a starter, consult the [Bun starter notes](./references/bun-cli-template.md). Use the [optional project instructions](./references/repo-agents-lines.md) only when requested.

### Set up supporting files

Check the selected guide’s prerequisites and the **Inventory** rows that apply to the requested target. Follow [Seed materials](#seed-materials) for setup and [Update materials](#update-materials) for requested changes. Keep preview and review read-only.

Use the package that owns the CLI. Respect the existing source language and consumer runtime. Report missing prerequisites and continue independent checks.

### Execute the requested mode

For `write`, follow the primary guide and verify the result. When rendering `.mtpl.txt` files, use `$tanaab-render-model-template` or its workflow from the same source revision. For template-based updates, confirm the selection against the guide before reusing a marker. Preserve markers on unrelated edits. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

## Search criteria

Find command names in `package.json` bin mappings, workspace manifests, documented invocations and executable JavaScript or TypeScript entrypoints. Trace source, imports, build scripts and emitted paths, including both shebangs. Include the parser, defaults, environment handling, help, version, output and tests for each selected command. Exclude ordinary modules and automation scripts without a CLI contract.

Compare the source and shipped entrypoints with their package metadata, supported runtime and examples. Treat generated files as evidence and correct their source. Check for duplicated option logic, overloaded entrypoints, misplaced internals and stale public claims. Preserve aligned behavior. Extract a parser or renderer when it removes conflicting implementations. Split commands only for distinct public interfaces.

Check the command's Leia scenarios and relevant CI against the guide, including artifact selection, setup, shell, retries, stdin and cleanup. Use workflow files as evidence. Leave workflow design, dependencies, generated copies and unrelated code outside repairs.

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

## Adopt the guide

Follow [Seed materials](#seed-materials) using this installed skill's `portable/javascript-cli.md` as the managed source for the selected project's `contributors/javascript-cli.md`. Include the [guide links](#link-contributor-guides) in the offer.

After adoption, [link the guide](#link-contributor-guides).

## Update the guide

Follow [Update materials](#update-materials) using the selected project's `contributors/javascript-cli.md` and this installed skill's `portable/javascript-cli.md`. Retrieve the original portable guide from the recorded Canon release or verified build.

[Check the guide links](#link-contributor-guides) after updating the guide or confirming it is current.

## Link contributor guides

<!-- model-template-partial: skill-guide-links.md.mtpl.txt -->

Show proposed document edits in the adoption offer. Check both documents after each successful adoption or explicit refresh, even for a current guide. Skip declines, previews, failed refreshes and ordinary use.

1. From the guide directory up to the repository root, find the nearest `AGENTS.md` and `CONTRIBUTING.md` independently. Never bypass unreadable files. Create missing documents beside the project's `contributors/` directory. Start new or empty files with `# Agent instructions` or `# Contributing`, respectively.
2. Read both documents. Follow the [agent section](./templates/agents-guides.md.mtpl.txt) and [contributor section](./templates/contributing-guides.md.mtpl.txt) instructions. Describe the task from the local guide. Resolve links relative to each document. Name the component in shared documents.
3. Derive **Applies to** from this skill's **Search criteria** for the guide's full scope, otherwise its declared targets and guide scope. Exclude context-only resources. Make patterns and exclusions relative to the selected `CONTRIBUTING.md`, choosing exact paths when globs overreach. Describe non-file targets in plain language, such as “Commit messages” even for file-backed drafts.
4. Use the guide’s `source` and exact tag or full commit from pinned Canon links or a verified build revision for the contributor source comment. Never guess from a development version. If uncertain, retain the local link and report missing provenance.
5. Match by resolved local path across headings. Update in place, reusing equivalent sections or inserting the filled section. Rename **Files** to **Applies to** in existing guide tables. Keep one entry per guide and one fallback per section. Preserve local instructions, other entries and file markers. Report conflicts without overwriting.
6. Verify links and the agent instruction. Check descriptions or patterns against intended targets, nested exclusions and neighboring components. Correct misses or overreach and recheck. Leave matching content unchanged.

<!-- /model-template-partial -->

## Related skills

- `$tanaab-leia-advisor` for executable Markdown scenarios that exercise the installed product.
- `$tanaab-typescript-function-advisor` for standalone JavaScript or TypeScript helpers.
- `$tanaab-typescript-unit-test-advisor` for isolated helper tests.
- `$tanaab-typescript-module-advisor` for shared module interfaces and dependency direction.
- `$tanaab-shell-cli-advisor` for shell commands, wrappers, argument handling, streams and shell safety.
- `$tanaab-npm-release-advisor` for npm tarballs, distribution tags and trusted publishing.
- `$tanaab-github-workflow-advisor` for workflow structure and repository synchronization.
