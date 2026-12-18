---
id: code
tags: [code, frontend, backend, javascript, typescript, vue, bun, cli, shell, powershell, plugins]
status: in-progress
---

# Coding

## Scope

Coding governs the languages, runtimes, frameworks, and tools we choose to implement and maintain software. It covers how we structure code and when an existing project or consumer environment calls for a different choice. This includes how we build plugins for Codex and OpenClaw.

## JavaScript and TypeScript checks

Use the owning project’s lint and formatting checks for JavaScript and TypeScript changes. Run its type checker for TypeScript and any JavaScript included in its type-checking configuration. A successful build alone may leave type errors undetected. Give the applicable commands alongside the verification steps in each guide. Keep tool configuration with the project or shared package that supplies it.

## Notes to organize

### Migration candidates

Open questions for Canon #144. Exclude these proposals from compliance checks.

- **Module design.** Compare JavaScript and TypeScript libraries, CLIs and plugins. Which rules for imports, exports and dependency direction protect a module’s public interface? The Projects standard covers the placement of shared resources.
- **Command behavior.** Compare CLI Style with both CLI guides. Which rules for help, JSON, diagnostics, argument forwarding and exit status must hold across native commands and wrappers so callers can pipe or automate them? Preserve a wrapped tool’s own contract. Keep parser examples with each runtime.
- **Public interfaces.** Compare the Vue and VitePress guides with plugin runtime contracts. Where should host adapters and optional peers stop so importing a library never loads a docs site or unrelated host? Check the actual consumer imports before recommending a new boundary.
