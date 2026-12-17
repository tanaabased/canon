---
name: tanaab-project-milestone-author
description: Inspect, create or revise one GitHub milestone, including its due date, state and membership for explicitly selected issues.
license: MIT
metadata:
  type: operation
  org: tanaab
  standard: work
  owner: work
  tags: [work, milestones]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🤖'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/project-milestone-author
    requires:
      bins: [bun, gh]
---

<!--
canon-template: skill-operation.md.txt
canon-partials: [skill-packaged-execution.md.txt]
-->

# Project Milestone Author

## Modes

| Mode      | Effect                                                              | Instructions        |
| --------- | ------------------------------------------------------------------- | ------------------- |
| `inspect` | Read one milestone and its current members.                         | [Inspect](#inspect) |
| `write`   | Create or change a milestone, or change selected issue assignments. | [Write](#write)     |

Use `preview` with `write` for a read-only draft. Default to preview for proposals or uncertain intent. Start both modes by [resolving the milestone](#resolve-the-milestone).

## Target and inputs

Require Bun and the authenticated GitHub CLI. Verify the selected identity and repository access. Preserve the inherited working directory, environment and `PATH` for bare `gh`. Check permission to write milestone details or issue assignments separately.

Read the [milestone contract](./references/project-milestone-contract.md) in full. Use one explicit repository for creation or one existing milestone for inspection and revision. Never delete a milestone, infer completion or dates, or edit task content.

## Workflow

### Resolve the milestone

1. Use `OWNER/REPO` only for creation. For existing milestones, take `OWNER/REPO#NUMBER`, a milestone URL or `{"repository":"OWNER/REPO","title":"Exact title"}`. Resolve conflicts with the requester. Never interpret a missing or inaccessible milestone as permission to create one.
2. Run `bun <skill-path>/scripts/project-milestone.js <inspect|draft|apply> --input -` with the relevant command. Send one JSON object via standard input. Use the installed skill directory for `<skill-path>` or the temporary directory when running a copied command.
3. [Inspect](#inspect) before revision. Use current GitHub values for the baseline and the authorized request for intent. Treat Task Decomposer’s `reframe_as_milestone` as background only. Preserve source-task provenance and unresolved questions. Resolve creation versus revision independently and leave the source task unchanged.

### Select the batch

For membership changes, fix the explicit issue numbers before drafting. Check both lists against the contract. Show prior assignments and set `membership.allowMoveFromOtherMilestones` to `true` only for authorized moves. A missing issue, pull request, conflicting selection or unapproved move blocks the batch. Create and verify a new milestone before drafting membership against its number.

### Execute the requested mode

#### Inspect

Run `inspect` with just `{"target":"acme/widgets#4"}`, substituting the actual target. Report the complete milestone and separate issues from pull requests. Stop here for read-only inspection.

#### Write

1. Run `draft` with `target` and exactly one of the following. Use separate drafts and authorizations even when the request covers both.
   - `desired` for milestone fields. For creation, author a title and complete Markdown description. For updates, include only requested fields. Review the full replacement description against the existing text.
   - `membership` for assignments, for example `{"target":"acme/widgets#4","membership":{"add":[8,12]}}`.
2. Check `plannedMutation.before`, `operations` and `expected` against the request. Stop on blockers or publication findings. For `aligned`, report no change. For preview, return the proposed changes without applying them.
3. Review public text for sensitive content. Bind an explicit write request only when it covers the exact target and effects without surprises. Otherwise [pause](#pause-and-resume).
4. Run `apply` with the same request plus `publication`. Set `safetyReviewed: true` only after review. Copy `approvedTarget` and `approvedDigest` exactly from the approved draft's `publication.target` and `publication.digest`. The command rebuilds the plan against fresh GitHub state.

### Pause and resume

Show the exact proposed edits, including complete before and after descriptions when changed, issue moves and the plan digest. Wait for the missing decision without writing. On resume, inspect again and draft from current values. If the target, contents or digest changed, discard the old approval and obtain authorization for the revised plan.

<!-- canon-partial: skill-packaged-execution.md.txt -->

<!-- packaged-execution -->

<!-- /canon-partial -->

## Verification

- Check the returned identity and scope for every command. Confirm read-only results have `mutatesGitHub: false`. A failed membership read is incomplete evidence, even if the milestone itself loaded.
- Require `created` or `updated` with `verification.status` equal to `verified` for a successful write. Check every requested value and selected issue against readback. For creation, inspect by exact title to confirm the new number and URL before linking it.

## Failure handling

Stop on missing tools, access errors, ambiguity, invalid requests, unsafe publication or stale authorization. Read the JSON report even on nonzero exit. Never retry a denial. The command can continue independent issue assignments after a failed write. Match `writes` to the ordered operations and inspect each uncertain result before drafting only the outstanding authorized changes. Reconcile an uncertain creation by exact title before considering another create. Never roll back partial success.

## Output

Return a Markdown card in chat by default. On request, return JSON instead. Keep the report separate from the public description. Include verified effects, remaining uncertainties and the next safe action in either format.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) before formatting. Link only confirmed targets.

- **🎯 MILESTONE** — Title, description, state, due date, issues and pull requests. For an aligned write, say “Already up to date.”
- **📝 MILESTONE PREVIEW** — Target, exact changes, digest, pending decisions and confirmation that nothing changed.
- **✅ MILESTONE UPDATED** or **✅ MILESTONE CREATED** — Verified fields or assignments and the milestone link.
- **⚠️ MILESTONE INCOMPLETE** or **❌ MILESTONE FAILED** — Confirmed changes, blockers, unchecked values and recovery.

### JSON

Return only a JSON object. Require `mode` (`inspect` or `write`), `preview` (boolean), `target` (canonical string or `null` if unresolved), `status` (`inspected`, `aligned`, `approval_required`, `blocked`, `publication_blocked`, `created`, `updated`, `partial` or `failed`), `report` (the command's JSON object, or `null` if unavailable), `gaps` (array of strings) and `next` (string or `null`). Use `blocked` for unmet prerequisites and `failed` for command errors without a report. Preserve the draft status in preview. Redact sensitive values before returning any report.

## Related skills

- `$tanaab-project-milestone-planner` when the caller needs to decide which work belongs in the milestone.
- `$tanaab-task-author` to create or revise an issue separately.
- `$tanaab-task-decomposer` to split oversized tasks.
