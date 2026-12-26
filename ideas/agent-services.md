---
author: pirog
created: 2026-12-08
updated: 2026-12-25
impact: low
tags: [agents, services, training, onboarding, review]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Tanaab agents and services

**🌱 Low impact** · By `pirog` · Created 2026-12-08 · Updated 2026-12-25

## Problem

A team that wants to learn to run an agent needs a different arrangement from one that wants help getting through its backlog. What would each team buy, control and maintain?

## Proposal

The model should feel familiar to a digital agency customer. They can buy training for their own team, reserve capacity from ours each month, or commission work for their organization. The same agent could feature in any of the three. Our proposed workers-first engagement policy applies across them. [Workers-first engagement notes](./company-foundations.md#which-engagements-fit)

### Training and onboarding

We teach developers and teams to use Tanaab’s open-source agents and tools for themselves. Training could cover the whole stack or one job. Optional onboarding helps a team get its first environment running and work through a real task. For example, a maintainer could configure an agent with our help, then independently direct its next review. The customer leaves with a working setup and the skills to run and adapt it.

### Monthly managed service (“rent our team”)

A customer selects agents from Tanaab’s team and buys a monthly level of service. Tanaab runs and maintains the agents. The customer chooses:

- **Responsibilities.** Choose which agents to engage and the jobs they own. An agency might want pull request review, test selection, or both.
- **Capacity.** Specify where, how often, and how deeply the agents should work. A customer can describe its repositories, expected workload, and which changes merit a deeper pass. Tanaab can use those inputs to estimate operating costs and quote a monthly price.
- **Customization.** Start with Tanaab’s personas and Canon guidance. Offer supported adjustments to replies, review procedures, or implementation guidance that we can configure and maintain consistently across customers.
- **Where to work with the agent.** Choose a task tracker, a place for conversation, and who should receive updates.

The quote should make the included work, support, and handling of extra usage clear. Prices and allowances are still open. A service builder could eventually collect these choices once we know which configurations we can deliver repeatably.

#### Where the work happens

GitHub is our preferred starting point for issues and task discussion. OpenClaw provides direct chat with the agent. A service builder should let a team describe three preferences separately.

| Choice                    | Proposed options                                                                                                                                                                                                                                            |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Where does the task live? | Default to GitHub Issues. GitLab Issues and Jira are candidates for teams that already track work there. One tracker owns the assignment and its status.                                                                                                    |
| Where do we discuss it?   | Use the issue thread or talk directly in OpenClaw. Candidate integrations include discussion on a Jira issue or in a linked Slack or Discord thread. A team might keep both task and discussion in Jira, or keep the issue in Jira and discuss it in Slack. |
| Who hears from the agent? | A proposed default is for the person who assigned the task to receive the plan and a place to reply. A team could also opt into a shared activity feed for milestones such as a plan being ready, a decision being needed, or a review finishing.           |

For a first Slack or Discord pilot, try a milestone feed with a link back to the discussion. If teams want to answer the agent there, scope two-way conversation explicitly. For example, a reply that changes a plan should reach the agent working on that issue and the resulting decision should be discoverable from the issue.

Only combinations Tanaab can deliver and maintain should appear as supported selections. Other combinations can appear as requests. A signed professional services engagement could fund a new integration after agreement on the workflow, delivery criteria, and ongoing support. Adding it to the managed menu would be a separate business decision.

#### Keeper of the Flame

Keeper of the Flame is the proposed general reviewer for every pull request. It applies the team’s Canon to the change and explains which standard supports a finding. A team could also select specialist reviewers. For example, Keeper might flag a change to a signup form under the team’s accessibility standard. An accessibility reviewer could examine keyboard navigation, focus, and how errors are announced.

The base service would use Tanaab’s Canon. Teams could also build a handbook they own, on their own or with our help. The monthly service would cover operating Keeper against the team’s approved guidance.

1. Draft the team’s values, definitions and standards in its own words. Trace each proposal to sources such as contributor guides, tests and past reviews. A test framework in one repository shows local practice. Ask the team before making it a company standard.
2. Leave disagreements and missing decisions visible. A team can promise accessible services and still need to choose how to test them.
3. Configure Keeper with the approved material. Replay one pull request with a known violation and one with an accepted exception. Check that Keeper cites the right rule and honors the exception. Give the team both cases to rerun after handbook changes.

### Bespoke professional services

A customer commissions an outcome under an individual scope of work. Tanaab could fully customize existing agents, develop new ones, translate the customer’s policies into skills, or run the resulting team for them. A deployment might need to operate in the customer’s AWS account, reach an intranet, or use its existing secrets vault. The engagement would establish who hosts, updates, and supports it, including any handoff to an in-house operator.

Bring-your-own-model or agent runtime integration also belongs here when it requires engineering. A customer might want its existing Claude Code setup or a self-hosted open-source model. The scope would cover connecting it to the workflow, evaluating it on the responsibilities the agent will own, and agreeing who operates it.

Customer-specific guidance can fit managed service when it goes through the same onboarding, review, and update process we support for other teams. For example, teaching Keeper when the team expects a particular test suite fits that path. Building an adapter so Keeper can run the suite inside a proprietary test harness is bespoke work.

## Deliverable

Three example offers for the same customer problem. Show who operates the agent, what the customer receives and where ongoing support ends.

## Open questions

What would justify delegating spending or risk assessment to an agent? Treat those as experiments until we decide what authority to grant.

How much capacity could we promise each month, and when would a request need its own scope of work?
