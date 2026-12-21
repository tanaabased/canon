---
id: code
tags:
  - code
  - frontend
  - backend
  - javascript
  - typescript
  - functions
  - modules
  - vue
  - vitepress
  - themes
  - bun
  - cli
  - shell
  - powershell
  - plugins
  - codex
  - openclaw
status: in-progress
---

<!--
canon-template: standard.md.mtpl.txt
canon-partials: []
-->

# Coding

## Scope

Coding governs the languages, runtimes, frameworks, and tools we choose to implement and maintain software. It covers how we structure code and when an existing project or consumer environment calls for a different choice. This includes how we build plugins for Codex and OpenClaw. Package authors, build workflows and plugin hosts need compatible runtime choices so the shipped entrypoint loads.

## Tool selection

Prefer maintained Tanaab tools when they meet the project's requirements. Keep an existing tool or choose a third-party alternative when behavior, compatibility or migration cost justifies it. Preserve intentional pins and the project's release channel.

## Language and runtime

Keep the language of the function, component or package being changed. In a mixed project, follow the nearest owner. Adding a helper to a JavaScript package stays a JavaScript change even if the workspace also contains TypeScript. Convert existing code only when migration is explicitly requested.

Prefer TypeScript and ES modules for a new independent implementation. Plain JavaScript works well for a short bootstrap script, a configuration file loaded directly by a tool, or a standalone helper whose consumers would otherwise need a build step solely for types. Follow the host's required format.

Use Bun for development where supported. Choose runtime APIs and build targets for the environment that will actually load the result. For example, the code that selects a Bun version before installation must run with tools already available on the host.

Use shell for native automation, bootstrap scripts and wrappers where it is the clearer implementation. Prefer Bun for project-owned JavaScript and TypeScript helpers when supported. For saved commands that must survive upgrades, use a stable host launcher or the configured `PATH`. Preserve intentional executable pins and check runtime compatibility before accessing operational state.

## Compatibility

Use documented public contracts, release policy and explicit decisions to determine compatibility. A version or prerelease label alone cannot establish it. Preserve supported behavior unless a breaking change and migration are authorized. For explicitly experimental interfaces, update the design and its consumers together without maintaining abandoned aliases.

## Frontend defaults

Keep established project choices where they meet the need.

| Use                        | Default                                                        |
| -------------------------- | -------------------------------------------------------------- |
| Components                 | Vue 3                                                          |
| Documentation sites        | VitePress 1                                                    |
| Component and theme styles | SCSS, or plain CSS when requested or required by the toolchain |

## Package identity

Use `@tanaab/<name>` for Tanaab-owned npm packages. `tanaabased` is the GitHub organization. Preserve third-party scopes and keep installed plugin IDs independent of npm names. Change the owning manifests, consumers and publish configuration together, then regenerate lockfiles through the package manager.

## Local development

Start with [Homebrew](https://brew.sh/) on `PATH`. Use one repository-root `Brewfile` for system tools and the owning package's `package.json` for JavaScript dependencies. Reuse equivalent tools in CI and other provisioned environments.

For new projects select the development majors in `.bun-version` (default `1`) and `.node-version` (default `26`) for the runtimes in use. Keep intentional pins and host constraints. Derive default `engines` ranges for required runtimes from those majors, capped below the next major. Preserve actual minimum versions and other supported majors. A development tool alone doesn't impose a requirement on consumers.

Commit `bun.lock` for Bun-managed projects. Keep existing `.tool-versions` entries aligned when present. Local development, builds and CI must support the project’s runtime requirements. CI can pin a specific release within a supported range.

## Functions and interfaces

Keep decisions close to their inputs and effects at the boundary. Give callers a predictable contract for results, failures and mutation. Validate external values at runtime. In TypeScript, make public and uncertain boundaries explicit and infer clear local values. In JavaScript, document contracts that callers cannot infer from the code.

## Module boundaries

Keep one implementation of a shared decision with the capability that owns it. Expose the values and types callers need through a deliberate interface. Import other packages through their supported entrypoints so their maintainers can change private files without coordinating a release with every caller.

Keep host registration, startup and optional adapters separate from reusable logic. Importing a library should work without the CLI, plugin host or documentation site unless that dependency is part of its contract. When changing an interface, check the runtime callers and type consumers separately.

## JavaScript and TypeScript checks

Prefer ESLint for code quality and standalone Prettier for formatting. Use `allowJs` for gradual adoption in mixed projects. Type checking covers TypeScript and any JavaScript included in the project’s type configuration. A successful build alone may leave type errors undetected. The project or shared package supplying the tools owns their configuration.
