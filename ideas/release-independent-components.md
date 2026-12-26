---
author: pirog
created: 2026-12-24
updated: 2026-12-25
impact: low
standard: release
tags: [distribution, github-actions, marketplace, monorepos]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Release components independently

**🌱 Low impact** · By `pirog` · Created 2026-12-24 · Updated 2026-12-25

## Problem

We use [one version and one changelog per project](../standards/releases.md#versioning). Revisit that choice if a breaking change repeatedly forces unrelated upgrades or if users need to install a catalog component separately.

## Proposal

First ask whether the component needs its own release schedule or just another place to find it. A Marketplace listing could follow every catalog release. A library with its own compatibility guarantees might need to ship on its own schedule.

### Options

- **Split the project.** Start with [a separate repository](../standards/projects.md#boundaries). It can use our existing release process. How often would a change need coordinated pull requests across repositories?
- **Version components in place.** Give each component its own version, changelog and tags, such as `merge/v2.0.0`. Explore [Bun workspaces](https://bun.sh/docs/pm/workspaces) and [`bun --filter`](https://bun.sh/docs/pm/filter) for building and testing affected packages. How would CI identify consumers of a shared change? How would release preparation select the right changelog, update dependencies and publish only the intended packages?
- **Publish from the catalog.** On each catalog release, export selected components from the tagged revision to dedicated repositories and trigger a release in each. Keep the catalog as the only editable source. Try the [Marketplace pilot](#github-marketplace-pilot) with one action. Would the catalog version and that action’s changelog section suffice, or would the destination need its own version history?

### GitHub Marketplace pilot

Someone searching Marketplace for a single Tanaab action can't find a separate listing for each directory in the [actions catalog](https://github.com/tanaabased/actions). [GitHub lists the root action](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/publish-in-github-marketplace) in a public repository.

Start with one candidate and assemble a local release from a fixed catalog revision. Include its README, artwork, notices and runtime dependencies. Resolve shared `.lib/` paths and sibling `$/` calls without silently switching revisions. Run the same caller tests against both copies from an unrelated checkout.

## Deliverable

Use a disposable catalog with two components. Change one, then change a dependency they share. Compare which tests run, which versions move and what users see in each release. Simulate one failed publication and retry it without republishing a successful one.

## Open questions

Before publishing, decide who maintains the destination, where issues go and how a release maps to exact and major tags. Can a failed export be retried independently? Would extra discovery justify the release and maintenance work? Keep existing catalog paths usable either way.
