---
id: naming
global: true
tags: [naming, terminology, identifiers, filenames]
status: todo
---

# Naming

## Scope

Naming covers how people recognize the same thing across products, repositories, commands, and documentation. It covers word choice, casing, and separators where several teams or tools need to agree. Each domain owns the syntax its consumers require. Documentation owns prose style and Coding owns source formatting.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Shared vocabulary.** Can a reader trace a name from a catalog to the thing they install or invoke? Compare GitHub Workflow Advisor, `tanaab-github-workflow-advisor`, and `github-workflow.md`. Which words carry the identity, and which prefixes or suffixes belong to the host?
- **Casing and separators.** Where would a default such as kebab-case help people predict a path? Compare action directories, guide filenames, and package names. Preserve required spellings such as `SKILL.md`, published identifiers, and product names. Check how a name appears in a commit subject separately from how a user types it.
- **Renames.** Which names are public contracts? Trace a proposed rename through callers, links, generated copies, and release artifacts. A display name can change while a command or import stays stable.
