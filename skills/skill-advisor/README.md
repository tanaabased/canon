# Skill Advisor

Write a new skill, review existing skills or correct the problems a review finds. To do the work manually, [choose a skill type](./guides/skill-authoring.md) and follow its authoring guide.

## Usage

With [Canon installed](../../docs/installation.md), try this in a Codex project or OpenClaw chat.

```text
Use $tanaab-skill-advisor to review the skills in this repository.
Which ones could trigger for the same request? Leave the files unchanged.
```

The review identifies competing skills, shows the evidence and suggests corrections. To see how those corrections would look before editing, ask for a preview.

```text
Use $tanaab-skill-advisor to preview normalizing the descriptions of the
two overlapping skills. Show the proposed edits without changing files.
```

See [supported modes](./SKILL.md#modes).

## From GitHub

An agent that can read GitHub files can try a draft without installing Canon. Reading the source doesn't run the validator. To check the files locally, follow [Verification for this operation](./guides/skill-operation-authoring.md#verification).

```text
Read https://github.com/tanaabased/canon/blob/main/skills/skill-advisor/SKILL.md and the linked files needed for this request.
If you can't read them, tell me what's missing.
Follow the Types table to the operation guide and its templates.
Follow symlinks to their source files. Stop if any required file is inaccessible.
Preview a read-only operation that summarizes one GitHub issue.
Show the proposed files without writing them.
```
