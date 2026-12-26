---
standard: work
owner: work
tags: [work, ideas]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write an idea

**STANDARD:** [Work](../standards/work.md)

## Why

An idea gives someone enough context to decide whether a proposal is worth trying. You can capture it before you know which project would own it.

## Steps

1. Look in `ideas/` for the same decision. Extend a matching proposal or link related ideas someone could pursue independently.
2. Use the [idea template](../templates/idea.md.mtpl.txt) for `ideas/<subject>.md`. Keep the folder flat. For a new file, use kebab-case and prefix the subject with the standard ID when one clearly owns it. Preserve existing paths and links during updates.
3. Describe who has the problem, what to try and what someone could inspect afterward. Pick an [impact](#impact) and explain why the work matters in the problem itself. Keep open questions only when the answers could change the decision.
4. Check what already exists. If the proposal has shipped, overlaps another idea or depends on an outdated assumption, cite the evidence and recommend what to keep, combine or retire. Leave the file in place until someone decides.

## Rules

- **Earn the file.** Keep an idea when it captures an opportunity, decision or investigation worth returning to. Fold examples, verification scenarios and implementation details into the proposal they support. Skip ideas that existing tools and ordinary judgment can already handle.
- **Keep it a proposal.** An idea grants no authority to implement, publish or change policy. Once someone chooses to pursue it, link the task in the owning repository. Keep acceptance criteria and delivery status there.
- **Make it easy to find.** Give every idea distinct kebab-case `tags`, usually two to five. Reuse topics from standards and related ideas when they fit. If one standard clearly applies, use its front matter ID for `standard`. Omit it when the idea spans domains or explores a new one. Both fields stay in front matter. Proposals remain outside Standards Review.
- **Credit the original author.** Use the proposer's GitHub username without `@`. For a new idea, confirm the author when unclear. For older files, check the earliest version across renames. Prefer explicit attribution over the person who moved the file. Use `null` for missing historical facts and show `unknown` in the byline.
- **Keep the dates honest.** Use `YYYY-MM-DD`. Preserve creation and set the initial update to the same date. Change `updated` when the substance or impact changes. A formatting fix leaves it alone. Show impact, author and dates under the title, with the username in backticks.
- **Keep what helps the decision.** A paragraph may be enough. Keep examples, measurements and tradeoffs when losing them would force the next reader to redo the investigation. Use subheadings for longer proposals.

### Impact

Choose one rating for the value of doing the work now. Revisit it when the roadmap changes.

- **🔥 High.** Closes a gap in the current work or settles a decision we need to make now. Say what would suffer if we waited.
- **🟡 Medium.** A useful improvement without a pressing dependency. Start here when timing is unclear.
- **🌱 Low.** A longer-term possibility, such as a product waiting for its first customer or a feature outside the current roadmap.

## Examples

For a CLI help proposal, use `standard: code` and `tags: [cli, docs, markdown]`. A proposal about the company's mission might use just `tags: [mission, values]`.

```markdown
# One default, two help pages

**🔥 High impact** · By `pirog` · Created 2026-12-10 · Updated 2026-12-25

## Problem

The CLI says the default port is 8080. The manual still says 3000.

## Proposal

Generate both help and Markdown from the same option definition.

## Deliverable

One command whose default we can change once and see reflected in both places.
```

## Verification

Compare the file with the template. Check the author, dates and rating against the byline. Verify that the tags describe the idea and any standard ID matches its source. Follow the links, including any task that took over the work. Can a reader explain the problem, distinguish the proposal from an adopted decision and tell what a useful first result looks like?

For an update, compare the previous version. Preserve evidence, attribution and unresolved decisions. A second pass with no new information should leave the file unchanged.
