---
id: agents
tags: [agents, codex, openclaw, codex-cloud, automation, voice]
status: needs-review
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Agents

## Scope

An agent must preserve the operator’s authority when work crosses tools or hosts.

- **Roles.** Choose a [host](#hosts) for personal assistance or autonomous team work.
- **Delegation.** Check which [tools](#plugin-tools) support the host and whose [permissions](#delegated-tools) apply.
- **Recovery.** Keep [plugin operations](#plugin-runtime-ownership) bound to the original caller, task and destination.

These decisions apply to people delegating work, automation operators and authors of Codex and OpenClaw plugins.

## Hosts

<!-- canon-section: inventory -->

These are the hosts and services we use for agent work.

| Host or service                                                     | Use                                                                                                                            | Skills                                                                                             | Guides                                                                          |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Codex                                                               | Pirog’s personal assistant.                                                                                                    | <ul><li>[`$tanaab-codex-plugin-advisor`](../skills/codex-plugin-advisor/README.md)</li></ul>       | <ul><li>[Build a Codex plugin](../guides/code-codex-plugin.md)</li></ul>        |
| OpenClaw                                                            | Autonomous team roles on Mac minis.                                                                                            | <ul><li>[`$tanaab-openclaw-plugin-advisor`](../skills/openclaw-plugin-advisor/README.md)</li></ul> | <ul><li>[Build an OpenClaw plugin](../guides/code-openclaw-plugin.md)</li></ul> |
| [Agent Box](https://github.com/tanaabased/agentbox#quickstart)      | Set up a host and check its health.                                                                                            |                                                                                                    |                                                                                 |
| [Agent System](https://github.com/tanaabased/openclaw-agent-system) | Bind workspaces, register agents and configure [automations](https://github.com/tanaabased/openclaw-agent-system#automations). |                                                                                                    |                                                                                 |

## Plugin tools

<!-- canon-section: inventory -->

| Tool                                                               | Use                                                                               | Skills                                                                                       | Guides                                                                   |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [`@tanaab/codex-tools`](https://github.com/tanaabased/codex-tools) | Check a Codex plugin’s installed cache against its source and sync it on request. | <ul><li>[`$tanaab-codex-plugin-advisor`](../skills/codex-plugin-advisor/README.md)</li></ul> | <ul><li>[Build a Codex plugin](../guides/code-codex-plugin.md)</li></ul> |

## Delegated tools

<!-- canon-section: rules -->

- **Preserve the selected identity.** Use the host’s selected account, workspace and permissions throughout delegation. Choosing a resource grants no additional access.
- **Check the requested operation.** A successful read establishes only read access. Report a denial through the selected tool. Never switch credentials, executables or transports to bypass it.

## Plugin runtime ownership

<!-- canon-section: rules -->

- **Use host capabilities first.** Prefer supported mechanisms for conversation, scheduling, authorization and lifecycle at the plugin’s installation and trust level. Keep a necessary fallback with the existing owner and explain the missing capability.
- **Keep authority with the host.** The host supplies the verified caller, workspace, task and authority. The model supplies content and choices such as which issue to edit. Reject attempts to supply bound fields before any effect, even if the values match.
- **Preserve the target.** Keep the selected source, revision and destination through queues and recovery. Surface ambiguous choices when native evidence cannot resolve them.
- **Reconcile before retrying.** Check uncertain effects through the original owner. Keep durable state and gates only where they prevent a concrete wrong effect or resource loss.
- **Let authorized work proceed.** A missing progress record cannot establish failure or block otherwise authorized work. Give child tasks verified creation context without waiting for a coordinator to record progress.
