---
id: project
global: true
tags: [project, layout, ownership, hoisting, discoverability]
status: in-progress
---

# Projects

## Scope

This standard covers how to organize a [project](../definitions/project.md) around what it does. It governs where the work for a capability belongs, when several capabilities need a shared resource, and how people find what they need. These decisions apply to documentation, designs, and other project materials as well as code.

Work owns how we track the project and its tasks. Coding owns language and tooling choices. Documentation owns what readers need and how to present it.

## Organize by capability

Keep work with the smallest scope that owns it. A single-purpose library can keep its implementation and tests at the root. Each action in a catalog can own its implementation, tests and README. Start flat and group related materials when that makes a change easier to find and verify. Preserve paths that a host, tool or public interface requires.

Move a resource to the nearest common owner when independent consumers share it, it defines a shared contract or it verifies how several capabilities work together. Check that the move reduces duplication or conflicting decisions. Keep a fixture used by one capability with that capability.

Make instructions reachable from the project entrypoint. A root README can link to shared documentation or directly to the relevant component README. Keep one maintained copy of each instruction.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Materials outside the repository.** Where should someone start to find the current design or campaign brief? Compare a link to the maintained original with a copy that can fall behind. Check whether the intended readers can follow the link.
