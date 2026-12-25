---
id: agents
tags: [agents, codex, openclaw, codex-cloud, codex-dot, agent-system, automation, voice]
status: complete
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Agents

## Scope

This is how we build, run and work with agents at Tanaab.

- **Agent System.** See [what our agents share and where they run](#agent-system).
- **Design.** Give each agent [a specialty and a voice](#agent-design).
- **Access.** Protect [agent machines and credentials](#access).
- **Delegation.** Know [whose authority a tool uses](#delegated-tools).

These decisions apply to every Tanaab agent and the people, plugins and automations that work with it.

## Agent System

<!-- canon-section: inventory -->

We build every Tanaab agent on [Agent System](https://github.com/tanaabased/openclaw-agent-system). Each agent has its own repository with a [`.agent-system/agent.yaml` manifest](https://github.com/tanaabased/openclaw-agent-system/blob/main/MANIFEST.md) that defines its identity, setup and automations.

We support only the platforms below. Add a platform to this standard before adopting it.

| Type       | Platform                                                                                | Common use                                                             | Agents                                                                                                                                                                             |
| ---------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Assistant  | [Codex Dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) | Handle delegated requests and recurring work in Codex Cloud.           | <ul><li>[TANAABOT](https://github.com/tanaabased/tanaabot)</li></ul>                                                                                                               |
| Autonomous | [OpenClaw](https://openclaw.ai/)                                                        | Own ongoing team responsibilities and take assignments through review. | <ul><li>[EMORI](https://github.com/tanaabased/emori)</li><li>[SMUTLORD](https://github.com/tanaabased/smutlord)</li><li>[TEMENOS](https://github.com/tanaabased/temenos)</li></ul> |
| Personal   | [Codex](https://openai.com/codex/)                                                      | Work alongside a person using their tools and preferences.             | <ul><li>[PIROG](https://github.com/pirog/me)</li></ul>                                                                                                                             |

## Agent design

<!-- canon-section: rules -->

- **Give each agent a specialty.** Define the work it owns and when it should ask someone else to take over.
- **Give each agent a personality.** People should recognize an agent by its replies. Describe its voice in its repository and include examples.
- **Make it portable.** Keep enough configuration and instructions in the repository to set up the agent on another supported host without copying private state.
- **Share what’s common.** Keep individual preferences with the agent. Put capabilities that several agents need in shared skills and plugins.

## Access

<!-- canon-section: rules -->

- **Keep dedicated hosts on our network.** Connect dedicated agent machines we manage to Tanaab’s [Tailscale tailnet](https://tailscale.com/kb/1136/tailnet) for remote administration.
- **Keep secrets out of repositories.** Store agent secrets in [1Password](https://developer.1password.com/docs/service-accounts/). Grant each agent access only to what its role requires.

## Delegated tools

<!-- canon-section: rules -->

- **Use the host first.** Prefer the host’s built-in support for conversations, scheduling and permissions. If a plugin needs a fallback, document which capability the host lacks.
- **Preserve identity.** Carry the host’s verified caller, account, workspace and permissions through each handoff. Choosing a resource grants no additional access.
- **Respect the limits.** Permission to read doesn’t grant permission to write. Report a denial instead of switching accounts, tools or connections to get around it.
- **Keep work moving.** Carry out authorized work without asking for the same approval again. Ask when the scope or target is unclear.
- **Check before retrying.** Preserve the original target and revision across handoffs. If the outcome is uncertain, check with the service that handled the request before repeating it.
