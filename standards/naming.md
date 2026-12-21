---
id: naming
global: true
tags: [naming, terminology, identifiers, filenames]
status: needs-review
---

<!--
canon-template: standard.md.mtpl.txt
canon-partials: []
-->

# Naming

## Scope

Use names people can recognize in a catalog, a command and its documentation.

- **Names.** Check the [conventions for each surface](#names) before choosing an identifier.
- **Renames.** Trace [who uses a name](#files-and-identifiers) and preserve [required spellings](#required-spellings).

This global standard applies wherever a project names a file, package, plugin or public interface.

## Names

<!-- canon-section: inventory -->

Apply these conventions to new names. Check [required spellings](#required-spellings) before changing an existing name.

| Surface             | Use                                                                         | Skills                                                                                                                                                                            | Guides                                                                                                                                             |
| ------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project-owned files | Use kebab-case by default.                                                  | <ul><li>[$tanaab-guide-advisor](../skills/guide-advisor/README.md)</li><li>[$tanaab-template-advisor](../skills/template-advisor/README.md)</li></ul>                             | <ul><li>[Write a Canon guide](../guides/docs-guide-authoring.md)</li><li>[Write a guided template](../guides/docs-template-authoring.md)</li></ul> |
| Public identifiers  | Use the same identifying words across catalogs, commands and documentation. | <ul><li>[$tanaab-skill-advisor](../skills/skill-advisor/README.md)</li><li>[$tanaab-readme-advisor](../skills/readme-advisor/README.md)</li></ul>                                 | <ul><li>[Choose a skill type](../guides/skill-authoring.md)</li><li>[Write a README](../guides/docs-readme.md)</li></ul>                           |
| GitHub repositories | Use the `tanaabased` organization for Tanaab projects.                      | <ul><li>[$tanaab-project-author](../skills/project-author/README.md)</li></ul>                                                                                                    | <ul><li>[Set up a GitHub project repository](../guides/work-project-authoring.md)</li></ul>                                                        |
| npm packages        | Use `@tanaab/<name>` for Tanaab packages. Preserve third-party scopes.      | <ul><li>[$tanaab-npm-release-advisor](../skills/npm-release-advisor/README.md)</li></ul>                                                                                          | <ul><li>[Configure npm releases](../guides/release-npm-package.md)</li></ul>                                                                       |
| Plugin IDs          | Keep installed IDs independent of npm package names.                        | <ul><li>[$tanaab-codex-plugin-advisor](../skills/codex-plugin-advisor/README.md)</li><li>[$tanaab-openclaw-plugin-advisor](../skills/openclaw-plugin-advisor/README.md)</li></ul> | <ul><li>[Build a Codex plugin](../guides/code-codex-plugin.md)</li><li>[Build an OpenClaw plugin](../guides/code-openclaw-plugin.md)</li></ul>     |

## Files and identifiers

<!-- canon-section: rules -->

- **Name the responsibility.** Choose the shortest name that tells users what the thing does.
- **Trace a rename to its callers.** Check imports, links, generated copies and distributed artifacts. Changing a display name need not change a public import or command.

## Required spellings

<!-- canon-section: exceptions -->

- **Preserve established names.** Keep filenames and identifiers required by a host, framework, language or surrounding convention. This includes `SKILL.md` and published entrypoints.
