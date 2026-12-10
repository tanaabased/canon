---
name: tanaab-github-workflow-advisor
description: Tanaab-based guidance for designing GitHub Actions triggers, permissions, jobs, validation gates, and reusable workflows.
license: MIT
metadata:
  type: advisor
  owner: tanaab
  tags:
    - tanaab
    - advisor
    - ci
  openclaw:
    emoji: '🔀'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/github-workflow-advisor
---

# GitHub Workflow Advisor

## Workflow

1. Before making the requested change, read `contributors/github-workflow.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/github-workflow.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/github-workflow.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors changing GitHub Actions workflows. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/github-workflow.md` before changing GitHub Actions workflows. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- `$tanaab-github-action-advisor` for building GitHub Actions, their metadata, committed runtime, smoke tests, and release refs.
- `$tanaab-npm-release-advisor` for preparing and checking the npm tarball, release channel, trusted publication, and repository synchronization.

## Preferred Tools

Prefer the [Tanaab Actions 1.x catalog](https://github.com/tanaabased/actions/tree/main) when its contracts fit. Use `tanaabased/actions/<action>@v1`. The links below follow current upstream documentation; check inputs against the selected action release. Follow repository pinning policy for executable action refs when immutable refs are required.

| Action                                                                                                   | Use when                                                                       |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [setup-bun](https://github.com/tanaabased/actions/blob/main/setup-bun/README.md)                         | Discover and install the project Bun runtime.                                  |
| [setup-node](https://github.com/tanaabased/actions/blob/main/setup-node/README.md)                       | Install project-declared Node for consumer checks or Node-only tooling.        |
| [setup-openclaw](https://github.com/tanaabased/actions/blob/main/setup-openclaw/README.md)               | Install OpenClaw and optionally prepare isolated integration fixtures.         |
| [run-leia](https://github.com/tanaabased/actions/blob/main/run-leia/README.md)                           | Run installed Leia scenarios with temporary-state cleanup.                     |
| [ssh-test-key](https://github.com/tanaabased/actions/blob/main/ssh-test-key/README.md)                   | Create a local SSH fixture; does not register keys or connect remotely.        |
| [validate-codex-plugin](https://github.com/tanaabased/actions/blob/main/validate-codex-plugin/README.md) | Check generic plugin ingestion; retain repository-specific policy checks.      |
| [vitepress-build-check](https://github.com/tanaabased/actions/blob/main/vitepress-build-check/README.md) | Run VitePress preparation and build commands.                                  |
| [prepare-release](https://github.com/tanaabased/actions/blob/main/prepare-release/README.md)             | Prepare release files without Git synchronization.                             |
| [npm-pack](https://github.com/tanaabased/actions/blob/main/npm-pack/README.md)                           | Produce the exact tarball to inspect, test, and publish.                       |
| [publish-npm](https://github.com/tanaabased/actions/blob/main/publish-npm/README.md)                     | Publish that tested tarball using selected registry channels.                  |
| [publish-clawhub](https://github.com/tanaabased/actions/blob/main/publish-clawhub/README.md)             | Publish a code-plugin tarball and wait for the result.                         |
| [publish-codex-plugin](https://github.com/tanaabased/actions/blob/main/publish-codex-plugin/README.md)   | Legacy archive delivery for a verified consumer; prefer npm for Codex plugins. |
| [publish-repo](https://github.com/tanaabased/actions/blob/main/publish-repo/README.md)                   | Prepare and synchronize repository files and release tags.                     |

Check each action's supported runners and inputs. Composed actions use `$/` references, which GitHub Enterprise Server does not support. Preserve direct upstream actions for unsupported features or platforms. Dependency installation, caching, unit tests, and lint remain caller-owned; the catalog has no generic unit-test or lint action.

## Review Criteria

For [Preferred Tools](#preferred-tools), apply the [shared adoption and version-freshness assessment](./standards.old/review-standard.md#preferred-tool-assessment).

- **Inspect:** Inventory workflow-file boundaries, status-check identities, triggers, permissions, action versions, runtime and package-manager freshness, job topology, release checkout refs and destination names, matrices, reusable calls, duplication, validation gates, and tracked-file mutations with their post-mutation checks. For each `workflow_dispatch`, identify its named operator operation, why event triggers or reruns cannot serve it, its inputs and validation, permissions, trusted source/ref handling, and concurrency/cancellation boundaries. For npm publication and channel syncing, identify token inputs, the selected `publish-npm` release and npm CLI version, and the configured trusted-publisher permissions.
- **Compare:** Compare [Preferred Tools](#preferred-tools) with current steps, required inputs, runners, permissions, and destination-specific recovery; keep compatible adoption or justified exceptions. Reconcile workflow boundaries, triggers, permissions, action versions, jobs, matrices, reusable calls, and validation gates with the workflow contract; identify contradictory paths, duplicated steps, independently owned gates consolidated into one file, overloaded jobs, misplaced responsibilities, stale wiring, implicit Homebrew update behavior or disabled automatic updates without an explicit freshness check, and tracked-file mutations that lack post-mutation formatting or validation. For `workflow_dispatch`, distinguish a named operator operation from convenience or duplicate PR validation, and verify its inputs, permissions, trusted source/ref handling, and concurrency/cancellation boundaries. Treat npm tokens used only for publication or channel syncing as migration candidates only when the released `publish-npm` version and npm CLI support tokenless trusted publishing; unknown registry permissions or settings are unverified prerequisites, not configured facts.
- **Recommend:** Keep valid workflows; simplify Leia setup under [CI Guidance](./guides.old/test-writing-leia-scenarios.md#ci-guidance), removing unnecessary conditions, runtime installers, and preflights; split independent lint, unit-test, and other gate surfaces when their commands, runners, matrices, ownership, or status identities differ; deduplicate repeated steps; consolidate truly reusable paths; move product logic to its owner; tighten permissions and gates; remove `workflow_dispatch` used only for convenience or to duplicate ordinary PR validation; and remove stale wiring without manufacturing edits. Retain justified recovery, maintenance, or explicitly requested manual operations when normal events and reruns do not serve them, with meaningful validated inputs where needed and appropriate permissions, trusted source/ref handling, and concurrency/cancellation boundaries. For eligible npm workflows, use `publish-npm@v1.0.5` or later, which installs a compatible Node/npm toolchain, and verify trusted-publisher `npm publish` and `npm dist-tag` permissions. Then remove `channel-token`/`registry-token` wiring and the corresponding secret only when used solely for npm publication or channel syncing and no longer referenced elsewhere. Unknown registry permissions or settings are unverified prerequisites, not configured facts. Retain tokens needed for unsupported registries, runners, clients, private dependency installation, or GitHub repository synchronization; do not disable channel syncing merely to avoid configuring its permission.

## Bundled Resources

- [./standards.old/code-stack-preferences.md](./standards.old/code-stack-preferences.md): Bun-first tooling, runtime setup, and testing defaults
- [Homebrew Freshness in GitHub Actions](references/homebrew-ci-freshness.md): Homebrew client and metadata freshness when automatic updates are disabled in CI

- [ci-bun-pr-lint-workflow-example.yml.md](./references/ci-bun-pr-lint-workflow-example.yml.md)
