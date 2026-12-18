---
id: agents
tags: [agents, codex, openclaw, codex-cloud, automation, voice]
status: in-progress
---

# Agents

## Scope

This standard covers how people and agents work together at Tanaab. It governs which roles we delegate, when an agent works autonomously, whose identity and permissions it uses, and which models, hosts, and infrastructure suit that work.

Pirog uses OpenAI’s Codex as a personal assistant. For autonomous team roles, we use OpenClaw with Agent System and host agents on Mac minis.

## Delegated tools

Preserve the host’s selected identity, workspace and permissions when an agent delegates work to a tool or script. Check access through the requested operation. A successful read establishes only read access. Report a denial through the selected tool. Changing credentials, executables or transports to bypass that denial can cause a different account to act.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Workflow state.** Compare Codex and OpenClaw plugins. Which effects require durable evidence to prevent duplicate writes or lost resources? Prefer the host’s lifecycle where it supports the operation. A missing progress summary alone should never justify another controller.
