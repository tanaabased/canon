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
  - bun
  - cli
  - shell
  - powershell
  - plugins
status: in-progress
---

# Coding

## Scope

Coding governs the languages, runtimes, frameworks, and tools we choose to implement and maintain software. It covers how we structure code and when an existing project or consumer environment calls for a different choice. This includes how we build plugins for Codex and OpenClaw.

## Language and runtime

Keep the language of the function, component or package being changed. In a mixed project, follow the nearest owner. Adding a helper to a JavaScript package stays a JavaScript change even if the workspace also contains TypeScript. Convert existing code only when migration is explicitly requested.

Prefer TypeScript and ES modules for a new independent implementation. Plain JavaScript works well for a short bootstrap script, a configuration file loaded directly by a tool, or a standalone helper whose consumers would otherwise need a build step solely for types. Follow the host's required format.

Use Bun for development where supported. Choose runtime APIs and build targets for the environment that will actually load the result. For example, the code that selects a Bun version before installation must run with tools already available on the host.

## Functions and interfaces

Keep decisions close to their inputs and effects at the boundary. Give callers a predictable contract for results, failures and mutation. Validate external values at runtime. In TypeScript, make public and uncertain boundaries explicit and infer clear local values. In JavaScript, document contracts that callers cannot infer from the code.

## Module boundaries

Keep one implementation of a shared decision with the capability that owns it. Expose the values and types callers need through a deliberate interface. Import other packages through their supported entrypoints so their maintainers can change private files without coordinating a release with every caller.

Keep host registration, startup and optional adapters separate from reusable logic. Importing a library should work without the CLI, plugin host or documentation site unless that dependency is part of its contract. When changing an interface, check the runtime callers and type consumers separately.

## JavaScript and TypeScript checks

Prefer ESLint for linting and standalone Prettier for formatting. Use the owning project’s lint and formatting checks for JavaScript and TypeScript changes. Run its type checker for TypeScript and any JavaScript included in its type-checking configuration. A successful build alone may leave type errors undetected. Give the applicable commands alongside the verification steps in each guide. Keep tool configuration with the project or shared package that supplies it.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Command behavior.** Compare CLI Style with both CLI guides. Which rules for help, JSON, diagnostics, argument forwarding and exit status must hold across native commands and wrappers so callers can pipe or automate them? Preserve a wrapped tool’s own contract. Keep parser examples with each runtime.
