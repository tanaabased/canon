---
author: pirog
created: 2026-12-21
updated: 2026-12-25
impact: medium
standard: agents
tags: [agent-system, codex, openclaw, onboarding, voice]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Set up an agent

**🟡 Medium impact** · By `pirog` · Created 2026-12-21 · Updated 2026-12-25

## Problem

The host setup docs explain installation. A new team still has to decide which identity, workspace and permissions belong to the role.

## Proposal

A short guide could help a team turn a role into a working agent. Define its responsibilities, identity, workspace and permissions. Use the [host tools](../standards/agents.md#scope) for installation and configuration.

- For local Codex, check the [workspace binding](https://github.com/tanaabased/openclaw-agent-system/blob/main/CODEX.md#workspace-binding) and verify the active identity.
- For Codex Cloud, compare [Tanaabot’s setup](https://github.com/tanaabased/tanaabot/blob/main/CLOUD-SETUP.md) and verify the expected revision and guidance in a fresh task.
- For OpenClaw, compare an existing workspace such as EMORI’s and verify that a chat reaches the registered agent.

For the first conversation, have the agent draft two replies to one question, one for private chat and one for a public issue. Can a reviewer recognize [the agent’s voice](../standards/agents.md#design) in both? Check that the facts and identity agree, the agent stays within its permissions and private details stay private. A [generic skill](../guides/skill-generic-authoring.md) could hold the examples.

## Deliverable

A short onboarding checklist tested on a fresh agent. It should get a maintainer from a role description to a verified first conversation without copying the host manuals.

## Open questions

Which decisions need a shared checklist beyond the tools’ own setup instructions?
