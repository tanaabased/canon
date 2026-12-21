---
id: agents
tags: [agents, codex, openclaw, codex-cloud, automation, voice]
status: in-progress
---

<!--
canon-template: standard.md.mtpl.txt
canon-partials: []
-->

# Agents

## Scope

This standard covers how people and agents work together at Tanaab. It governs which roles we delegate, when an agent works autonomously, whose identity and permissions it uses, and which models, hosts, and infrastructure suit that work. Plugin authors and automation operators must preserve the same authority when a task crosses hosts.

## Hosts

Pirog uses OpenAI’s Codex as a personal assistant. For autonomous team roles, we use OpenClaw on Mac minis. Use [Agent Box](https://github.com/tanaabased/agentbox#quickstart) for host setup and health checks. Consult [Agent System](https://github.com/tanaabased/openclaw-agent-system) for workspace binding, agent registration and [automations](https://github.com/tanaabased/openclaw-agent-system#automations).

## Plugin tools

<!-- canon-section: inventory -->

| Tool                                                               | Use                                                                               | Skills                                                                                     | Guides                                                                   |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| [`@tanaab/codex-tools`](https://github.com/tanaabased/codex-tools) | Check a Codex plugin’s installed cache against its source and sync it on request. | <ul><li>[$tanaab-codex-plugin-advisor](../skills/codex-plugin-advisor/README.md)</li></ul> | <ul><li>[Build a Codex plugin](../guides/code-codex-plugin.md)</li></ul> |

## Delegated tools

Preserve the host’s selected identity, workspace and permissions when an agent delegates work to a tool or script. Check access through the requested operation. A successful read establishes only read access. Report a denial through the selected tool. Changing credentials, executables or transports to bypass that denial can cause a different account to act.

## Plugin runtime ownership

Codex and OpenClaw plugins must preserve the same execution boundaries. Prefer supported host mechanisms for conversation, scheduling, authorization and lifecycle when they support the plugin’s installation and trust level. Keep a necessary fallback with the existing owner and explain the missing host capability.

- The host supplies the verified caller, workspace, task and authority. Let the model supply content and real choices, such as which issue to edit. Reject attempts to override bound fields before any effect, even when the supplied values match. Update schemas, callers and recovery paths together. Selecting a resource grants no additional access.
- Preserve the selected source, revision and destination through queued work and recovery. Resolve internal identifiers, receipts and concurrency checks in the implementation. When native evidence cannot distinguish candidates, surface the choice or limitation.
- Keep durable workflow state and gates only where they prevent a concrete wrong effect or resource loss. Reconcile uncertain effects through the original owner before retrying. A missing progress record neither proves that an effect failed nor blocks otherwise authorized work. Give child tasks their verified creation context without waiting for a coordinator to record progress.
