---
id: naming
global: true
tags: [naming, terminology, identifiers, filenames]
status: in-progress
---

# Naming

## Scope

Naming covers how people recognize the same thing across products, repositories, commands, and documentation. It covers word choice, casing, and separators where several teams or tools need to agree. Each domain owns the syntax its consumers require. Documentation owns prose style and Coding owns source formatting.

## Files and identifiers

Choose the shortest name that identifies the responsibility to its users. Use kebab-case for project-owned filenames unless the surrounding convention, language or host requires a different spelling. Preserve names such as `SKILL.md`, framework filenames and published entrypoints.

Use the same identifying words across a catalog, command and documentation. Before renaming an identifier, trace its callers, links, generated copies and distributed artifacts. A display name can change independently of a public import or command.
