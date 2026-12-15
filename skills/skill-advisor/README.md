# Skill Advisor

Write a new skill, review existing skills or correct the problems a review finds. For the manual procedure, see [Write a skill](../../guides/skill-authoring.md).

## Usage

With [Canon installed](../../INSTALLATION.md), try this in a Codex project or OpenClaw chat.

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

An agent that can read GitHub files can try a draft without installing Canon. Give it the source instructions and a task that doesn't require local tools.

```text
Read https://github.com/tanaabased/canon/blob/main/skills/skill-advisor/SKILL.md
and the linked guide and templates. Follow symlinks to their source files.
If anything is inaccessible, tell me what's missing and stop.
Preview a read-only operation that summarizes one GitHub issue.
Show the proposed files without writing them.
```

Reading the source doesn't install the skill or run the validator. To check the files locally, follow [Verification](../../guides/skill-authoring.md#verification).
