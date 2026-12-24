---
id: release
tags: [release, packaging, publishing, npm, clawhub, distribution]
status: needs-review
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Releases

## Scope

This is how we version and distribute software at Tanaab.

- **GitHub Releases.** [Publishing a release](#github-releases) starts deployment.
- **Channels.** See how [`stable` and `edge`](#channels) reach users.
- **Versioning.** Choose a [version and tag](#versioning) that reflect the impact of the changes.
- **Cadence.** Decide [when to ship](#cadence) a fix, feature or breaking change.
- **Delivery.** [Publish independently](#delivery) to each destination.

These decisions apply to every [release](../definitions/release.md) of a Tanaab [project](../definitions/project.md).

## GitHub Releases

<!-- canon-section: inventory -->

Publishing a GitHub Release triggers deployment. Use [`$tanaab-release-author`](../skills/release-author/README.md) or follow [Prepare a GitHub Release](../guides/release-preparation.md).

The published GitHub release status determines which [channels](#channels) move.

| GitHub release | `stable`        | `edge`          |
| -------------- | --------------- | --------------- |
| Latest         | Update          | Update          |
| Prerelease     | Leave unchanged | Update          |
| Other release  | Leave unchanged | Leave unchanged |

“Other release” means a regular release without Latest, such as a maintenance fix for an older major version.

## Channels

<!-- canon-section: inventory -->

We generally ship from one line of development through two channels.

- **`stable`.** The default for most users. It tracks the release we recommend for general use.
- **`edge`.** For users who want to try changes sooner. It receives every prerelease and every release that goes to `stable`.

Each destination applies the [GitHub release policy](#github-releases) to the channels it supports. Here’s how our common destinations implement them.

| Destination                                                    | `stable` | `edge`    | Mechanism                            |
| -------------------------------------------------------------- | -------- | --------- | ------------------------------------ |
| [ClawHub](../guides/code-openclaw-plugin.md#distribution)      | `latest` | `edge`    | Registry tags                        |
| [GitHub Actions](../guides/code-github-action.md#distribution) | `v1`     | `v1-edge` | Rolling `git` tags per major version |
| [`npm`](../guides/release-npm-package.md)                      | `latest` | `edge`    | Distribution tags (`dist-tags`)      |

## Versioning

<!-- canon-section: rules -->

- **One project, one version, one changelog.** Components in a catalog or monorepo share the project’s release version and a single `CHANGELOG.md` at the repository root.
- **Version by impact.** Use [Semantic Versioning](https://semver.org/) as a guide. Prefer a patch for fixes, a minor for features and a major for breaking changes.
- **Keep versions consistent.** Prefix `git` tags and release titles with `v`, as in `v2.1.0`. Keep the bare version `2.1.0` in `package.json`.
- **Choose release status explicitly.** Prereleases generally carry a suffix such as `-beta.1` and Latest releases generally omit it. The [GitHub release status](#github-releases) determines distribution regardless of the version string.

## Cadence

<!-- canon-section: rules -->

- **Ship fixes quickly.** Release meaningful fixes as soon as they’re ready, even if the next feature needs more time.
- **Ship useful increments.** Release features when users can accomplish something new without waiting for the next release.
- **Give breaking changes room.** Time a major release around a clear migration path and the readiness of affected projects.
- **Use `edge` early.** Ship to `edge` when real-world feedback would help. A release can go straight to `stable`.

## Delivery

<!-- canon-section: rules -->

- **Release from the default branch.** Use the project’s configured default branch, almost always `main`.
- **One destination, one job.** Keep [publishing jobs](../guides/ci-github-workflow.md#release-composition) independent in `release.yml` so a failure or retry affects only that destination.
- **Release what’s ready.** CI rehearses the release before merge. Deployment verifies the artifacts it publishes without repeating checks that already passed for the same revision.
- **Publish the same release everywhere.** Build from the same commit and keep version metadata consistent across destinations.
- **Tell users what changed.** Use the relevant [changelog entries](../guides/docs-changelog.md#select-the-changes) as the GitHub release notes.

## Exceptions

<!-- canon-section: exceptions -->

- **Maintain older releases.** Use a maintenance branch or an earlier revision when supporting an older version.
- **Preserve major-version compatibility.** For a compatible maintenance fix, a maintainer can explicitly advance a major-specific GitHub Actions tag such as `v1`. Leave unrelated tags unchanged. Prereleases never move a `stable` tag.
