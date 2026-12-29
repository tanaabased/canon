---
id: docs
tags: [docs, vitepress, templating, standards]
status: complete
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Documentation

## Scope

This is how we decide what to document at Tanaab, how much to write, where it belongs and how we write it.

- **Coverage.** [What to explain](#what-to-document) and [when to stop](#how-much-to-document).
- **Placement.** [Who needs the answer](#types), [where they’ll look](#organization) and [when to write a separate example](#examples).
- **Voice.** How to adapt our [writing style](#style) to the reader.

These decisions apply to documentation for people and agents who use, build and maintain our software.

## What to document

<!-- canon-section: rules -->

**Start with the interface.** Explain how people and agents use each interface we provide. Existing help, examples and references count toward that coverage.

| Interface     | What readers need to know                                                                |
| ------------- | ---------------------------------------------------------------------------------------- |
| Product       | Who it helps, what problem it solves and how to get the first useful result.             |
| CLI           | How to invoke commands and use their arguments, options and environment variables.       |
| Configuration | Which settings are available, their defaults and which value wins when sources disagree. |
| API           | What callers can pass in, what comes back and which errors or side effects to expect.    |
| Integration   | What access and setup it needs and how to tell it worked.                                |
| Development   | How to set up a checkout, make a change, test it and contribute it.                      |

## How much to document

<!-- canon-section: rules -->

- **Start with a gap.** Name the task, decision or likely mistake that calls for an explanation. If existing help, examples or docs already cover it, leave them alone. A code change by itself is no reason to write more.
- **Stop when the reader can act.** Keep the prerequisites, limitations and recovery steps that affect the outcome. Cut any paragraph the reader could skip without affecting their decision or ability to finish the task.
- **Give each answer one home.** Fix the existing explanation first. Keep short answers inline. When readers need to look up commands or settings independently, link to the reference that covers them.
- **Start with command help.** Show readers how to open help for the installed version. Keep a separate reference for questions the help leaves open.

We’re working toward self-documenting CLIs. The [CLI Kit proposal](../ideas/code-cli-kit.md#self-documenting-commands) describes how a command could supply both terminal help and a published Markdown reference from one source.

## Types

<!-- canon-section: inventory -->

Write for people by default. Use these common cases as a starting point and adapt the style to the reader’s task.

| Type        | Audience                                    | Style                                                 | Where it lives                                                                                                                                                                                                                                                                                                                  |
| ----------- | ------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product     | People evaluating or using the software     | Personable and helpful                                | [READMEs](../guides/docs-readme.md), `docs/`, [documentation sites](../guides/docs-vitepress.md), [changelogs](../guides/docs-changelog.md) and [examples](#examples)                                                                                                                                                           |
| Contributor | People building or maintaining the software | Collegial and practical                               | `CONTRIBUTING.md`, [guides](../guides/docs-guide-authoring.md) in `contributing/` and [standards](../guides/docs-standard-authoring.md)                                                                                                                                                                                         |
| Technical   | Developers working with code and interfaces | Precise and concise                                   | [Code comments](../guides/docs-code-comments.md), [API references](../guides/docs-readme.md#generated-api-references), [CLI help](../guides/code-cli-output.md#help-output), [debug messages](../guides/code-cli-output.md#logging-rules), [commit messages](../guides/work-commit-subject.md) and [worked examples](#examples) |
| Agent       | Agents carrying out a task                  | Explicit about inputs, decisions and expected results | [`AGENTS.md`](../guides/docs-agents-md.md), [`SKILL.md`](../guides/skill-authoring.md) and [model templates](../guides/docs-template-authoring.md)                                                                                                                                                                              |

## Organization

<!-- canon-section: rules -->

- **Start with the README.** Make the root `README.md` the entry point. Keep the first useful example there and link to more detailed instructions.
- **Grow as needed.** Move a standalone procedure or reference into a [companion document](../guides/docs-readme.md#choose-a-companion-type) in `docs/`. Use a [VitePress site](../guides/docs-vitepress-site.md#move-repository-documentation) when readers need several starting points or shared navigation. Preserve links when moving content.
- **Keep instructions close.** Independently usable components can follow the same progression in their own directories. Keep their docs [reachable from the root README](./projects.md#organize-by-capability). Use `AGENTS.md` to point agents to the applicable guides, references and examples.
- **Keep contributor guides together.** Use `contributing/` under the project or component’s documentation source directory. Default to `docs/contributing/`. For VitePress, follow the site’s Markdown source directory. Link the same guides from `CONTRIBUTING.md` and `AGENTS.md`.
- **Prefer Markdown.** Use [GitHub Flavored Markdown](https://github.github.com/gfm/) for repository docs and [Markdown with Vue](https://vitepress.dev/guide/using-vue) for interactive documentation pages.
- **Publish from one source.** Generate readable Markdown for agents from the same pages people read on a documentation site. Link to those pages from [`llms.txt`](../guides/docs-vitepress-site.md#markdown-for-agents).

## Examples

<!-- canon-section: rules -->

- **Keep the common path clear.** If a narrow case needs its own setup or more than one short bullet, put the walkthrough in the owning component’s `examples/` directory. When in doubt, move the detail there.
- **Link from the point of use.** Link to the example from the relevant step or setting. Keep essential warnings before the action, even when the risk is rare.
- **Make it work by hand.** Show the starting conditions, steps, expected result and any cleanup. When the same walkthrough can reliably test the installed product, use a [`leia` scenario](../guides/test-leia-scenario.md) so readers and tests follow the same instructions.

For example, state which configuration source wins in the reference. Link from that rule to a worked example of diagnosing conflicting values across three environments.

## Style

<!-- canon-section: rules -->

Apply [Tanaab’s voice](./brand.md#voice) to the reader’s task.

- **Make it fun.** Give examples some personality. Keep commands, warnings and recovery steps literal.
- **Get to the point.** Lead with what the reader needs to do or decide. Keep implementation constraints with the code and temporary debugging notes in the pull request.
- **Show how it works.** Prefer a working example to a long explanation. Use numbered steps for procedures and tables for lookup.
- **Show the limits.** State prerequisites before the first step that needs them. Pair likely failures with a way to recover.
- **Match the destination.** Follow [Naming](./naming.md#styles) for technical text. For example, write JSDoc comments in [`lower w EMPHACASE`](../definitions/lower-w-emphacase.md). Published prose, including generated API descriptions, follows the page’s voice and sentence case. Keep product names, code, quotes and version pins exact. Put commands, identifiers, paths and versions in backticks.

## Local conventions

<!-- canon-section: exceptions -->

- **Follow the applicable style.** Explicit user direction takes precedence, followed by the target repository’s house style and then this default. Read any voice guide the repository selects.
- **Keep portable guides usable.** Repeat the minimum needed for a standalone task when a link alone would leave the reader without the instructions.
