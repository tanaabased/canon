---
author: pirog
created: 2026-12-25
updated: 2026-12-25
impact: high
tags: [mission, values, review, skill]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Mission review

**🔥 High impact** · By `pirog` · Created 2026-12-25 · Updated 2026-12-25

## Problem

A decision can comply with every standard we’ve adopted and still work against the people we intend to help. The first place to look is Canon itself, before other projects adopt those decisions.

## Proposal

Are we living up to [our mission](../MISSION.md) and [values](../values/)? TEMENOS could use a manually invoked, read-only `tanaab-mission-review` skill to compare what we say, what we decide and what people experience.

[Standards Review](../skills/standards-review/README.md) checks whether our guides, skills and templates follow our decisions. Mission Review could examine the decisions themselves. A guide can follow a standard perfectly and still give us reason to reconsider that standard.

### Choose what to review

- **Target.** Choose a repository (including Canon), product, engagement, company decision or publication. Narrow the review to a revision, directory, file, web page, blog post or social post as needed.
- **Criteria.** Use all adopted values by default, or select specific ones. Include the mission by default once we adopt it. While it’s a draft, label any requested comparison with it as exploratory.
- **Evidence.** Identify the people affected. Trace a claim or decision to its likely consequences and distinguish those from observed outcomes. State what was sampled or unavailable.

Suppose we promise maintainers their weekends back. A shorter issue queue tells us little about the person who now checks the agent’s work. How much time do they spend correcting it? Ask them before claiming success.

### Report what we learned

| Assessment               | What to show                                                                   |
| ------------------------ | ------------------------------------------------------------------------------ |
| ✅ Alignment             | A concrete outcome or choice worth repeating and the principle it serves.      |
| ⚠️ Tension               | A tradeoff that needs human judgment and who bears the cost.                   |
| ❌ Conflict              | Evidence that a decision or outcome directly contradicts an adopted principle. |
| 🔍 Insufficient evidence | What we can’t establish and whose account or what evidence would help.         |

Cite the principle and the evidence together. A missing mention of a value says little about whether we live it. Keep these assessments separate from compliance findings and leave policy changes to the people responsible.

When a decision needs human judgment, include a question like this one. The staffing example is hypothetical.

> ## 💭 VALUE QUESTIONS
>
> ### Who gets a say in the new schedule?
>
> - **Value** · [Human agency](../values/human-agency.md) calls for a real say while a decision is open.
> - **Evidence** · The staffing proposal asks the team for feedback after managers assign the shifts.
> - **Concern** · Workers may have no way to change a shift they can’t cover.
> - **Question** · Which decisions can workers still change, and when could they review a draft?

### First pilots

1. Review Canon’s [standards](../standards/) against the adopted values. For example, [Agents](../standards/agents.md#design) asks us to define what work an agent owns. Do the people whose jobs will change have a say in that decision?
2. Use the [engagement examples](./company-foundations.md#engagements-to-test-the-idea) to review the [agent services proposal](./agent-services.md) against [Workers first](../values/workers-first.md) and [Mutual benefit](../values/mutual-benefit.md). Identify whose time the offer saves and who takes on new work.
3. Compare one public product claim with the experience of people using it. Report any evidence we still need before drawing a conclusion.

## Deliverable

Three evidence-backed pilot reports. Each should separate decisions we can defend from tensions that need a human judgment and claims we cannot yet check.
