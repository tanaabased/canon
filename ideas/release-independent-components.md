# Release components independently

We use [one version and one changelog per project](../standards/releases.md#versioning). Revisit that choice if a breaking change repeatedly forces unrelated upgrades or if users need to install a catalog component separately.

First ask whether the component needs its own release schedule or just another place to find it. A Marketplace listing could follow every catalog release. A library with its own compatibility guarantees might need to ship on its own schedule.

## Options

- **Split the project.** Start with [a separate repository](../standards/projects.md#boundaries). It can use our existing release process. How often would a change need coordinated pull requests across repositories?
- **Version components in place.** Give each component its own version, changelog and tags, such as `merge/v2.0.0`. Explore [Bun workspaces](https://bun.sh/docs/pm/workspaces) and [`bun --filter`](https://bun.sh/docs/pm/filter) for building and testing affected packages. How would CI identify consumers of a shared change? How would release preparation select the right changelog, update dependencies and publish only the intended packages?
- **Publish from the catalog.** On each catalog release, export selected components from the tagged revision to dedicated repositories and trigger a release in each. Keep the catalog as the only editable source. Try the [GitHub Marketplace proposal](./code-action-marketplace.md) with one action. Would the catalog version and that action’s changelog section suffice, or would the destination need its own version history?

## First experiment

Use a disposable catalog with two components. Change one, then change a dependency they share. Compare which tests run, which versions move and what users see in each release. Simulate one failed publication and retry it without republishing a successful one.
