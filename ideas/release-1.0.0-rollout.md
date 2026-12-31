---
author: pirog
created: 2026-12-14
updated: 2026-12-30
impact: high
standard: release
tags: [adoption, skill, packaging, discovery]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Canon 1.0.0 rollout

**🔥 High impact** · By `pirog` · Created 2026-12-14 · Updated 2026-12-30

## Problem

A successful plugin build tells us little about whether a contributor and an agent can carry out the same change using the new guidance.

## Proposal

Canon 1.0.0 moves existing guidance into a form that a person can use from a repository clone and an agent can use through a skill. This proposal scopes the betas for [Canon #144](https://github.com/tanaabased/canon/issues/144).

### 1.0.0-beta.1 — Ready to pilot

The [standards](../standards/) are marked complete. Check how the guides and skills apply them during the pilots, including the global brand, naming, project and security decisions. For each domain, a reader should be able to identify the choices Tanaab makes, where they apply and which guides carry them out.

Choose the guides and skills by walking through ordinary changes on the critical repositories. Canon and Agent System are useful first pilots. Add a product repository such as devtool to check whether the same guidance works outside plugin maintenance. Confirm the critical repo list before judging coverage. Aim for a usable path on most of that list.

| Pilot work                     | Skills and upstream guidance                                                                                                                                                                                                                                            |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Adopt a guide in a repository  | Exercise Changelog Advisor with existing [agent instructions](./docs-agents-md.md) and [contributor documentation](./docs-contributing.md). A contributor should be able to find and use the seeded guide from either entry point.                                      |
| Maintain project documentation | Include README Advisor and its README guide. Check that a human can make the same edit using the guide alone.                                                                                                                                                           |
| Plan and track work            | Keep Project Author, Milestone Author and Task Author usable. Exercise issue creation, normalization, decomposition and dependencies.                                                                                                                                   |
| Change code and test it        | Pair Function Advisor with Unit Test Advisor or Module Advisor with Component Test Advisor. Use Leia Advisor for installed behavior.                                                                                                                                    |
| Maintain an action or workflow | Include GitHub Action Advisor for changes to an action itself. Use GitHub Workflow Advisor and the [pull request checks example](../guides/ci-github-workflow.md#pull-request-checks) for the workflow that runs tests. Exercise both sides on a representative change. |
| Package and release a change   | Include Codex Plugin Advisor, Release Author, and the guides for the plugin and its release workflow. Retain Cloud Reader Format Probe to check what the packaged skill can actually read.                                                                              |

A beta advisor ships with a reviewed, complete guide. Operations can use the relevant guides while keeping their execution steps in the skill. Prefer Agent System for supported work and preserve a usable path for contributors working without it.

Beta 1 is ready when the standards are accepted and the proposed pilot changes can run against the beta package. Vue Advisor, VitePress Docs Advisor and most review skills can keep their existing behavior during this pilot.

- **Discovery.** In fresh Codex and OpenClaw chats, [check which installed skills are visible](../guides/skill-authoring.md#verification). Compare an ordinary request with a near miss. Invoke [Cloud Reader Format Probe](../skills/cloud-reader-format-probe/SKILL.md) by name and verify that Project Review can still call the intended advisor. Record visibility, selection and delegation separately.
- **Adoption.** Open the packaged guide in both hosts. Adopt it in a nested project, then make another edit using the local copy. After an advisor rename or split, check [both contributor links](../templates/skill-guide-links.md.mtpl.txt). Declining a move should preserve the original. Accepting it and repeating the refresh should leave one guide with the local decisions intact.

### 1.0.0-beta.2 — Use it on real changes

Use the beta on ordinary work in the selected repositories. Record where someone had to supply missing guidance, correct an agent, or recover a missing convention from project history. Fix those gaps first. Include a repository with its own contributor guidance so that adoption and a requested refresh both exercise local decisions.

### 1.0.0 — Release

Use another beta if a pilot uncovers a material gap. Ship stable when contributors can complete the agreed work across the selected repositories and the changelog accounts for retired or changed behavior.

### What to revisit after the pilots

For each gap, record the request, what someone had to do by hand and the smallest change worth trying. Revisit an improvement earlier if a migration depends on it.

- **Guidance.** Try clearer definitions for disputed terms, better descriptions for missed skills and existing template checks for missed partials. Save a failing example before adding an extraction tool or discovery skill.
- **Coding.** The [Coding standard](../standards/coding.md#languages) settled the language choices. Try the [earlier examples](#coding-pilot) against the guides and keep only examples that expose a gap.
- **Shared packages.** Compare the [shared tooling criteria](./review-shared-tooling.md#what-would-justify-extraction) with three proposed destinations. Keep [Agent Kit](./agents-agent-kit.md) as shared Canon skills, ship [Lint Kit](./code-lint-kit.md) from Canon’s `kits/lint/` and pilot [CLI Kit](./code-cli-kit.md) separately as `@tanaab/clikit`.
- **Component documentation.** During the Theme rollout, try the [component page guidance](../guides/docs-vitepress.md#component-pages) with the installed [Component Playground](https://github.com/tanaabased/component-playground) and a plain code example. Consider a separate advisor only if multiple projects still need the same authoring or review decisions beyond the package documentation.
- **Project work.** Look for repeated gaps in project creation, bug assessment, PR preparation, changelog evidence, [selective testing](../guides/ci-selective-testing.md) and [reviewer handoffs](./review-pull-request.md). Compare responsibilities across Canon, Agent System and reviewers before adding an advisor. Save any missing check from Project Review and try extending an existing guide first.
- **VitePress.** Pilot a [README and companion migration](../guides/docs-vitepress-site.md#move-repository-documentation) on a real site. Compare routes, landing pages and references before extracting navigation templates. Evaluate [plugin candidates](./code-vitepress-plugin.md) separately.

### Agent System migration

Start with the [Agent System examples](https://github.com/tanaabased/openclaw-agent-system/tree/main/examples) and their local instructions. Recheck these pilot findings against the revision being migrated.

- **Workflows.** Group standalone Codex jobs that need only the package and an isolated profile. Keep Secret Service and the test vault with enrollment. Account for the old Git shim build of Canon before removing its checkout. Preserve both pickup runtimes and both OS runners.
- **Setup.** Share GitHub identity checks, SSH preparation and run-specific search filters across admission, concurrency and routing. Scope the filter to the scenario, run and attempt. Keep the assignment, review or reply visible when it’s the point of the example. Check the strict AIMock registrations and local scenario list together.
- **Observation.** Start with scoped `notifications status --json`. Consider exposing the assessment run, checkout identity and reply receipt for a specific feedback source without private message text. Pair `refresh-notifications.ts` with a bounded wait for that exact turn. Separate the review trigger from `wait-review.mts`. Show the actual reply on GitHub, the file at the pushed commit or the verdict on that revision. Check for duplicate effects on refresh.
- **Cleanup.** Trace draft updates through `scripts/gha-fixture-cleanup.ts`. A PR with no closing reference can leave its branch behind. Verify ownership and cleanup after Gateway shutdown, including unlinked drafts and pickup milestones left by canceled jobs.
- **Coverage.** Reconcile the hosted maintenance success path, native Codex shell routing and credential retries with their replacements. Keep the full suite until isolated CI runs prove the examples and cleanup work.

### Coding pilot

Can a contributor use the guides to decide where each change belongs?

- Add YAML validation to an existing JavaScript package without migrating its neighbors. Check [module placement](../guides/code-typescript-module.md#placement), [project checks](../guides/code-typescript-module.md#project-checks) and the [consumer runtime](../standards/testing.md#design).
- Compare a [shell wrapper](../guides/code-shell-cli.md) that forwards arguments and exit status with a [TypeScript CLI](../guides/code-typescript-cli.md) that resolves several config files. Can both follow the same [output conventions](../guides/code-cli-output.md) while the second tests its [logic](../guides/code-typescript-function.md) independently?
- Add an interaction to a [Vue component](../guides/code-vue-component.md), place it beside a usage example on a [VitePress page](../guides/docs-vitepress.md) and change a site-wide style in the [theme](../guides/code-vitepress-theme.md).
- Expose a reusable operation from a Bun-backed [action](../guides/code-github-action.md). Change who gets a credential in the [calling workflow](../guides/ci-github-workflow.md).
- Register a [Codex hook](../guides/code-codex-plugin.md) or [OpenClaw command](../guides/code-openclaw-plugin.md). Keep reusable parsing separate from registration and the host’s verified identity and workspace.

## Deliverable

A release decision backed by the pilot results, a short list of unresolved gaps and the changelog. Record actual delivery against [Canon #144](https://github.com/tanaabased/canon/issues/144).
