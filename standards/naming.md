---
id: naming
global: true
tags: [naming, terminology, identifiers, filenames]
status: in-progress
---

<!--
canon-template: standard.md.mtpl.txt
canon-partials: []
-->

# Naming

## Scope

Readers should be able to find a command, package or file by the name they saw in the docs.

- Files and public identifiers.
- Catalogs, command help and documentation.
- Repositories, packages and installed plugins.

## Names

<!-- canon-section: inventory -->

| Surface             | Use                                                                         | Skills                                                                                                                                                                            | Guides                                                                                                                                             |
| ------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project-owned files | Use kebab-case by default.                                                  | <ul><li>[$tanaab-guide-advisor](../skills/guide-advisor/README.md)</li><li>[$tanaab-template-advisor](../skills/template-advisor/README.md)</li></ul>                             | <ul><li>[Write a Canon guide](../guides/docs-guide-authoring.md)</li><li>[Write a guided template](../guides/docs-template-authoring.md)</li></ul> |
| Public identifiers  | Use the same identifying words across catalogs, commands and documentation. | <ul><li>[$tanaab-skill-advisor](../skills/skill-advisor/README.md)</li><li>[$tanaab-readme-advisor](../skills/readme-advisor/README.md)</li></ul>                                 | <ul><li>[Choose a skill type](../guides/skill-authoring.md)</li><li>[Write a README](../guides/docs-readme.md)</li></ul>                           |
| GitHub repositories | Use the `tanaabased` organization for Tanaab projects.                      | <ul><li>[$tanaab-project-author](../skills/project-author/README.md)</li></ul>                                                                                                    | <ul><li>[Set up a GitHub project repository](../guides/work-project-authoring.md)</li></ul>                                                        |
| npm packages        | Use `@tanaab/<name>` for Tanaab packages. Preserve third-party scopes.      | <ul><li>[$tanaab-npm-release-advisor](../skills/npm-release-advisor/README.md)</li></ul>                                                                                          | <ul><li>[Configure npm releases](../guides/release-npm-package.md)</li></ul>                                                                       |
| Plugin IDs          | Keep installed IDs independent of npm package names.                        | <ul><li>[$tanaab-codex-plugin-advisor](../skills/codex-plugin-advisor/README.md)</li><li>[$tanaab-openclaw-plugin-advisor](../skills/openclaw-plugin-advisor/README.md)</li></ul> | <ul><li>[Build a Codex plugin](../guides/code-codex-plugin.md)</li><li>[Build an OpenClaw plugin](../guides/code-openclaw-plugin.md)</li></ul>     |

## Files and identifiers

<!-- canon-section: rules -->

- Choose the shortest name that identifies the responsibility to its users.
- Trace callers, links, generated copies and distributed artifacts before renaming an identifier. A display name can change independently of a public import or command.

## Required spellings

<!-- canon-section: exceptions -->

- Keep filenames and identifiers required by a host, framework, language or established surrounding convention. Preserve `SKILL.md` and published entrypoints.
