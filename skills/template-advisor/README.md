# Template Advisor

Give the advisor a working file or an existing template. It can create a reusable starter, check its instructions or correct a broken condition. To do the work by hand, follow [Write a guided template](./guides/template.md).

## Usage

In Codex or OpenClaw, open the target project and name the file to review.

```text
Use $tanaab-template-advisor to review templates/guide.md.txt for ambiguous fills and incomplete conditions.
```

Expect findings that identify the affected instructions and show how to correct them. Review leaves the files unchanged.

See [supported modes](./SKILL.md#modes).

## From GitHub

Give the agent the source template and a description of the intended output. It can check the directives by hand if it can't run Bun.

```text
Read https://github.com/tanaabased/canon/blob/main/skills/template-advisor/SKILL.md and the linked files needed for this request.
If you can't read them, tell me what's missing.
Follow symlinks to their source files.
Review the attached template. Show what happens when each optional block is omitted. Leave the file unchanged.
```
