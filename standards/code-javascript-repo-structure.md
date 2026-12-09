# JavaScript and TypeScript Repo Structure

Use this reference for Bun- or Node-based JavaScript and TypeScript repositories and for skill-local JS/TS code in Tanaab-managed repos.

- This is a JS/TS default, not a cross-language law.
- It applies to code-bearing surfaces, not to the flat top-level canon buckets in this repo.
- Pair this reference with [code-stack-preferences.md](./code-stack-preferences.md) for runtime, framework, and tooling defaults.
- Pair it with [code-javascript-function-data-flow.md](./code-javascript-function-data-flow.md) for function shape, mutation discipline, and import grouping.
- Future live coding skills should use this reference instead of re-copying repo-structure rules into each skill.

## Owning Scope

- A capability is a cohesive product or maintainer job with identifiable callers and an owner. It can be public or internal. Group a one-file job with its nearest coherent owner, such as an API generation task in `build/`. Give it a separate directory when its interface or tooling contract calls for one.
- Choose the nearest directory that completely owns the surface. Climb only far enough to reach a coherent shared owner, then stop.
- A thin single-surface repository may use the repository root as its owning scope.
- A skill, package, app, plugin, or independent product surface should normally own its code beneath its own directory.
- Code shared by multiple sibling scopes may move to their nearest common owner only after it passes the hoisting test.
- Carry ownership changes through the affected consumers and representations using [Optimization Operations](../references/optimization-operations.md); moving a file alone does not establish the new boundary.
- Do not hide structured code beneath an extra generic directory when the owner is already clear.
- Do not introduce a generic `src/` directory merely because a scope uses TypeScript. Preserve `src/` when an existing framework, external contract, package tool, or established repo convention requires it.

## Dependency Direction

- Identify a few consequential allowed and forbidden dependencies between owners in existing code or configuration. Base them on actual responsibilities, not a universal layer hierarchy; no separate architecture document is required.
- Where violations threaten an identified boundary, enforce those rules through existing syntax-aware lint or static-analysis tooling. Keep exceptions narrow and intentional, including composition roots that wire otherwise independent owners together. Do not require a new analysis framework for every repository.
- Distinguish value imports from type-only dependencies when defining and checking rules. Type-only coupling may still cross an ownership boundary, but it is not a runtime import. Investigate cycles for concrete initialization, change-coupling, or testing consequences rather than classifying every cycle as a runtime bug.

## Standard Layout Inside a Scope

Keep small capabilities flat by default. Put modules, commands, and focused specs beside each other. For example, `codex/operations.spec.ts` belongs beside `codex/operations.ts`, and `utils/parse-toml.spec.ts` beside `utils/parse-toml.ts`. Use the same layout at the repository root when it owns one capability.

Around 10–15 siblings, reassess how callers and maintainers navigate the directory. Split when a group of related work is easier to find together or substantial fixtures crowd the implementation. File count alone does not require a split. When a role folder helps, use it directly beneath the owning scope:

```text
scope/
├── bin/       # public, human-facing command entrypoints
├── lib/       # surface-specific libraries and orchestration
├── scripts/   # internal machine-, agent-, or maintainer-facing commands
├── utils/     # independently testable function-shaped units
└── test/      # tests owned by this scope
```

- Create only the role folders the scope actually needs.
- Before adding an abstraction or permanent command, apply the [upkeep guidance in Optimization Operations](../references/optimization-operations.md); a place in this layout does not justify a new tool.
- Keep executable entrypoints thin. Extract modules when they clarify responsibility, isolate effects, or provide demonstrated reuse or testability; use a local module, `lib/`, or `utils/` as appropriate to the scope.
- Do not split cohesive code merely to satisfy a role-folder or one-function-per-file convention.
- Purpose-named subscopes may repeat this layout when one owner contains multiple independently understandable surfaces.

## Workspace Packages

- In a Bun workspace monorepo, treat `packages/` as a grouping boundary and each workspace package as an owning scope.
- Keep the workspace root focused on repository coordination, shared development tooling, and cross-package commands. Mark it private instead of making it double as a publishable aggregate package.
- Choose flat modules or useful role folders independently inside each package. Preserve package entrypoints and paths required by the published contract.
- Import sibling packages through their declared package names and public exports rather than relative paths into another package's implementation.
- Keep ordinary tests with their package. Use a monorepo-root `test/` directory only for intentional cross-package behavior.
- When implementation is genuinely shared across packages, prefer a clearly owned workspace package over loose code at the monorepo root.

## `bin/` Boundary

- When grouping public or directly human-facing commands by role, use `bin/`.
- Treat command names, help, arguments, options, output, and exit behavior as a public contract governed by the project's [maturity and compatibility commitments](./code-stack-preferences.md#project-maturity-and-compatibility).
- Declare package-level CLIs in `package.json` when package metadata is in scope.
- Keep public entrypoints friendly to `bun build` when built artifacts are part of the product surface.
- Prefer static imports for repo-authored and package dependencies when the built CLI artifact is the product.
- Commit directly executable JavaScript or TypeScript entrypoints with a shebang and executable mode.

## `scripts/` Boundary

- When grouping internal commands by role, use `scripts/` for skill, agent, automation, build, validation, or maintainer entrypoints.
- Internal scripts may expose CLI-like arguments, help, output, and exit codes, but they are not a supported public interface.
- Keep scripts thin over their owning modules; do not use `scripts/` as a blanket container for libraries or testable units.
- Use role-encoded suffixes for repo-root scripts: `-cli.js` or `-cli.ts` for human-invoked internal commands and `-task.js` or `-task.ts` for automation entrypoints. Keep import-only modules with their implementation owner outside `scripts/`.
- Commit directly executable scripts with a shebang and executable mode. Do not mark non-shebang JavaScript or TypeScript executable.

## `lib/` Boundary

- When using role folders, use `lib/` for surface-specific libraries, stateful clients, orchestration, and domain-shaped implementation modules.
- Library modules may own product vocabulary, multi-step workflows, state, and boundary coordination that would make a utility misleading.
- Keep public or internal command entrypoints out of `lib/`; commands should import the library instead.
- Prefer short purpose-driven filenames and avoid broad type buckets such as `helpers/` or `classes/`.

## `utils/` Boundary

- When a separate utility scope helps, use `utils/` for independently testable, function-shaped units with narrow inputs, outputs, and side effects.
- Keep closely related functions together when they form one coherent responsibility; use focused tests for non-trivial behavior without requiring one function or spec per file.
- Utilities should be lower-coupling than their callers, but they may retain vocabulary from their owning scope; cross-scope portability is not required.
- Extract logic into a utility when testing it without constructing the larger library or command surface provides a concrete benefit.
- Keep stateful orchestration and multi-step product workflows with their owning module, using `lib/` when role folders are useful; private helper functions may remain there.
- Normalize raw inputs near the top, use early returns for trivial cases, and prefer straight-line data flow with named constants.
- Keep side effects out unless the utility explicitly owns one narrow boundary such as loading, writing, or process execution.

## `test/` Boundary

- Put a focused spec beside the module or command it exercises. Use a scoped `test/` directory when grouping suites or fixtures improves navigation.
- Keep the scope's `test/` directory flat by default; do not mirror `bin/`, `lib/`, `scripts/`, `utils/`, `support/`, or `unit/` beneath it.
- Within `test/`, give specs, fakes, and support files descriptive names. Group substantial fixtures when their layout or use warrants it.
- Hoist tests only when the tested implementation is itself owned at that higher scope or the test intentionally spans multiple sibling scopes.
- Do not treat a repository-root `test/` directory as a special collection point for tests owned by nested skills, packages, apps, or plugins.
- Move tests with their source whenever ownership changes.

## Naming

- Prefer kebab-case for repo-authored JavaScript and TypeScript filenames unless an ecosystem requires a fixed name.
- Use the shortest accurate filename that still describes the file's purpose.
- Utility filenames may be slightly longer when needed to keep the exported function name honest.

## Hoisting

- Apply the same hoisting test to `bin/`, `lib/`, `scripts/`, `utils/`, and `test/`.
- Keep files local to the owning scope by default.
- Hoist only when a file is used across two or more sibling scopes, defines a true shared contract, or intentionally validates a cross-scope integration.
- Hoist to the nearest sensible common owner rather than automatically to the repository root.
- Do not hoist a file merely because it could be reused later or because its file type historically lived at the root.

## Exceptions

- Preserve paths required by frameworks, generators, package exports and binaries, external tooling, and established consumers. Their contracts take precedence over layout defaults.
- A repo may keep an established `src/` boundary when it is part of one of those contracts; do not add or remove that boundary solely to distinguish TypeScript from JavaScript.
- A package manager's workspace directory is an ownership boundary, not another role folder; its child packages still follow the nearest-owner rules above.
- Code embedded in `templates/` remains owned by the template artifact and should model the target layout rather than being moved into the live scope's role folders.
