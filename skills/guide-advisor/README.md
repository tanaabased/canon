# Guide Advisor

Give the advisor a task to document or a guide to check. It can draft a guide, report gaps or apply agreed corrections. To do the work by hand, follow [Write a Canon guide](./guides/guide.md).

## Usage

In Codex or OpenClaw, open the target project and name the file to review.

```text
Use $tanaab-guide-advisor to review guides/docs-template-authoring.md against the guide template.
```

Expect findings about missing steps, misplaced rules and examples that don't show the promised result. Review leaves the files unchanged.

See [supported modes](./SKILL.md#modes).

## From GitHub

Give the agent the draft and access to the guide, the guide template and the relevant standards. It can compare them by hand if it can't run Bun.

```text
Read https://github.com/tanaabased/canon/blob/main/skills/guide-advisor/SKILL.md and the linked files needed for this request.
If you can't read them, tell me what's missing.
Follow symlinks to their source files.
Review the attached guide against the guide template. Report any missing information. Leave the draft unchanged.
```
