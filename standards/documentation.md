---
id: docs
tags: [docs, readme, changelog, markdown, vitepress, templating, api, standards]
status: needs-review
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Documentation

## Scope

Write documentation that helps readers complete a task or make a decision.

- **Content.** [Reader need](#reader-need-and-placement) determines what to add, where it lives and when to remove it.
- **Presentation.** Use the [documentation style](#documentation-style) and [tools](#documentation-tools) to present the same decision consistently.
- **Accuracy.** Check [compatibility and links](#compatibility-and-links) against what readers can actually use.

These decisions apply to project documentation, templates, examples, code comments and help shown by tools and skills.

## Documentation style

<!-- canon-section: rules -->

Check [which style applies](#local-conventions) before using these defaults.

- **Lead with the reader’s task.** Use familiar words, active verbs, normal sentence capitalization and exact product names. Name the tool performing the action.
- **Make the next step clear.** Use short paragraphs, lists for steps and tables for lookup. Explain the consequence of a failure and the next supported action. Distinguish configured, accepted, executed and verified outcomes.
- **Keep literals exact.** Use backticks for commands, flags, identifiers, paths, package names and version ranges. Preserve code, directives, quotes, link targets, release history and required formats. Use lowercase prose and uppercase proper names in code comments, including JSDoc. Preserve required identifiers and tags.

## Reader need and placement

<!-- canon-section: rules -->

- **Write to fill a gap.** Check existing help, docs, schemas, diagnostics and examples first. Add or move text for an unmet task, decision or concrete mistake. A code change alone needs no new explanation.
- **Put information where readers need it.** Cover installation, configuration, use, recovery and consequential limitations in product docs. Keep implementation invariants with code, scenario rationale with executable examples and temporary debugging and validation history in the pull request.
- **Maintain one source.** Correct the existing explanation or link to it. Preserve navigation when moving content. Keep complete references for lookup and update generated material through its source.

## Documentation tools

<!-- canon-section: inventory -->

| Tool    | Use                                                                                                              | Skills                                                                                           | Guides                                                                                      |
| ------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| Shiki   | Highlight code examples in VitePress pages and interactive demos.                                                | <ul><li>[`$tanaab-vitepress-docs-advisor`](../skills/vitepress-docs-advisor/README.md)</li></ul> | <ul><li>[Build a VitePress site](../guides/docs-vitepress.md)</li></ul>                     |
| JSDoc   | Describe public JavaScript APIs in source comments. Use `jsdoc-to-markdown` when generating Markdown from JSDoc. |                                                                                                  | <ul><li>[Document behavior in code](../guides/docs-code-comments.md#api-comments)</li></ul> |
| TypeDoc | Generate API references from TypeScript exports and comments.                                                    |                                                                                                  | <ul><li>[Write a README](../guides/docs-readme.md#generated-api-references)</li></ul>       |

## Compatibility and links

<!-- canon-section: rules -->

- **Describe supported behavior.** Verify the installed release and project declarations. State a minimum or range when it changes a decision. Preserve pins for reproducibility, release history, audit evidence and versioned portable resources.
- **Check the reader’s path.** Link to maintained upstream guidance. Verify relative links from every supported location, including distributed copies.

## Local conventions

<!-- canon-section: exceptions -->

- **Follow the applicable style.** Explicit user direction takes precedence, followed by the target repository’s house style and then this default. Read any voice guide the repository selects.
- **Keep portable guides usable.** Repeat the minimum needed for a standalone task when a link alone would leave the reader without the instructions.
