# GitHub Action Advisor

Use the [GitHub Action guide](./guides/github-action.md) to build an action and check what callers receive. The advisor can change the action and its tests, preview edits or review the contract without writing.

Install the skill to add a contributor guide or request a refresh of a Canon-managed copy. An unmarked guide stays under repository control until you approve its replacement after reviewing the diff. Invoking the skill from GitHub doesn't support either action. Anyone can follow an existing guide through the repository's `CONTRIBUTING.md` or `AGENTS.md` without Canon.

## Usage

In Codex or OpenClaw, point to the action directory and its intended behavior.

```text
Use $tanaab-github-action-advisor to review this action against its committed runtime and local smoke workflow.
```

Expect any differences between the declared contract and what the workflow exercises, with evidence and suggested fixes. Review leaves files unchanged.

See [supported modes](./SKILL.md#modes).

## From GitHub

Give the agent read access to the skill, its guide and templates, and the relevant project files.

```text
Read https://github.com/tanaabased/canon/blob/main/skills/github-action-advisor/SKILL.md and the linked files needed for this request.
If you can't read them, tell me what's missing.
Review the action metadata, entrypoint and smoke workflow. Identify any declared outputs that never reach callers.
```
