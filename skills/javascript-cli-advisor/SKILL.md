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
canon-template: skill-advisor.md.mtpl.txt
canon-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-review-procedure.md.mtpl.txt
  - skill-normalize-procedure.md.mtpl.txt
  - skill-seed-materials.md.mtpl.txt
  - skill-update-materials.md.mtpl.txt
  - skill-guide-links.md.mtpl.txt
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

For `write`, follow the primary guide and verify the result. For template-based updates, confirm the selection against the guide before reusing a marker. Preserve markers on unrelated edits. For `review` or `normalize`, follow the corresponding instructions below. In `preview`, show the proposed changes without writing.

## Search criteria

Find command names in `package.json` bin mappings, workspace manifests, documented invocations and executable JavaScript or TypeScript entrypoints. Trace source, imports, build scripts and emitted paths, including both shebangs. Include the parser, defaults, environment handling, help, version, output and tests for each selected command. Exclude ordinary modules and automation scripts without a CLI contract.

Compare the source and shipped entrypoints with their package metadata, supported runtime and examples. Treat generated files as evidence and correct their source. Check for duplicated option logic, overloaded entrypoints, misplaced internals and stale public claims. Preserve aligned behavior. Extract a parser or renderer when it removes conflicting implementations. Split commands only for distinct public interfaces.

Check the command's Leia scenarios and relevant CI against the guide, including artifact selection, setup, shell, retries, stdin and cleanup. Apply the [preferred tool assessment](./old/standards/tool-selection.md#preferred-tool-assessment) to Leia and `run-leia` where applicable. Use workflow files as evidence. Leave workflow design, dependencies, generated copies and unrelated code outside repairs.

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

## Adopt the guide

Follow [Seed materials](#seed-materials) using this installed skill's `portable/javascript-cli.md` as the managed source for the selected project's `contributors/javascript-cli.md`. Include the [guide links](#link-contributor-guides) in the offer.

After adoption, [link the guide](#link-contributor-guides).

## Update the guide

Follow [Update materials](#update-materials) using the selected project's `contributors/javascript-cli.md` and this installed skill's `portable/javascript-cli.md`. Retrieve the original portable guide from the recorded Canon release or verified build.

[Check the guide links](#link-contributor-guides) after updating the guide or confirming it is current.

## Link contributor guides

<!-- canon-partial: skill-guide-links.md.mtpl.txt -->

Include the proposed document edits in the adoption offer. Check both documents for each guide successfully adopted or explicitly refreshed, even when the guide is already current. Leave them alone on a decline, preview, failed refresh or ordinary use.

1. Start in the directory containing the seeded guide. Walk up through the repository root, looking independently for the nearest `AGENTS.md` and `CONTRIBUTING.md`. Stop searching for each file as soon as you find it. Never cross the repository boundary or bypass an unreadable file. If a file is missing throughout, create it beside the project's `contributors/` directory. Start a new or empty file with `# Agent instructions` or `# Contributing`, respectively.
2. Read the selected documents. Follow the instructions in this skill's [agent section](./templates/agents-guides.md.mtpl.txt) and [contributor section](./templates/contributing-guides.md.mtpl.txt). Use the local guide to describe the task. Resolve links from each document's directory and name the component in shared documents.
3. For **Applies to**, use this skill’s **Search criteria** across the full scope of the adopted guide. If absent, use the skill’s declared targets and the guide’s scope. Omit material used only for context. For files, derive relative patterns and exclusions from the project layout. Use exact paths where a glob would overreach. For other targets, name what the guide covers in plain language. For example, use “Commit messages” even when a draft lives in a file.
4. For the contributor source comment, use the guide's `source` path and the exact tag or full commit from its pinned Canon links or verified build revision. Never infer a revision from a development version. If uncertain, keep the local link and report the missing source.
5. Match entries by resolved local path, even under another heading. Update matching entries in place. Reuse an equivalent section or add the filled section if missing. In an existing guide table, rename **Files** to **Applies to**. Keep one entry per guide and one fallback per section. Preserve local instructions, unrelated entries and file markers. Report conflicts instead of overwriting them.
6. Check the description or glob matches against the intended targets. For files, check nested exclusions and neighboring components. Correct missed or unintended matches and recheck. Verify each link and the agent instruction for the task. Leave matching content unchanged.

<!-- /canon-partial -->

## Related skills

- `$tanaab-leia-advisor` for executable Markdown scenarios that exercise the installed product.
- `$tanaab-typescript-function-advisor` for standalone JavaScript or TypeScript helpers.
- `$tanaab-typescript-unit-test-advisor` for isolated helper tests.
- `$tanaab-typescript-module-advisor` for shared module interfaces and dependency direction.
- `$tanaab-shell-cli-advisor` for changing Bash and PowerShell commands, wrappers, argument handling, streams, and shell safety.
- `$tanaab-npm-release-advisor` for npm tarballs, distribution tags and trusted publishing.
- `$tanaab-github-workflow-advisor` for workflow structure and repository synchronization.
