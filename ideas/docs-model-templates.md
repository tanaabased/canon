# Model Templates

Could someone outside Tanaab publish a starter file that Codex and OpenClaw can both use without installing Canon? A project could ship a workflow, config file or README with the choices explained where they matter. The author supplies the decisions a reader needs to make. The model applies them to the target project.

## One plugin, two hosts

Try one portable Agent Plugins bundle with a root `plugin.json` and `skills/render-model-template/SKILL.md`. Both [Codex](https://developers.openai.com/plugins/build/plugins) and [OpenClaw](https://docs.openclaw.ai/plugins/bundles) support that layout. Give the skill one job. Render a requested `.mtpl.txt` file into a new destination or update an existing one while preserving local edits. Keep Canon’s [authoring conventions](../guides/docs-template-authoring.md) separate.

Start with the existing [processing instructions](../templates/template-instructions.md). Keep them embedded so a copied template still works without the plugin. Compare the skill alone with one short hint in the consuming project's instructions.

> When asked to render or update a file from a `.mtpl.txt` template, use `render-model-template`. If unavailable, follow the instructions embedded in the template.

Opening a template to inspect or edit its source should leave the destination alone. [Codex hooks](https://learn.chatgpt.com/docs/hooks) and [OpenClaw hooks](https://docs.openclaw.ai/agent-loop) see tool calls. A shell command can read a template without exposing its filename to the hook. A filename match alone also says nothing about whether the reader wants to render it.

## What would justify a separate project?

Try the same tasks in fresh sessions on both hosts outside Canon. Keep the embedded instructions and try each combination of the skill and the hint, including neither. Include a literal `LICENSE`, a conditional JSON file and a README with a partial that changes the parent. Repeat an update with local edits and a missing partial. Ask for inspection only as a control.

Compare correct outputs, missed and unwanted invocations, instruction text loaded and whether a failed update leaves the original intact. Check the result in its native format. If repeated instructions are the main cost, test a short pointer to one shared copy alongside the templates and measure what breaks when someone copies just one file.

An independent project makes sense if other teams can use the format without Canon and the plugin reliably improves on the embedded instructions. If the hint alone works as well, publish the convention and examples first.
