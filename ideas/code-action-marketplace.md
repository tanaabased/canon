# Publish catalog actions on GitHub Marketplace

Someone searching Marketplace for a single Tanaab action can't find a separate listing for each directory in the [actions catalog](https://github.com/tanaabased/actions). [GitHub lists the root action](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/publish-in-github-marketplace) in a public repository.

Could the catalog remain the only source while a release produces a standalone repository for a popular action? This is one way to [distribute catalog components separately](./release-independent-components.md) while keeping the catalog version.

Start with one candidate and assemble a local release from a fixed catalog revision. Include its README, artwork, notices and runtime dependencies. Resolve shared `.lib/` paths and sibling `$/` calls without silently switching revisions. Run the same caller tests against both copies from an unrelated checkout.

Before publishing, decide who maintains the destination, where issues go and how a release maps to exact and major tags. Can a failed export be retried independently? Would extra discovery justify the release and maintenance work? Keep existing catalog paths usable either way.
