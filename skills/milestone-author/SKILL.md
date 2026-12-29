---
name: tanaab-milestone-author
description: Inspect, plan or update one GitHub milestone, including issue coverage, assignments and blocking relationships. Plan from an idea before a milestone exists.
license: MIT
metadata:
  type: operation
  org: tanaab
  standard: work
  owner: work
  tags: [work, issues, planning]
  status: complete
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🤖'
    homepage: 'https://github.com/tanaabased/canon/tree/main/skills/milestone-author'
---

<!--
model-template: skill-operation.md.mtpl.txt
model-template-partials: [skill-packaged-execution.md.mtpl.txt, skill-output.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Milestone Author

## Modes

| Mode      | Effect                                                                        | Instructions        |
| --------- | ----------------------------------------------------------------------------- | ------------------- |
| `inspect` | Read a milestone, its members and blockers.                                   | [Inspect](#inspect) |
| `plan`    | Recommend scope, issues and dependencies without writing.                     | [Plan](#plan)       |
| `write`   | Create or revise a milestone or change selected assignments and dependencies. | [Write](#write)     |

Use `preview` with `write` to show the exact proposed changes without applying them. Keep proposals and uncertain requests read-only.

## Target and inputs

Use one repository and a proposed outcome or an existing milestone. Accept a milestone URL, repository and milestone number, or repository and exact title. Distinguish issue numbers from milestone numbers. Use the host's authorized GitHub tools and verified identity. Check access for each requested action. When using `gh`, invoke it by name with the inherited environment and working directory. A plan based only on supplied facts must identify what remains unverified.

## Workflow

### Resolve the milestone

1. Read [Plan and create a GitHub milestone](./guides/work-milestone-authoring.md) in full for every mode. Follow it for scope, issue selection, dependencies and verification.
2. For an existing target, confirm its identity on GitHub. Check open and closed milestones for an exact title match before creating, renaming or selecting by title. Resolve conflicting or ambiguous matches. Never infer creation from a failed lookup.
3. Use the request for intent and current GitHub records for state. Treat an issue suggested by Task Author as a proposed outcome. Preserve the source issue, constraints and open questions. Leave its disposition undecided.

### Select the batch

For a request limited to editing an existing milestone's title, description or due date, go straight to [Write](#write) after resolving the milestone. Skip membership and dependency reads, including during preview and verification.

For an existing milestone, read every page of membership, including open and closed issues. Keep pull requests separate. An open milestone is ready to close when you can verify it has at least one issue and all its issues are closed. All closure reasons count. No separate acceptance check is needed.

Before assessing which issues can start, planning work or changing relationships, read [Check issue dependencies](./guides/work-issue-dependencies.md) in full. Apply its checks to the combined batch. If the guide is unavailable, defer dependency decisions. If the tool omits dependencies, use the [issue dependency endpoints](https://docs.github.com/en/rest/issues/issue-dependencies) or report incomplete coverage.

Limit additional candidates to the agreed scope. For membership or dependency changes, list the exact issues and directed links, deduplicate by repository and number and check current assignments.

### Execute the requested mode

#### Inspect

Report the saved fields, membership and what remains. For open issues, identify blockers and what can start. If the milestone is ready to close, ask “Want me to close it?” Stop without writing.

#### Plan

Follow the guide through the proposal. Start from the shared objective and scope even when there's no milestone number. Keep acceptance criteria on issues. Propose an issue for any separate integration check. Show exclusions, gaps, uncertain coverage and proposed dependencies separately from existing relationships. Stop without writing or invoking other skills to make changes.

#### Write

1. Compare the request with current values. Show any moves from other milestones and the direction of each dependency. Check public text for sensitive details. In preview, show the diff and stop, even if the milestone doesn't exist yet.
2. A clear request authorizes its stated effects together. Skip satisfied changes. If a move, relationship change, closure or other effect goes beyond the request, [pause](#pause-and-resume) for that decision. Never delete milestones or edit issue content.
3. Create the requested milestone first or update only the requested fields on the existing milestone. Leave closure until last. Verify the milestone number, URL and saved fields before creating or assigning issues.
4. Leave gaps as proposals unless issue creation was explicitly requested. For authorized new issues, use `$tanaab-task-author` and verify the resulting issue numbers before assignment. If the handoff is unavailable, report the gap and continue independent work.
5. Use verified issue identities for membership and native dependency changes. When using the REST API to add a blocker, pass the prerequisite's issue ID in the body and the waiting issue's number in the path. Verify each effect before relying on it. Report any outstanding work.
6. Close only on explicit request. A yes to the offer covers that milestone alone. Recheck its identity, state and member issues immediately before closing. If membership or issue states changed since the offer, report the difference and pause. Close only if still ready, then verify the saved state.

### Pause and resume

Name the unresolved decision and any changes already made. Recheck the affected records before writing or resuming. If the intended effects changed, show the difference and resolve only the new decision. Don't ask again for unchanged, authorized work.

## Verification

Apply the [guide checks](./guides/work-milestone-authoring.md#verification). For inspection, flag missing pages or relations. For a preview, compare each proposed change with the current target. For writes, read back the saved fields, selected assignments and changed relationships in both directions. Report success only for confirmed results.

## Failure handling

Keep independent findings when evidence is incomplete. Skip changes that depend on an unresolved target or unreadable state. Never retry a denial. After a timeout or partial failure, reconcile against GitHub before resuming only outstanding authorized changes. For an uncertain creation, look up the exact title and compare the saved fields before considering another create. Preserve verified successes.

## Output

<!-- model-template-partial: skill-output.md.mtpl.txt -->

Return one Markdown card in chat by default or JSON alone on request, in any mode. Keep the report separate from public milestone text.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) before formatting. Consult the matching [card example](./examples/cards.md) for layout. Use only current evidence for names, links and results. Use the first matching title exactly. Lead with the milestone title, linked when verified, and the outcome in one sentence. Include a due date when set.

| Outcome                           | Card title              | Include                                                                                             |
| --------------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------- |
| Partial result or uncertain write | ⚠️ MILESTONE INCOMPLETE | Verified results, gaps and the next safe check. Keep known issue rows for an incomplete inspection. |
| Failed operation                  | ❌ MILESTONE FAILED     | What failed, its effect and how to recover.                                                         |
| Inspect                           | 🎯 MILESTONE STATUS     | State, progress and what can start next, or an offer to close when ready.                           |
| Plan                              | 📋 MILESTONE PLAN       | Proposed scope, issues, dependencies and open decisions.                                            |
| Preview                           | 📝 MILESTONE PREVIEW    | Exact proposed changes and confirmation that nothing changed.                                       |
| Created                           | ✅ MILESTONE CREATED    | Every assigned issue in dependency order and the first action to take.                              |
| Updated                           | ✅ MILESTONE UPDATED    | Only the affected issues and verified changes.                                                      |
| No change or pending decision     | 🎯 MILESTONE            | Say when already aligned or name the decision needed.                                               |

**Inspection.** Start with a bold progress line such as **Open · 4 issues · 4 remaining**. Count issues only. Separate completed, duplicate and `not_planned` closures. Report any unknown reason as unknown.

When no issues remain open, summarize counts by closure reason. End with the offer only if the milestone is ready to close.

When work remains, show one row per issue in dependency order.

- **Issue** — Link the issue number and short title.
- **Status** — Use 🟢 Ready, 🔵 In progress, 🔴 Blocked, ⚪ Unverified, ✅ Completed or Closed with the reason. Use the guide's readiness checks even when a prerequisite is closed.
- **Blocked by** — List direct unresolved prerequisites. Use an em dash when clear and “Unknown” when unverified.

End with **Next up** when work remains. Identify the first actionable issue and what it unlocks.

**Plans and writes.** Use a short title alone for proposed issues. Link verified issues by number and short title. Show direct prerequisites without inventing a sequence. Distinguish proposals, issues created by Task Author and existing issues added to the milestone.

- For plans and creation, group issue bullets under H3s such as **Ready now**, **After #12 · in parallel** and **After #18 and #19**. End a plan with a coverage check. Start a creation report with verified assignment and dependency counts.
- For previews, group changes by action, such as **Create**, **Assign** and **Add dependencies**. List each waiting issue and its prerequisites under the relevant action. Call out moves from other milestones and confirm nothing changed.
- For updates, give each affected issue a bullet describing its verified change.

Keep outside blockers visible and pull requests separate. Omit empty groups. If the milestone has no issues, say so and skip the empty table or list.

### JSON

Return one object with all fields required. Use `mode` (`inspect`, `plan` or `write`), `preview` (boolean), `repository` (string or null), `milestone` (URL or null), `status` (`inspected`, `planned`, `previewed`, `aligned`, `created`, `updated`, `partial`, `blocked` or `failed`), `observed`, `proposed`, `verified` and `gaps` (arrays of strings), and `next` (string or null). Use empty arrays for absent items. Keep unverified effects out of `verified`. Put any offer to close in `next`.

<!-- /model-template-partial -->

## Related skills

- To revise an existing issue or split it into sub-issues, use `$tanaab-task-author`.
