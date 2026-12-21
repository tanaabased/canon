---
id: docs
tags: [docs, readme, changelog, markdown, vitepress, templating, api, standards]
status: in-progress
---

<!--
canon-template: standard.md.mtpl.txt
canon-partials: []
-->

# Documentation

## Scope

Documentation governs what a reader needs to know, where to put that information, and how we express it. It covers the choice to add, update, or remove a README, guide, reference, or other explanation. A guide, its templates and the help shown by a skill should lead readers to the same instructions.

## Documentation style

Follow explicit user direction, then the target repository's house style, then this default. Apply the same voice across contributors. Read any voice guide the repository selects.

- Lead with what the reader can do or needs to know. Use familiar words, active verbs, normal sentence capitalization and exact product names. Name the tool performing the action.
- Use short paragraphs, lists for steps and tables for lookup. Explain the consequence of a failure and the next supported action. Distinguish configured, accepted, executed and verified outcomes.
- Use backticks for literal commands, flags, identifiers, paths, package names and version ranges. Preserve code, directives, quotes, link targets, release history and required formats. In code comments, including JSDoc and fenced examples, use lowercase prose and uppercase proper names. Preserve literal identifiers and required tags exactly.

## Reader need and placement

Add or move text only for an unmet reader task, decision or concrete mistake. Check existing help, docs, schemas, diagnostics and examples first. Correct inaccurate claims and leave clear passages alone. A code change alone needs no new prose or justification.

Keep installation, configuration, use, recovery and consequential limitations in product documentation. Maintain complete references where readers need lookup. Update generated material through its source. Keep implementation invariants with the code and scenario-specific rationale with the executable example that demonstrates it. Leave temporary debugging and validation history in the pull request.

Give each explanation one maintained home. Prefer a correction, deletion or contextual link to another copy. Preserve navigation when moving content. Repeat the minimum needed for standalone use in a portable guide.

## Documentation tools

<!-- canon-section: inventory -->

| Tool    | Use                                                                                                              | Skills                                                                                         | Guides                                                                                      |
| ------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Shiki   | Highlight code examples in VitePress pages and interactive demos.                                                | <ul><li>[$tanaab-vitepress-docs-advisor](../skills/vitepress-docs-advisor/README.md)</li></ul> | <ul><li>[Build a VitePress site](../guides/docs-vitepress.md)</li></ul>                     |
| JSDoc   | Describe public JavaScript APIs in source comments. Use `jsdoc-to-markdown` when generating Markdown from JSDoc. |                                                                                                | <ul><li>[Document behavior in code](../guides/docs-code-comments.md#api-comments)</li></ul> |
| TypeDoc | Generate API references from TypeScript exports and comments.                                                    |                                                                                                | <ul><li>[Write a README](../guides/docs-readme.md#generated-api-references)</li></ul>       |

## Compatibility and links

Describe the project's actual support commitments. Link to maintained upstream guidance and check that the installed release supports the behavior. Read current versions from project declarations. State a minimum or range when it affects a decision. Preserve pins for reproducibility, release history, audit evidence and versioned portable resources. Check relative links from each supported location.
