---
id: naming
global: true
tags: [naming]
status: complete
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Naming

## Scope

This is how we name things at Tanaab and how we style them.

- **Company.** When to use [Tanaab, TMS or our full name](#company).
- **Namespaces.** Where we use [`tanaab` and `tanaabased`](#namespaces) in package names, repositories and skills.
- **Styles.** How we [capitalize and separate words](#styles) in filenames, commands, comments and messages.

These conventions apply across all our [projects](../definitions/project.md), but only to names and wording we control.

## Company

<!-- canon-section: inventory -->

Use these names when referring to Tanaab. See [Brand](./brand.md) for visual identity and voice.

| Use        | Name                           |
| ---------- | ------------------------------ |
| Acronym    | TMS                            |
| Adjective  | Tanaab-based                   |
| Full name  | Tanaab Maneuvering Systems     |
| Legal name | Tanaab Maneuvering Systems LLC |
| Short name | Tanaab                         |

## Namespaces

<!-- canon-section: rules -->

- **Prefer `tanaab`.** Use it for a new organization ID when available. Fall back to `tanaabased`. Use the existing account’s exact ID on platforms where we already publish.
- **Follow the platform’s syntax.** Use `/` between owner and project, as in `@tanaab/canon` and `tanaabased/canon`. Use `-` for a filename or folder prefix.
- **Go from broad to specific.** Start with the group and narrow it as needed, as in `test:components:watch`. Omit context the container already supplies. The standalone skill folder `tanaab-readme-advisor` becomes `readme-advisor` inside the plugin.

## Styles

<!-- canon-section: inventory -->

Use these defaults for new names and messages. For unlisted names, follow the language or tool’s established convention. If there isn’t one, use kebab-case.

| Use                                       | Style                                                      | Examples                                      |
| ----------------------------------------- | ---------------------------------------------------------- | --------------------------------------------- |
| Agent display name                        | ALL CAPS                                                   | EMORI, SMUTLORD, TEMENOS, PIROG, TANAABOT     |
| CLI flag (long form)                      | kebab-case                                                 | `--dry-run`                                   |
| CLI help heading                          | [`lower w EMPHACASE`](../definitions/lower-w-emphacase.md) | `USAGE`, `OPTIONS`, `ENVIRONMENT VARIABLES`   |
| CLI option description                    | `lower w EMPHACASE`                                        | `--version  shows the CLI version`            |
| Code comment                              | `lower w EMPHACASE`                                        | `// retry ONLY on timeout`                    |
| Commit message                            | `lower w EMPHACASE`                                        | `#42: fix OPENCLAW retry handling`            |
| Component test (subsystem)                | Entry point stem + `.component.spec`                       | `report.component.spec.js`                    |
| Configuration key (e.g. YAML, JSON, TOML) | kebab-case                                                 | `cache-path`, `working-directory`             |
| Database column                           | snake_case                                                 | `issue_number`                                |
| Database index                            | snake_case                                                 | `idx_reply_drafts_input`                      |
| Database table                            | snake_case                                                 | `reply_drafts`                                |
| Debug message                             | `lower w EMPHACASE`                                        | `reading settings from $CODEX_HOME`           |
| Directory                                 | kebab-case                                                 | `readme-advisor/`                             |
| Environment variable                      | SCREAMING_SNAKE_CASE                                       | `TANAAB_DEBUG`                                |
| File                                      | kebab-case                                                 | `pr-release-tests.yml`                        |
| JSDoc                                     | `lower w EMPHACASE`                                        | `@param {string} repo GITHUB repository name` |
| `npm` package                             | kebab-case                                                 | `@tanaab/codex-tools`                         |
| Package script                            | colon-separated kebab-case                                 | `test:unit`, `test:codex-plugin`              |
| Product display name                      | Title Case                                                 | Tanaab Canon                                  |
| Repository                                | kebab-case                                                 | `component-playground`                        |
| Skill display name                        | Title Case                                                 | README Advisor                                |
| Skill ID                                  | kebab-case                                                 | `tanaab-readme-advisor`                       |
| Status message                            | `lower w EMPHACASE`                                        | `installed CODEX tools`                       |
| Test description                          | `lower w EMPHACASE`                                        | `should preserve the GITHUB issue number`     |
| Unit test                                 | Source stem + `.spec`                                      | `merge.spec.ts`                               |
| Vue component                             | PascalCase                                                 | `DisclosurePanel.vue`                         |
| Vue interaction test                      | Component stem + `.test`                                   | `DisclosurePanel.test.ts`                     |

Keep the source stem’s casing. Use the suite’s language extension and retain meaningful runner qualifiers, as in `permissions.os.component.spec.ts`.

In `lower w EMPHACASE`, CLI headings receive emphasis. Keep the command and its arguments intact, as in `USAGE: my-cli [options]`. Preserve commit trailers, structured output and quoted messages.

## Rules

<!-- canon-section: rules -->

- **Check who owns the choice.** Preserve external schema keys, user-defined identifiers and any spelling a caller or integration depends on.
- **Prefer one word.** Use the shortest name that makes the responsibility clear. Add words when they distinguish it from something else.
- **Name what you store.** Prefer `receipt` over `receipt_json` so the name still fits if the format changes.
- **Call the same thing the same thing.** Use the same identifying words in catalogs, commands and documentation.
- **Prefer exact identifiers.** Use the backticked executable name for command-line tools, even in prose, headings and tables. Write `git` tags, `npm` packages and `bun` scripts. Keep product names when referring to the product itself, as in the Bun runtime or GitHub Actions. Use other identifiers like `$tanaab-project-author` or `loadManifest` when they make the subject easier to find.
- **Trace a rename to its callers.** Check imports, links, generated copies and distributed artifacts. A new display name can keep the same command, package name or plugin ID.

## Exceptions

<!-- canon-section: exceptions -->

- **Match the class or component.** A file named for its primary class or component may use PascalCase, as in `ConfigReader.ts` or `DisclosurePanel.vue`.
- **Respect required spellings.** Preserve product names such as OpenClaw in display text and names required by a host, framework or language, such as `SKILL.md` and PowerShell’s `-Debug`.
- **Protect published names.** Keep existing scopes and public identifiers unless the change includes a compatible migration. Canon’s plugin ID is `tanaab` even though its `npm` package is `@tanaab/canon`.
