---
id: security
global: true
tags: [security, identity, access, secrets, privacy, networking]
status: needs-review
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Security

## Scope

This is how we protect Tanaab’s accounts, infrastructure, software and information.

These decisions apply across Tanaab wherever people, agents or services handle access or information on our behalf.

## Tools

<!-- canon-section: inventory -->

Prefer a platform’s built-in identity and short-lived credentials when available. Use these tools for the purposes below.

| Tool                                                                                  | Use                                                                                                                                                                     |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [1Password](https://developer.1password.com/docs/service-accounts/)                   | Keep long-lived credentials here, including agent secrets. Share only the items each person or service needs.                                                           |
| [GitHub Actions](https://docs.github.com/en/actions/concepts/security/openid-connect) | Use workload identity for trusted publishing. Use [Actions secrets](https://docs.github.com/en/actions/concepts/security/secrets) when a job needs a stored credential. |
| [`ssh`](https://www.openssh.com/)                                                     | Authenticate remote administration and `git` connections.                                                                                                               |
| [Tailscale](https://tailscale.com/kb/1136/tailnet)                                    | Connect dedicated agent machines we manage to our tailnet for remote administration. Prefer private routes for internal services.                                       |

## Access

<!-- canon-section: rules -->

- **Enforce access where the action happens.** Start with the service’s accounts, roles, token scopes and resource protections. Add a narrower check only for a gap the service can’t express. For example, Agent System can [restrict release commands](https://github.com/tanaabased/openclaw-agent-system/blob/main/tools/github/README.md#githubpolicy) when the same GitHub credential also needs to write code.
- **Keep identities distinct.** Use the account authorized for the work. When acting for someone else, preserve who requested the action and which account performed it.
- **Grant the least access needed.** Limit access to the resources, actions and duration the work requires. Remove access when the need ends. Sharing infrastructure gives no one permission to read another person’s or agent’s records.
- **Respect the request.** Permission to read or draft doesn’t authorize sending, publishing or changing records. If access is denied, report it. Never switch accounts, tools or connections to get around a denial.

## Protecting information

<!-- canon-section: rules -->

- **Keep secrets out of code.** Supply credentials at runtime. Keep them out of repositories, packages, examples, logs and reports. We borrow [Twelve-Factor’s separation of configuration and code](https://12factor.net/config). A host credential store can supply a secret directly.
- **Limit exposure.** Share only what the audience needs. Keep unnecessary details private. Assume an outsider knows the exact address or filename and still require authentication and permission to access private resources.
- **Make reporting easy to find.** Publish private reporting instructions in the organization’s [default `SECURITY.md`](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file). Use a repository policy when the reporting route differs or the default doesn’t apply. Verify the route before listing it.
- **Report problems privately.** If a credential leaks or you discover a vulnerability, notify the responsible maintainer through a private channel. Identify what’s affected without repeating the secret. Have the account owner revoke or rotate exposed credentials promptly.
