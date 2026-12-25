---
id: agents
tags: [agents, codex, openclaw, codex-cloud, codex-dot, agent-system, automation, voice]
status: needs-review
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
- **Design.** Give each agent [an identity, a specialty and a voice](#agent-design).

These decisions apply to every Tanaab agent and the people, plugins and automations that work with it.

## Agent System

<!-- canon-section: inventory -->

We build every Tanaab agent on [Agent System](https://github.com/tanaabased/openclaw-agent-system). Each agent has its own repository with a [`.agent-system/agent.yaml` manifest](https://github.com/tanaabased/openclaw-agent-system/blob/main/MANIFEST.md) that defines its identity, setup and automations.

Agent System [binds managed tools to the active agent](https://github.com/tanaabased/openclaw-agent-system/blob/main/CLI.md#trust-boundary). It uses the host’s verified identity and configured access. An agent can’t switch identities by naming another agent in a tool call or working in its repository.

[Security](./security.md#access) governs what the agent may do with that access. Carry the approved account, actions and limits through handoffs. Ask if the target is unclear or the work needs broader access.

We support only the platforms below. Add a platform to this standard before adopting it.

| Type       | Platform                                                                                | Common use                                                             | Agents                                                                                                                                                                             |
| ---------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Assistant  | [Codex Dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) | Handle delegated requests and recurring work in Codex Cloud.           | <ul><li>[TANAABOT](https://github.com/tanaabased/tanaabot)</li></ul>                                                                                                               |
| Autonomous | [OpenClaw](https://openclaw.ai/)                                                        | Own ongoing team responsibilities and take assignments through review. | <ul><li>[EMORI](https://github.com/tanaabased/emori)</li><li>[SMUTLORD](https://github.com/tanaabased/smutlord)</li><li>[TEMENOS](https://github.com/tanaabased/temenos)</li></ul> |
| Personal   | [Codex](https://openai.com/codex/)                                                      | Work alongside a person using their tools and preferences.             | <ul><li>[PIROG](https://github.com/pirog/me)</li></ul>                                                                                                                             |

## Agent design

<!-- canon-section: rules -->

- **Give each agent an identity.** Give each assistant and autonomous agent its own GitHub account, email address and credentials. Personal agents use their operator’s authorized accounts. Keep the acting agent identifiable even when it works on someone else’s behalf.
- **Give each agent a specialty.** Define the work it owns and when it should ask someone else to take over.
- **Give each agent a personality.** People should recognize an agent by its replies. Describe its voice in its repository and include examples. Follow [Brand](./brand.md#voice) when speaking for Tanaab.
- **Make it portable.** Keep enough configuration and instructions in the repository to set up the agent on another supported host without copying private state.
- **Share what’s common.** Keep individual preferences with the agent. Put capabilities that several agents need in shared [skills](./skills.md) and plugins.
- **Use the host first.** Prefer built-in conversations, scheduling and permissions. Document the gap when a plugin supplies a fallback.
