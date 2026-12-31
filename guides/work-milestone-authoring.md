---
standard: work
owner: work
tags: [work, issues, planning]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Plan and create a GitHub milestone

**STANDARD:** [Work](../standards/work.md)

## Why

A milestone groups issues in one repository around an outcome or deadline. Plan it before assigning work so you can see what's already delivered, what's missing and which issues can proceed in parallel.

## Steps

If you're only editing the title, description or due date, skip the issue review. Before renaming, check open and closed milestones for the proposed title. Save and verify only the requested changes.

1. **Describe the objective.** Start with an idea or open an existing milestone under **Issues → Milestones**. Give it a short title. Describe the shared objective, scope, exclusions and open questions. Keep acceptance criteria on the issues.
2. **Find the work.** Start with current members and any issues the requester named. If needed, narrow a repository search by feature, label or release and set a result limit. Check issue discussions, related pull requests and the delivered behavior. If you're starting from a group of issues, first explain the outcome they share.
3. **Check coverage.** Match the scope to work already done or tracked. Explain overlaps and propose issues for gaps, including any integration work that needs its own check. If there's a size budget, total known estimates once per proposed issue and flag missing estimates or tradeoffs.
4. [Check issue dependencies](./work-issue-dependencies.md) before recommending an order or changing relationships. Include prerequisites outside the milestone.
5. **Review the plan.** Show the proposed description, changes to membership, dependencies and unresolved decisions. Stop here if you're planning. You can do this before a milestone exists.
6. **Save the agreed changes.** Check open and closed milestones for the same title before choosing **New milestone**. If one already exists, decide whether to edit it or choose a different title. Confirm the saved milestone's number and link before opening any agreed new issues. Use **Milestone** to change each issue's assignment and **Relationships** to record agreed dependencies. Check the result after each change.

## Rules

- Give each issue a reason to belong. Assign only issues in the milestone's repository. A prerequisite can stay outside the milestone. Moving an issue out of another milestone needs an explicit decision. Leave pull requests and unrelated issues alone.
- Preserve existing description details, state and dates outside the requested change. Set or clear a due date only when agreed.
- An open milestone is ready to close when it has at least one issue and none remain open. Count issues only. Report duplicates and work closed as not planned separately from completed work. Both count as closed. Close only on request.

## Examples

### Feature

> **Export selected rows**
>
> People can download just the rows they selected as CSV or JSON. Scheduled exports are out of scope.

CSV already works. Issue #18 adds JSON and needs the selection API from #12. Mark #18 as **blocked by #12**. If checking row order across both formats is separate work, propose an issue for that check.

If #12 closes as `not_planned`, check whether another change supplied the API. If #18 still needs it and you can't confirm it's available, report the gap before recommending that work start.

### Release

For **v2.1**, group the new importer with the compatibility fixes needed to ship it. An unrelated settings redesign can ship later. Keep the release date open until someone sets it.

### Stabilization

For **Reliable offline sync**, include the two bugs that lose queued changes on reconnect. Leave both unblocked. Each bug's regression test should cover the changes it lost.

## Verification

- For a plan, check for gaps in scope and confirm each blocker points from the waiting issue to its prerequisite.
- Before closing, recheck the milestone and its issues. If membership or issue states changed since approval, review the changes first. Confirm the milestone shows **Closed** afterward.
- After saving, reopen the milestone and check the changed fields. For membership or dependency changes, check the affected issues and both sides of each changed relationship. Record anything you couldn't verify separately from what's still missing.

## Related material

- To break a large milestone issue into smaller deliverables, see [Split an issue into sub-issues](https://github.com/tanaabased/canon/blob/main/guides/work-task-decomposition.md).
