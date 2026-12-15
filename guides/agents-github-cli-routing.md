---
standard: agents
owner: agents
tags: [agents]
status: needs-review
version: null
---

# Invoke the GitHub CLI as the active agent

**STANDARD:** [Agents](https://github.com/tanaabased/canon/blob/main/standards/agents.md)

## Why

The host can bind a GitHub identity to the current workspace. Invoking its selected CLI keeps that identity and its permissions attached to the operation.

## Rules

- Invoke the executable as the bare command name `gh` so the active `PATH` decides which compatible implementation runs. Do not hardcode, resolve, cache, or invoke an absolute `gh` path.
- Inherit the calling process's environment and current working directory. Do not pass `env` or `cwd` process options, replace `PATH`, or change directories merely to select a GitHub identity or target; a host harness may use `PATH` and the active workspace to bind the responsible agent.
- Select a repository through explicit GitHub CLI arguments such as `--repo OWNER/REPO` or an explicit API endpoint instead of a subprocess working-directory override.
- Preserve ordinary GitHub CLI arguments, stdin, stdout, stderr, and exit status so a compatible host shim remains transparent.
- A host-specific command such as `gh --agent-system` may diagnose routing, but it is not a Canon prerequisite and must not prefix ordinary GitHub calls.
- Check access by running the required operation, not by probing generic authentication status. A successful read does not establish write access. Use an account identity read only when the identity itself is part of the operation.
- Treat host routing, identity, credential, and policy denials as `gh` failures. Surface the original failure and never bypass it with an absolute binary, alternate environment or credentials, or direct GitHub HTTP.

## Applies to

Use these rules whenever a skill or bundled command invokes GitHub CLI.

## Examples

Read issue 42 from an explicit repository while preserving the calling environment.

```sh
gh issue view 42 --repo OWNER/REPO
```

## Verification

Check that the caller passes through the output and exit status of the requested operation, including a host denial.
