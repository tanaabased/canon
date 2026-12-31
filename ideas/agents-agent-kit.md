---
author: pirog
created: 2026-12-10
updated: 2026-12-30
impact: medium
standard: agents
tags: [agents, tooling, kit]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Agent Kit

**🟡 Medium impact** · By `pirog` · Created 2026-12-10 · Updated 2026-12-30

## Problem

EMORI, SMUTLORD and TEMENOS carry copies of the same maintenance scripts and setup helpers. A fix has to reach each workspace separately.

## Proposal

Start with a collection of opt-in agent skills in Canon’s `skills/` directory, distributed through the existing Canon plugin. Keep shared executable helpers in Canon and expose them through `@tanaab/canon` only when another program needs them. An automation could ship its script and, when an agent needs instructions, the matching prompt. The workspace would choose what to enable, when it runs, and which local settings it uses. Agent System would continue to provide the general runtime for any organization.

EMORI’s [update script](https://github.com/tanaabased/emori/blob/main/scripts/update-agent.sh) calls Agent System Install as one step of Tanaab’s update procedure. Try packaging that procedure first.

## Deliverable

A pilot of the update procedure in two workspaces. Both should receive the same fix through a Canon upgrade, keep their own schedule and identity, and remove their copied scripts. Installing Canon alone should activate no automation.
