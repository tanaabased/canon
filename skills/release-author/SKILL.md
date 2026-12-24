---
name: tanaab-release-author
description: Check GitHub release readiness or verify the next tag without changes. Prepare a changelog-backed GitHub Release draft and publish only on explicit request.
license: MIT
metadata:
  type: operation
  org: tanaab
  standard: release
  owner: release
  tags: [release, publishing]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🤖'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/release-author
    requires:
      bins: [git, gh]
---

<!--
model-template: skill-operation.md.mtpl.txt
model-template-partials: [skill-packaged-execution.md.mtpl.txt, skill-output.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Release Author

## Modes

| Mode      | Effect                                                    | Instructions        |
| --------- | --------------------------------------------------------- | ------------------- |
| `review`  | Assess readiness or check a proposed tag without changes. | [Review](#review)   |
| `draft`   | Prepare notes and create an unpublished GitHub Release.   | [Draft](#draft)     |
| `publish` | Publish a verified draft only on explicit request.        | [Publish](#publish) |

Use `preview` with `draft` or `publish` to show proposed effects without changing files, refs or GitHub. Treat readiness questions and unclear intent as read-only.

## Target and inputs

Resolve one repository and release, including the package selection where applicable. Accept an explicit target branch or commit, version, GitHub status or notes. Use the host's authorized GitHub tools and verified identity. Invoke `gh` by name with the inherited working directory and environment and select the repository explicitly. Read access grants no write permissions.

## Workflow

### Resolve the release

1. Read [Prepare a GitHub Release](./guides/release-preparation.md) and [Releases](./standards/releases.md) in full. Use the request for intent, the remote branch and release records for current state and the selected revision's workflow for deployment behavior.
2. Follow [Check readiness](./guides/release-preparation.md#check-readiness). [Select the project’s changelog guide](./guides/release-preparation.md#select-the-changelog-guide) at the target revision and read it in full before assessing or revising entries. Repeat selection if the revision changes. For an existing draft, compare its identity, fields and proposed tag with the reviewed result. A matching draft is expected when resuming.
3. In preview, show the proposed tag, status, body, changes and expected deployments, then stop. Otherwise block dependent writes on failed checks, conflicting inputs or missing evidence. Continue independent read-only checks.

### Execute the requested mode

#### Review

Report the assessment and stop. A repository review or green checks on a different revision cannot establish release readiness.

#### Draft

Follow the [preparation steps](./guides/release-preparation.md#steps). If a changelog correction is the only blocker, resolve it within the authorized scope before proceeding. Use the [commit guide](./guides/work-commit-subject.md) for issue-backed commits. Never push unrelated commits or bypass branch protections. If delivery needs separate permission or a merge, show the proposed correction and pause.

Create at most one draft. Verify it and hand off the URL and intended status. Stop unless the user explicitly requested publication.

#### Publish

Require explicit publication authority for this repository and release. For an immediate release, prepare and verify the draft first. For an existing draft, resume from its saved identity. Check the [publication conditions](./guides/release-preparation.md#verification), apply the agreed status when publishing the draft and verify the result. Never invoke downstream publishers separately.

### Pause and resume

Record the repository, branch (if any), reviewed commit, tag, status, verified effects and draft URL when available. Recheck them before resuming. If the target, notes, status or deployment scope changed, reassess and resolve any changed decision before writing. Reuse unchanged approvals.

## Verification

Apply the guide's [verification checks](./guides/release-preparation.md#verification) for the requested result. Check proposals against current remote evidence without writing. After an authorized changelog push, confirm the commit reached the target. Distinguish saved draft, publication and destination results.

## Failure handling

Never retry a denial or change accounts. Report the failed step and relevant error without secrets. After an uncertain write, inspect the target branch, matching drafts, tags and published releases before any retry. Preserve confirmed work. If a draft exists but verification failed, return its URL when known and leave it unpublished. If publication succeeded, report any missing destination separately and never republish to recover it.

## Output

<!-- model-template-partial: skill-output.md.mtpl.txt -->

Return one Markdown card by default or JSON alone on request in any mode. Keep the report separate from the public release notes.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) before formatting. Consult the matching [card example](./examples/cards.md). Replace sample values with current evidence. Include the repository, branch, reviewed revision, tag and status when known. Link verified results only.

Use 🔎 RELEASE READINESS for assessments and 📋 RELEASE PREVIEW for proposals. Show the version rationale, checks, blockers and gaps. In preview include the proposed notes and effects. Use ✅ RELEASE DRAFT or ✅ RELEASE PUBLISHED for a verified result. Show the next step or delivery status. For incomplete operations use ⚠️ RELEASE INCOMPLETE and name confirmed effects and the next safe check. For rejected actions use ❌ RELEASE FAILED and explain recovery.

### JSON

Return one object with all fields below. Use `null` for unknown or inapplicable scalar values and empty arrays for empty lists. Keep known blockers distinct from unavailable evidence.

- `mode` is `review`, `draft` or `publish`. `preview` is a boolean.
- `readiness` is `ready`, `blocked` or `uncertain`. `result` is `assessed`, `proposed`, `drafted`, `published`, `incomplete` or `failed`.
- `repository`, `branch`, `commit`, `baseTag`, `tag`, `rationale`, `notes`, `url` and `next` are strings or null. Include the proposed body in `notes` for previews.
- `intendedStatus` and `publishedStatus` are `latest`, `non-latest`, `prerelease` or null. Leave `publishedStatus` null until verified.
- `checks`, `blockers`, `gaps`, `effects` and `destinations` are arrays of strings. List only confirmed writes in `effects`. Distinguish expected destinations from observed delivery.

<!-- /model-template-partial -->

## Related skills

- `$tanaab-changelog-advisor` for changelog edits independent of a release.
- `$tanaab-github-workflow-advisor` for workflow triggers, jobs and permissions.
- `$tanaab-npm-release-advisor` for npm packaging, trusted publishing and channel configuration.
- `$tanaab-project-review` for repository-wide findings independent of readiness.
