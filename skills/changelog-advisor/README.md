# Changelog Advisor

Use the [changelog guide](./guides/changelog.md) to write or check unreleased entries against a diff, pull request or commit range. The advisor can edit `CHANGELOG.md` or preview the changes.

Install the skill to add a contributor guide or request a refresh of a Canon-managed copy. An unmarked guide stays under repository control until you approve its replacement after reviewing the diff. Invoking the skill from GitHub doesn't support either action. Anyone can follow an existing guide through the repository's `CONTRIBUTING.md` or `AGENTS.md` without Canon.

## Usage

In Codex or OpenClaw, specify the change or range to inspect.

```text
Use $tanaab-changelog-advisor to preview changelog entries for the changes since the latest release.
```

Expect proposed bullets and a note about any missing history. The preview leaves the file unchanged.

See [supported modes](./SKILL.md#modes).

## From GitHub

Give the agent access to the skill, its guide, the changelog and the changes you want it to check.

```text
Read https://github.com/tanaabased/canon/blob/main/skills/changelog-advisor/SKILL.md and the linked files needed for this request.
If you can't read them, tell me what's missing.
Review the unreleased section against the attached diff. Report missing or inaccurate entries.
```
