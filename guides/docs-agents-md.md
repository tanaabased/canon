---
standard: docs
owner: docs
tags: [docs, agents]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write agent instructions

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

An agent about to edit a file needs to know which instructions apply and what it can safely run. Keep those decisions easy to find even as the project grows.

## Steps

1. Start at the repository root. Read the applicable `AGENTS.md` files down to the selected directory. Check the instructions against manifests, scripts, workflows and local docs. Distinguish active instructions from fixtures, generated copies and files installed into other workspaces.
2. Choose the [scope](#scope). Use the [starter](../templates/AGENTS.md.mtpl.txt) for the selected file. The project owns the result. Keep useful local sections and omit decisions the parent already covers.
3. Check [Canon policy](#canon) at the root. Fill [Making changes](#making-changes) from the actual contributor guides. Keep the heading even before the first guide arrives.
4. [Trim existing instructions](#trimming) against the original and [try a change](#verification) in each affected scope.

## Rules

### Scope

- **Start at the root.** State what belongs here. Identify editable sources when generated copies look editable. Name any boundary that changes where an agent should work or when it needs permission.
- **Nest for a difference.** A component needs its own instructions only when its rules, checks or guide choices differ enough to cause mistakes elsewhere. A directory alone is no reason. Recommend removing redundant files after accounting for local links and unique instructions. Get approval before moving or deleting them.
- **Keep the resident voice local.** In an agent’s home workspace, keep its specialty and core voice inline using the [identity section](../templates/agents-identity.md.mtpl.txt). Editing that workspace doesn’t change a visitor’s identity or permissions. Published docs use the project’s voice.
- **Keep experiments local.** In the root instructions, prefer a Git-ignored workspace directory for temporary files to reduce approval prompts. Check `.gitignore` for `.temp/`, `.tmp/` or `.scratch/` even if the directory doesn’t exist yet. Name a verified path or tell agents to consult `.gitignore`. Preserve any distinction between disposable files and drafts or handoffs.
- **Name the runtime.** Check how the project runs locally and what it ships. For Bun projects, use `bun` for development, tests and experiments. Mention Node.js as a distribution target only when verified. Preserve exceptions for tests, hosts and tools that require `node` even during local work.
- **Show safe checks.** Give the quickest relevant local check and any consequential limits. Leave Leia to CI unless a scenario is explicitly safe. Keep warnings about live installs, credentials and machine changes where an agent sees them before acting.

### Canon

Follow the explicit task direction first. Keep a repository decision under **Canon** in the root file only. For example, a maintainer adopting Canon for an independently maintained fork could choose the following.

```md
## Canon

**Policy:** `apply`
```

Use `apply` to follow relevant Canon guidance, `ask` to offer it once for the requested scope or `skip` to follow local conventions alone. Without a choice, skip upstream work on forks and use the [owner defaults](../references/project-canon.json) elsewhere. Skip unknown owners. Never turn a default or a one-time request into a permanent choice. Preserve existing decisions and flag conflicts. Choosing Canon for a repository doesn’t change organization policy, grant access or authorize installation.

### Making changes

- **Route by task.** Use the [section template](../templates/agents-guides.md.mtpl.txt). Check `docs/contributing/` in each project or component. For VitePress, use `contributing/` under the site root or its configured `srcDir`. Find the nearest `AGENTS.md` from the owning component or project root, independently of `CONTRIBUTING.md`. Include a component’s guides at the root when it has no closer instructions.
- **Show when to read each guide.** Name the task, component and material exclusions. Leave the procedure in the guide. Put directories in backticks. Link to each guide once, even across headings. Use relative links unless VitePress publishes this file and the guide falls outside the site’s Markdown source. Then link to the guide in the repository and keep its local path visible.
- **Refresh in place.** Start with the fallback alone. As guides arrive or move, reconcile links and keep one fallback. Preserve local exceptions. Flag missing files, unclear scope and unreadable directories before removing anything. Writing these instructions doesn’t install guides.

### Trimming

For a trim alone, edit in place. Keep the existing structure where practical. Skip starter sections and template markers the file doesn’t already have. Report unrelated gaps separately.

Ask whether losing a line would change what the agent does before opening the relevant guide. Keep local constraints, essential warnings, exceptions and directions to that guide. Preserve project-specific change discipline, such as protected paths or mandatory approvals. For example, retain Canon’s requirement for explicit approval to change standards.

Cut stale advice you can disprove and repetitions whose replacement is reachable at the point of use. Preserve distinct or uncertain material and flag it for a decision. Suggest a separate home for long procedures before removing the only usable copy. When asked to trim, show the before and after line counts and explain meaningful cuts. There’s no length target.

## Examples

A catalog can share a test command and a guide at the root.

```md
## Making changes

Contributor guides live in `docs/contributing/`.

- Before adding a command, read [Write a command](docs/contributing/commands.md).

If no guide covers the change, follow the repository's written instructions. Where they leave a choice open, match the conventions in nearby files that serve the same purpose.

## Validation

Run `bun run test` at the root. Leave the installer scenarios to CI.
```

In `cli/AGENTS.md`, keep the shared checks and command guide in effect. Add only the local difference.

```md
## Making changes

CLI guides live in `docs/contributing/`.

- Before changing help output, read [Write command help](docs/contributing/help.md).

If no guide covers the change, follow the repository's written instructions. Where they leave a choice open, match the conventions in nearby files that serve the same purpose.
```

Adding a CLI command with help uses both guides. Changing another component’s help never selects the CLI guide.

## Violations

> Read every guide before changing any file.

That buries the relevant instructions and sends agents into unrelated components.

**Corrected:**

> Before editing the CLI help output, read `cli/docs/contributing/help.md`.

## Verification

- Follow the links from their actual locations. Try a matching task, an excluded or neighboring path and a change with no guide. Check inherited instructions and confirm a second update leaves the same links.
- Try an internal refactor, a new command and a rare setup. The first should leave accurate docs alone. The second should lead to help and a first example. The third should keep an essential warning inline and point to a walkthrough in the owning component’s `examples/`.
- Compare the result with the original. Check local commands and boundaries without running unsafe steps. Account for every unique rule, confirm the effective policy and flag unresolved conflicts.

## Related material

- To update the instructions for human contributors, see [Write a contributor document](https://github.com/tanaabased/canon/blob/main/guides/docs-contributing.md).
