---
author: pirog
created: 2026-12-08
updated: 2026-12-25
impact: high
tags: [mission, values, fit, workers-first]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Company foundations

**🔥 High impact** · By `pirog` · Created 2026-12-08 · Updated 2026-12-25

## Problem

Who do we want to help, what can we offer them and when should we turn down the work? Our [draft mission](../MISSION.md) needs to help us decide what to build first. An engagement that saves a customer money can cost someone else a livelihood.

## Proposal

Test the following pitch with a developer and a small team. Use their feedback and the [engagement examples](#engagements-to-test-the-idea) to refine the mission and see how our [values](../values/) hold up in practice.

### Tanaab in one page

Tanaab helps software developers and small teams put open-source agents to work. We come from digital agency work and from building tools like Lando for the developers beside us. With Agent System, a developer can hand off a task, question the result, and decide what ships. A team can finally tackle work that has sat in its backlog for months.

We want people whose jobs are changing or disappearing to have more say in what they do next. A developer between jobs should be able to learn from our open-source tools and carry that practice into their next role without an employer paying for it. For small teams, we’re exploring [training, managed agents and custom work](./agent-services.md). A volunteer project may have more issues than maintainer hours. A small agency may have a full order book. In both cases the people doing the work should help decide where that extra capacity goes. For a maintainer, that might mean getting a weekend back. For someone waiting on a fix, it might mean finally being able to use the software.

### Fit

[Work](../standards/work.md) covers how we deliver once we’ve said yes. Try these criteria for deciding whether to pursue a client, partnership, product or experiment. If they hold up, consider a Fit standard.

- **Solve a real problem.** Who needs this? What have they tried, and how would helping them serve [our mission](../MISSION.md)?
- **Put workers first.** Ask the people doing the work what they stand to gain or lose and which decisions they can influence.
- **Require mutual benefit.** Accept work only when a good outcome serves the people doing it, the people relying on it and Tanaab. Would we still get paid if we solved the problem for good?
- **Make the smallest worthwhile bet.** What could we try that would change our mind? What would we put on hold to try it?
- **Account for ownership.** Who controls the result, supports it and can take it elsewhere? What happens if we part ways?
- **Know when to stop.** Decide what evidence would make us continue, change course or walk away.

### Which engagements fit?

**Proposed line.** We decline engagements whose business case depends on eliminating people’s jobs, cutting their paid hours, or driving down their pay. This applies to paid onboarding, managed service, and custom work. A voluntary transition requires a real opportunity and a viable choice to decline. Severance alone leaves the question of choice unanswered.

In an engagement, mutual benefit means choosing a result the people doing the work and the customer both value. Fixing a recurring outage can give the client a more reliable service and the on-call team its weekends back. A fee for resolving the underlying problem gives Tanaab a stake in that same outcome. Tandem explored a similar idea in how it structured client engagements. [Tandem’s values](https://handbook.thinktandem.io/manifesto/values.html)

### Engagements to test the idea

These cases are hypothetical. For the maintainer, try one queue for two weeks. If checking the agent’s work still takes all Sunday night, stop before adding a second queue.

| Situation                                                                                                                    | What Tanaab could offer                                                                                                                                                                | What would decide the fit                                                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A nonprofit has a grant to make its application form accessible. Its program manager handles the website alongside casework. | Deliver the form, test it with applicants, and teach the manager to change it before the next grant cycle.                                                                             | Applicants can finish the form and the manager can maintain it within paid hours. Establish who will handle harder repairs once the grant ends.                                                                            |
| A developer between jobs wants experience directing agent-assisted work.                                                     | Publish a free workshop and video that follow one real change from a request through delegation, review, and a release decision. Let the developer keep the setup and show their work. | The developer can spot a plausible but faulty result, explain their decision, and repeat the process on another project.                                                                                                   |
| A small agency lands a launch that overlaps two existing commitments.                                                        | Bring its regular delivery partner into the estimate. Offer tools, pairing, or a bounded piece of the additional work.                                                                 | Ask what the partner would have been paid to do without Tanaab. A new deadline can create extra work. Calling a familiar contractor’s usual allocation “overflow” can conceal lost income. Geography changes neither case. |
| A founding team has money for a prototype and nobody on payroll.                                                             | Help the founders deliver one complete customer interaction and give them the source and operating knowledge.                                                                          | Distinguish an experiment that would otherwise stay on paper from a plan that cancels an accepted offer or an existing contract. Budget for whoever will operate the result.                                               |
| A volunteer-led open-source project such as Lando has more incoming issues than maintainers have evenings to spend on them.  | Let maintainers choose one queue. An agent could attempt to reproduce reported bugs and return a minimal example for review.                                                           | Compare the maintainer time recovered with the time spent correcting agent output. Ask whether the work is unpaid, sponsored, or covered by a contractor before counting it as added capacity.                             |

A paid apprenticeship or a maintainer’s voluntary handoff could fit an engagement that comes to us. Outreach would focus on the broader developer and small-team audiences above.

### Candidate design and implementation principles

**Craftsmanship.** Judge the work where someone actually uses it. For the nonprofit form, that includes an applicant using a keyboard who makes a mistake, recovers, and submits successfully.

**Keep it simple.** Choose an implementation the next person can understand and change. The program manager should be able to update next year’s deadline without commissioning more development. Agent System can help deliver a form that needs no agent to keep running.

## Deliverable

A one-page introduction the readers can explain in their own words, backed by three decisions. Show an offer we’d accept, one we’d decline and one where we’d need to hear from a worker first. For each, identify who benefits, the smallest worthwhile bet and what would make us stop. Use the decisions as pilots for [Mission Review](./mission-review.md).

## Open questions

The hardest open case is work a client would probably have commissioned from a freelancer, but has never promised to anyone. Losing a likely opportunity and losing an established livelihood carry different consequences. The strength of that expectation, the worker’s own account, and the source of the projected savings would change our decision.
