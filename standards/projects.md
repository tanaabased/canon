---
id: project
global: true
tags: [project, layout, ownership, hoisting, discoverability]
status: todo
---

# Projects

## Scope

This standard covers how to organize a [project](../definitions/project.md) around what it does. It governs where the work for a capability belongs, when several capabilities need a shared resource, and how people find what they need. These decisions apply to documentation, designs, and other project materials as well as code.

Work owns how we track the project and its tasks. Coding owns language and tooling choices. Documentation owns what readers need and how to present it.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Organizing by capability.** Which parts of JavaScript and TypeScript Repo Structure make sense across projects? In a single-purpose library like `merge`, the root can own the implementation and tests. In an action catalog, each action can own its implementation, tests, and README. Where would someone look to change and verify one behavior?
- **Hoisting.** Does moving a resource to the nearest common owner reduce duplication or conflicting decisions for independent consumers? Compare a helper used by two actions, a test spanning several packages, and a fixture used by one skill. When would a shared contract justify moving a file before a second caller exists?
- **Discovery.** Can readers reach the relevant instructions from the repository README or contributor guide without knowing the directory layout? Compare a root API reference, a shared `docs/` directory, and a catalog linking directly to each skill’s README. A local document can stay with its owner while the catalog provides the route to it.
- **Materials outside the repository.** Where should someone start to find the current design or campaign brief? Compare a link to the maintained original with a copy that can fall behind. Check whether the intended readers can follow the link.
- **Fixed locations.** Which files need a predictable repository or package path because a host, tool, or contributor looks there? Check workflow discovery, package entrypoints, and contributor instructions before moving them closer to a capability.
