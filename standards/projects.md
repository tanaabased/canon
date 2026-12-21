---
id: project
global: true
tags: [project, layout, ownership, hoisting, discoverability]
status: needs-review
---

<!--
canon-template: standard.md.mtpl.txt
canon-partials: []
-->

# Projects

## Scope

Organize a [project](../definitions/project.md) so people can find everything they need to change a capability.

- **Placement.** Use [ownership](#ownership) to decide what stays local and what belongs in a shared location.
- **Discovery.** [Organize by capability](#organize-by-capability) and give readers a route from the project entrypoint to each part.

This global standard applies to code, tests, documentation, designs and other project materials.

## Ownership

<!-- canon-section: inventory -->

Use these scopes to choose a location. A project needs only the scopes its work calls for.

| Scope              | Use                                                                                                                 | Skills                                                                                               | Guides                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Project            | Keep project-wide work at the root. A single-purpose library can keep its implementation and tests there.           | <ul><li>[$tanaab-typescript-module-advisor](../skills/typescript-module-advisor/README.md)</li></ul> | <ul><li>[Design a TypeScript or JavaScript module](../guides/code-typescript-module.md)</li></ul> |
| Capability         | Keep the files for one capability together. Each action in a catalog can own its implementation, tests and README.  | <ul><li>[$tanaab-github-action-advisor](../skills/github-action-advisor/README.md)</li></ul>         | <ul><li>[Build a GitHub Action](../guides/code-github-action.md)</li></ul>                        |
| Shared resource    | Use the nearest common owner for a shared contract, an integration check or material used by independent consumers. | <ul><li>[$tanaab-skill-advisor](../skills/skill-advisor/README.md)</li></ul>                         | <ul><li>[Package a Canon skill](../guides/skill-packaging.md)</li></ul>                           |
| Project entrypoint | Link to the instructions maintained by each component.                                                              | <ul><li>[$tanaab-readme-advisor](../skills/readme-advisor/README.md)</li></ul>                       | <ul><li>[Write a README](../guides/docs-readme.md)</li></ul>                                      |

## Organize by capability

<!-- canon-section: rules -->

- **Start flat.** Use the smallest scope that owns the work. Group related files when that makes a change easier to find and verify.
- **Share for a reason.** Move work to a common owner only when that reduces duplication or prevents conflicting decisions. Similar code can stay separate when it changes for different reasons.
- **Make local instructions discoverable.** Keep one maintained source for each instruction. Link to it from the project entrypoint, directly or through a component index.

## Required paths

<!-- canon-section: exceptions -->

- **Honor the interface.** Keep a path required by a host, tool or public interface even when another location would put related files closer together.
