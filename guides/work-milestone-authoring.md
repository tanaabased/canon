---
standard: work
owner: work
tags: [work, issues, milestones, planning]
status: needs-review
---

<!--
canon-template: guide.md.mtpl.txt
canon-partials: []
-->

# Plan and create a GitHub milestone

**STANDARD:** [Work](../standards/work.md)

## Why

A milestone groups issues in one repository around an outcome or deadline. Plan it before assigning work so you can see what's already delivered, what's missing and which issues can proceed in parallel.

## Steps

1. **Describe the outcome.** Start with an idea or open an existing milestone under **Issues → Milestones**. Give it a short title. In the description, say what changes for someone, what's in scope and how you'll know it's delivered. Record important exclusions and open questions.
2. **Find the work.** Start with current members and any issues the requester named. If needed, narrow a repository search by feature, label or release and set a result limit. Check issue discussions, related pull requests and the delivered behavior. If you're starting from a group of issues, first explain the outcome they share.
3. **Check coverage.** Match each completion condition to delivered work, an existing issue or a gap. Explain overlaps and uncertain matches. Propose a new issue only for uncovered work. If there's a size budget, total known estimates once per proposed issue and flag missing estimates or tradeoffs.
4. **Check dependencies.** For each current or proposed member, inspect **Blocked by** and **Blocking** under **Relationships**. Include closed prerequisites and those outside the milestone. Record which relationships already exist, which are missing and what can start now. Explain why each proposed prerequisite is necessary.
5. **Review the plan.** Show the proposed description, changes to membership, dependencies and unresolved decisions. Stop here if you're planning. You can do this before a milestone exists.
6. **Save the agreed changes.** Check open and closed milestones for the same title before choosing **New milestone**. If one already exists, decide whether to edit it or choose a different title. Confirm its number and link. On each agreed issue, use **Milestone** to change its assignment and **Relationships** to record agreed dependencies. Check the result after each change.

## Rules

- Give each issue a reason to belong. Assign only issues in the milestone's repository. A prerequisite can stay outside the milestone. Moving an issue out of another milestone needs an explicit decision. Leave pull requests and unrelated issues alone.
- Use **Blocked by** only when one issue cannot proceed without the other. Check for existing paths, reversed relationships and cycles before adding a link. A preferred sequence or a shared release is insufficient. A dependency alone doesn't justify applying the `blocked` label.
- Before calling an issue ready, check why each closed prerequisite was closed. Confirm that the required result exists or the work no longer depends on it. If you can confirm neither, flag the dependency for review even when GitHub shows zero open blockers.
- Preserve existing description details, state and dates outside the requested change. Set or clear a due date only when agreed. Closing every issue doesn't establish that the outcome shipped.

## Examples

### Feature

> **Export selected rows**
>
> People can download just the rows they selected as CSV or JSON. Both formats must preserve the displayed order. Scheduled exports are out of scope.

CSV already works. Issue #18 adds JSON and needs the selection API from #12. Keep #12 and #18, mark #18 as **blocked by #12** and propose a test for row order if neither issue covers it. Leave scheduled exports out.

If #12 closes as `not_planned`, check whether another change supplied the API. If #18 still needs it and you can't confirm it's available, report the gap before recommending that work start.

### Release

For **v2.1**, group the new importer with the compatibility fixes needed to ship it. An unrelated settings redesign can ship later. Keep the release date open until someone sets it.

### Stabilization

For **Reliable offline sync**, include the two bugs that lose queued changes on reconnect. They can be fixed independently. Leave both unblocked and verify that reconnecting preserves every queued change.

## Verification

- For a plan, check that every completion condition has evidence or a visible gap and that each blocker points from the waiting issue to its prerequisite.
- After saving, reopen the milestone and compare its fields and members with the agreed changes. Open each affected issue to confirm its assignment and relationships. Record anything you couldn't verify separately from what's still missing.
