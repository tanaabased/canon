---
name: tanaab-release-author
description: Set up GitHub releases, check readiness or the next tag, draft release notes and publish a reviewed draft only on explicit request.
license: MIT
metadata:
  type: operation
  org: tanaab
  standard: release
  owner: release
  tags: [release, publishing]
  status: complete
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🤖'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/release-author
    requires:
      bins: [git, gh]
---

<!--
model-template: skill-operation.md.mtpl.txt
model-template-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-seed-materials.md.mtpl.txt
  - skill-update-materials.md.mtpl.txt
  - skill-guide-links.md.mtpl.txt
  - skill-output.md.mtpl.txt
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Release Author

## Modes

| Mode      | Effect                                                    | Instructions        |
| --------- | --------------------------------------------------------- | ------------------- |
| `review`  | Assess readiness or check a proposed tag without changes. | [Review](#review)   |
| `write`   | Set up or update approved release files.                  | [Write](#write)     |
| `draft`   | Prepare notes and create an unpublished GitHub Release.   | [Draft](#draft)     |
| `publish` | Publish a verified draft only on explicit request.        | [Publish](#publish) |

Use `preview` with `write`, `draft` or `publish` to show proposed effects without changing files, refs or GitHub. Treat readiness questions and unclear intent as read-only.

## Target and inputs

Resolve one repository and release, including the package selection where applicable. Accept an explicit target branch or commit, version, GitHub status or notes. Use the host's authorized GitHub tools and verified identity. Invoke `gh` by name with the inherited working directory and environment and select the repository explicitly. Read access grants no write permissions.

## Workflow

### Resolve the release

1. Resolve the requested revision. For `write`, use the selected checkout. For release decisions, use the remote target, its workflows and current GitHub records. At that revision, resolve both release and changelog guides from the repository’s documentation source. Default to `docs/contributing/`. For VitePress, use `contributing/` under the site root or its configured `srcDir`. Look for `releases.md` and `changelog.md` there. If either filename is absent, check that directory for `managed-by: tanaab/canon` and the matching `source` (`guides/release-preparation.md` for releases or `guides/docs-changelog.md` for changelogs). Ask which to use if several match. Check existing links before adding a copy. Read the selected release guide in full. Only if absent, read [Prepare a GitHub Release](./guides/release-preparation.md) in full. Follow the selected guide’s rules and resources. If empty, unreadable or uncertain, pause dependent work.
2. Read [Releases](./standards/releases.md). For projects we control, require a scoped root `package.json` name and version, a shared changelog and repository sync even when there are no registry jobs. For an external or uncertain owner, follow the project’s existing process and ask before adopting Canon defaults. A namespace or write access alone never establishes authority.
3. For release decisions, check readiness using the selected guide. Read the selected changelog guide in full or, only if absent, [Write a changelog entry](./guides/docs-changelog.md). Pause dependent work if that guidance is empty or unreadable. Repeat guide selection if the revision changes. Report omissions, inaccuracies, duplicates and other discrepancies. Offer `$tanaab-changelog-advisor` for changes. Never edit, commit or push the changelog here.
4. In preview, show proposed files or the tag, status, notes and expected deployments, then stop. Block dependent writes on failed checks, conflicting inputs or missing evidence. Report missing setup with an offer to configure it. Continue independent read-only checks.

### Execute the requested mode

#### Review

Report the assessment and stop. A repository review or green checks on a different revision cannot establish release readiness.

#### Write

Use [Seed materials](#seed-materials) for missing files and [Update materials](#update-materials) for requested edits. Verify the result without creating a draft or publishing.

#### Draft

Wait for corrections to reach the target and recheck readiness before drafting. A release request grants no permission to edit the checkout.

Follow the selected guide’s draft procedure. Check for a matching draft before creating one. Verify the saved result and hand off the URL, reviewed commit and intended status. Stop unless the user explicitly requested publication.

#### Publish

Require explicit publication authority for this repository and release. For an immediate release, prepare and verify the draft first. For an existing draft, resume from its saved identity. Recheck the draft, target, status and checks before publishing. Apply the agreed status to that draft and verify the result. Never invoke downstream publishers separately.

### Pause and resume

Record the repository, branch (if any), reviewed commit, tag, status, verified effects and draft URL when available. Recheck them before resuming. If the target, notes, status or deployment scope changed, reassess and resolve any changed decision before writing. Reuse unchanged approvals.

## Seed materials

<!-- model-template-partial: skill-seed-materials.md.mtpl.txt -->

1. Select only **Inventory** rows this skill offers. Resolve from the requested directory, otherwise the stated base or repository root. Reuse local or inherited settings. Leave out-of-scope parents alone. Offer guide adoption separately.
2. Never reseed starters. Prefer native commands for missing dependencies. Compare each relevant starter’s proposed state with its template, even if dependencies are already present. Include only missing configuration required for this setup. Preserve equivalent settings and unrelated local choices.
3. In non-preview `write`, offer missing files, dependencies and required configuration together per scope. Offer unmanaged replacements only at managed destinations. Skip unrelated files, managed copies and incomplete management headers. Report and skip unreadable paths.
4. Use `$tanaab-render-model-template` to preview `.mtpl.txt` results before writing. Copy finished files unchanged. Keep replacement paths. Skip and explain missing or invalid sources or instructions.
5. Check format and supported markers. Managed files need `managed-by: tanaab/canon`, expected `source` and installed `version`. Starters remain repository-owned without management metadata.
6. Show changes and losses. Require explicit approval for setup and each replacement. Recheck paths before writing. Skip and report changed destinations. Verify results. On decline, use existing setup and report blocked checks.

<!-- /model-template-partial -->

Resolve setup files from the repository root using the local guide’s inventory or, if absent, the [bundled inventory](./guides/release-preparation.md#inventory). Preserve equivalent workflows and existing destinations. Offer `publish-repo` and its read-only rehearsal together. Confirm the namespace, version, sync branch and secret name. Add registry jobs only for explicitly selected destinations.

When the project lacks a release guide, separately offer the installed `portable/releases.md` as managed `contributing/releases.md` under the repository’s documentation source with [both inventory updates](#link-contributor-guides). Skip adoption and refresh from unbuilt source. When installation is unavailable or declined, keep using the selected guide.

## Update materials

<!-- model-template-partial: skill-update-materials.md.mtpl.txt -->

Use existing files without prompting. Update only on explicit request within setup’s scope and ownership rules.

**Starters.** For supported edits, prefer native dependency commands. Otherwise render on a copy. Propose minimal changes, preserve local choices and repository ownership, and verify approved edits.

**Managed files.** Skip starters and unmanaged files. A template marker or version alone cannot establish management. On conflict, failed check or failed render, leave that file unchanged and explain why.

1. Require `managed-by: tanaab/canon`, expected `source` and a `version` on both copies. Match the distribution to the installed version. Recover the recorded baseline.
2. Compare baseline, local and distributed bodies in destination format. Preview each template with `$tanaab-render-model-template`, its own inputs and matching partials. Use finished files directly, including guides containing template examples.
3. Skip unchanged files. Merge compatible local edits and verify before recording the new version.

<!-- /model-template-partial -->

Refresh the selected release guide at its existing path. Use the original portable copy from the recorded Canon release or verified build and the installed `portable/releases.md`. [Check the guide links](#link-contributor-guides) after adoption, refresh or confirming a requested refresh is current.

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

## Verification

For setup, validate the manifest and both workflows. Compare preparation, permissions, triggers and destinations. Report a pending PR rehearsal separately. For release operations, apply the selected guide’s verification checks. Distinguish saved draft, publication and each destination’s result.

## Failure handling

Never retry a denial or change accounts. Report the failed step and relevant error without secrets. After an uncertain write, inspect the target branch, matching drafts, tags and published releases before any retry. Preserve confirmed work. If a draft exists but verification failed, return its URL when known and leave it unpublished. If publication succeeded, report any missing destination separately and never republish to recover it.

## Output

<!-- model-template-partial: skill-output.md.mtpl.txt -->

Return one Markdown card. Keep the report separate from the public release notes.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) before formatting. Consult the matching [card example](./examples/cards.md). Replace sample values with current evidence. Include the repository, branch, reviewed revision, tag and status when known. Link verified results only.

Use ✅ RELEASE SETUP for verified files and list deferred setup separately. Use 🔎 RELEASE READINESS for assessments and 📋 RELEASE PREVIEW for proposals. Show the version rationale, checks, blockers and gaps. Preview proposed files for setup or notes and effects for a release. Use ✅ RELEASE DRAFT or ✅ RELEASE PUBLISHED for a verified result. Show the next step or delivery status. For incomplete operations use ⚠️ RELEASE INCOMPLETE and name confirmed effects and the next safe check. For rejected actions use ❌ RELEASE FAILED and explain recovery.

<!-- /model-template-partial -->

## Related skills

- To configure release triggers, jobs, permissions or `sync-tags`, use `$tanaab-github-workflow-advisor`.
- To configure `npm` packaging, trusted publishing and channels, use `$tanaab-npm-release-advisor`.
- To configure ClawHub publication for an OpenClaw plugin, use `$tanaab-clawhub-release-advisor`.
- To choose the rolling tags an action or catalog exposes to callers, use `$tanaab-github-action-advisor`.
- To review the repository beyond release readiness, use `$tanaab-project-review`.
