---
id: project
global: true
tags: [project]
status: complete
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Projects

## Scope

This is how we establish, organize and maintain [projects](../definitions/project.md) at Tanaab.

- **GitHub.** Start with our [tools](#github) and [repository defaults](#repository-defaults).
- **Boundaries.** Decide [when to start a project](#boundaries) and when to extend an existing one.
- **Organization.** [Group work by capability](#organize-by-capability) and decide what to share.

These decisions and [exceptions](#exceptions) apply to code, tests, documentation, designs and other materials across Tanaab projects. Check [when to use Canon](#using-canon) before adopting these conventions elsewhere.

## GitHub

<!-- canon-section: inventory -->

Each project has one GitHub repository. [Work](./work.md#github) covers how we track project [tasks](../definitions/task.md), [milestones](../definitions/project-milestone.md) and [changes](../definitions/change.md).

| Tool                                    | Use                                                    |
| --------------------------------------- | ------------------------------------------------------ |
| [`gh`](https://cli.github.com/)         | Manage GitHub repositories from the terminal.          |
| [`git`](https://git-scm.com/)           | Track changes and maintain version history.            |
| [GitHub](https://github.com/tanaabased) | Host repositories, coordinate work and review changes. |

We use two Canon skills to set up and review projects.

- **Set up or normalize a project.** [`$tanaab-project-author`](../skills/project-author/README.md) applies our [standard settings](../guides/work-project-authoring.md#repository-settings) for repository features, merges, branch protection and collaborator access. It can create a project, inspect an existing one or update selected settings, descriptions, topics, labels and issue definitions. For instructions, see [Set up a GitHub project repository](../guides/work-project-authoring.md).
- **Review project contents.** [`$tanaab-project-review`](../skills/project-review/README.md) runs Canon advisors on the whole checkout or selected paths. It reports findings, conflicts across capabilities and gaps in coverage.

## Using Canon

<!-- canon-section: rules -->

- **Start with the task.** Follow explicit direction for this task first. Otherwise check the **Canon** policy in the root [`AGENTS.md`](../guides/docs-agents-md.md#canon). A task decision doesn’t change the repository or organization default.
- **Respect upstream.** For a fork contributing upstream, default to `skip` even under an owner that uses Canon. An independently maintained fork can choose its own policy.
- **Check the owner.** Without a repository choice, use the [GitHub owner defaults](../references/project-canon.json) for other projects. Use `skip` for unknown owners. If the root file is unavailable, use these defaults and respect any known local constraints.
- **Stay in scope.** With `apply`, use relevant Canon guidance directly. With `ask`, offer it once at the relevant scope and follow local conventions unless accepted. With `skip`, follow the project’s conventions. Always honor local instructions and existing permissions. Approval for a repository doesn’t extend to its organization.

## Repository defaults

<!-- canon-section: rules -->

- **Start with `main`.** Use `main` as the default branch unless the project requires another name or a rename would break an existing workflow or integration.
- **Grant access by project.** Give contributors, including agents, Write access [only for the projects they work on](./security.md#access). Prefer individual grants. Use GitHub teams when several people or agents need the same access.
- **Protect the default branch.** Restrict who can push to it and who can bypass pull requests. Record approved actors for each permission in `work-repository-settings.json` before [normalizing a project](../guides/work-project-authoring.md#repository-settings). [CI checks](./ci.md#rules) still apply.

## Boundaries

<!-- canon-section: rules -->

- **Put adoption first.** Give a product, tool or library its own repository when it has strong potential for adoption beyond its original project. This takes priority over the convenience of shared tooling or releases. Give it a name and a README that help people find, evaluate and use it on its own.
- **Make it portable.** Give consumers a small public interface and keep implementation details with the project that owns them. For example, [tanaabased/merge](https://github.com/tanaabased/merge) publishes `@tanaab/merge` so each consumer can choose when to upgrade.
- **Split what ships independently.** Prefer a separate repository when a component needs its own version or release schedule. A breaking change to one library shouldn’t force unrelated libraries to bump their major versions.
- **Make ownership transferable.** Someone taking over a project should be able to build, test and release it without maintaining unrelated products or gaining access to them.
- **Keep tightly coupled work together.** If routine changes would require coordinated pull requests, keep the work in one project. In [tanaabased/openclaw-agent-system](https://github.com/tanaabased/openclaw-agent-system), a tool and its configuration schema can change in the same pull request.
- **Consider the cost of ownership.** Weigh the upkeep of separate projects against the cost of making every contributor navigate, test and release unrelated work. A shared repository makes sense when the collection itself is what we maintain and release, as with the versioned action catalog in [tanaabased/actions](https://github.com/tanaabased/actions).

## Organize by capability

<!-- canon-section: rules -->

- **Start flat.** For a small, single-purpose project, keep implementation files and tests directly at the root. Add directories when grouping files makes a change easier to find and verify.
- **Keep related work together.** Group files by the capability they implement, test or document. Prefer a named capability to a top-level `lib/` or `utils/`. Use role folders within a capability only when they help people find related work.
- **Apply the same rules inside a component.** Treat an independently usable component’s directory as its own root. For example, `setup-bun/README.md` can have its own [companion guides](../guides/docs-readme.md#choose-a-companion-type) in `setup-bun/docs/`.
- **Hoist with purpose.** Share a resource when independent consumers need to stay in sync and sharing simplifies maintenance. Keep it with their nearest common owner. Prefer a specific name such as `paths/`. Use `shared/` or `common/` for genuinely cross-cutting code that lacks a clearer home. Revisit ownership when callers change.
- **Make local instructions easy to find.** Link from the [root README](../guides/docs-readme.md#choose-a-type) to the maintained instructions for each component, directly or through an index.

## Exceptions

<!-- canon-section: exceptions -->

- **Keep project-wide concerns at the root.** The main `README.md`, shared configuration and infrastructure such as `.github/` belong at the repository root even when implementation lives in component directories.
- **Honor the interface.** Preserve paths required by a host, tool or public interface. For example, GitHub Actions workflows stay in `.github/workflows/` even when they test just one component.
