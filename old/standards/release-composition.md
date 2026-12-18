# Release Composition

## Release approval

Assess the requested target branch, defaulting to the repository’s GitHub default branch. A readiness review is read-only. Identify the revision inspected and report missing or stale evidence. When asked to prepare a release, create a draft against that target branch by default. For repositories using `release.published`, publishing the reviewed draft is the approval step that starts delivery. Use Release Author for readiness checks and draft preparation.

## Publication jobs

Publish only the destinations the product ships. Apply these rules when composing publication jobs in a GitHub release workflow.

- Keep npm, ClawHub, plugin-archive, and repository publication as independent peer jobs. Share release version and preparation intent; repository publication is a destination, not a finalizer.
- Build and publish each destination from the original release commit. Check out `${{ github.sha }}` with `fetch-depth: 0` in each publication job. Use `tanaab-github-workflow-advisor` for changes to workflow jobs and check names.
- Grant permissions and credentials per destination. Keep repository credentials capable of the required verified commit and branch/tag updates.
- In PRs, validate real prepared artifacts with native dry runs; leave publication credentials and external writes to real release workflows. Apply [verification boundaries](./verification-boundaries.md) to keep completion checks inside the owning actions and avoid duplicate post-publication probes. Do not recreate a disposable registry publication harness; dry runs do not prove live publication.
- After partial publication, inspect the failed destination before retrying it. npm versions are immutable, plugin uploads can replace an asset, and repository preparation can repeat changelog edits; independent jobs do not make retries universally idempotent.
