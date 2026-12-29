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

# Check issue dependencies

**STANDARD:** [Work](../standards/work.md)

## Why

A blocker tells the person picking up an issue which result they need before they can proceed. Recording a preferred order as a dependency can leave ready work sitting idle.

## Steps

1. Open each affected issue. Read **Blocked by** and **Blocking** under **Relationships**, including closed issues and prerequisites outside the selected group. Follow all pages. Record each issue by repository and number.
2. For each proposed link, name the result the waiting issue needs from its prerequisite. Check whether a closed prerequisite delivered that result or the need went away. Flag unresolved work even when there are no open blockers.
3. Combine existing links and all proposed links. Starting at each proposed prerequisite, follow **Blocked by** through intermediate issues. If you can reach the waiting issue, the new link would create a cycle. Resolve any missing evidence before adding a link that depends on it.
4. Show what can start now, what must wait and why. Separate existing links from proposed changes. For an inspection or preview, stop here.
5. For each agreed change, recheck the path and add the prerequisite under **Blocked by** on the waiting issue. Verify the result before continuing.

## Rules

- Skip existing links, self-links and redundant links already covered by a dependency path. Flag reversed links and cycles. Never silently reverse or remove a relationship.
- A parent, shared milestone or preferred order alone doesn't establish a prerequisite. A dependency alone doesn't justify assigning the `blocked` label.

## Examples

The export in #18 needs the selection API in #12. Mark #18 as **blocked by** #12. Documentation in #20 can start from the agreed format, so leave it independent.

If #12 already waits for #9 and #9 waits for #18, adding that same link would leave all three waiting. Report the cycle and leave the links alone.

## Verification

Reopen both issues. The waiting issue must list the prerequisite under **Blocked by** and the prerequisite must list the waiting issue under **Blocking**. After an interrupted change, read both sides again before resuming. Report any unverified link separately.

## Related material

- To divide an issue whose parts can proceed independently, see [Split an issue into sub-issues](https://github.com/tanaabased/canon/blob/main/guides/work-task-decomposition.md).
- To plan a shared delivery across dependent issues, see [Plan and create a GitHub milestone](https://github.com/tanaabased/canon/blob/main/guides/work-milestone-authoring.md).
