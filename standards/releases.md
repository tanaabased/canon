---
id: release
tags: [release, packaging, publishing]
status: complete
---

<!--
model-template: standard.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Releases

## Scope

This is how we version and distribute software at Tanaab.

- **GitHub Releases.** See which [release statuses](#github-releases) move each channel.
- **Channels.** Compare [`stable` and `edge`](#channels) across destinations.
- **Versioning.** Choose a [version and tag](#versioning).
- **Cadence.** Decide [when to ship](#cadence).
- **Delivery.** [Publish independently](#delivery) to each destination.

These decisions apply to every [release](../definitions/release.md) of a Tanaab [project](../definitions/project.md).

## GitHub Releases

<!-- canon-section: inventory -->

Publishing a GitHub Release triggers deployment. Use [`$tanaab-release-author`](../skills/release-author/README.md) or follow [Prepare a GitHub Release](../guides/release-preparation.md).

The published GitHub release status determines which [channels](#channels) move automatically.

| GitHub release | `stable`        | `edge`          |
| -------------- | --------------- | --------------- |
| Latest         | Update          | Update          |
| Prerelease     | Leave unchanged | Update          |
| Other release  | Leave unchanged | Leave unchanged |

“Other release” means a regular release without Latest, such as a fix for an older major version.

## Channels

<!-- canon-section: inventory -->

We generally maintain one line of development and give users two ways to follow it.

- **`stable`.** The release we recommend for most users.
- **`edge`.** For users who want changes sooner. It includes every prerelease and every `stable` release.

Each destination applies the [same policy](#github-releases) to the channels it supports.

| Destination                                                    | `stable` | `edge`    | Mechanism                            |
| -------------------------------------------------------------- | -------- | --------- | ------------------------------------ |
| [ClawHub](../guides/code-openclaw-plugin.md#distribution)      | `latest` | `edge`    | Registry tags                        |
| [GitHub Actions](../guides/code-github-action.md#distribution) | `v1`     | `v1-edge` | Rolling `git` tags per major version |
| [`npm`](../guides/release-npm-package.md)                      | `latest` | `edge`    | Distribution tags (`dist-tags`)      |

For a compatible maintenance fix, a maintainer may explicitly advance a major-specific GitHub Actions tag such as `v1`. Leave unrelated tags unchanged. Prereleases never move a `stable` tag.

## Versioning

<!-- canon-section: rules -->

- **One project, one version, one changelog.** Components share the project’s release version and root `CHANGELOG.md`.
- **Record the project version.** Even for projects we don’t publish to `npm`, keep a root `package.json` with the owner’s [namespace](./naming.md#namespaces), project name and version, such as `@tanaab/canon` and `1.2.0`.
- **Version by impact.** Use [Semantic Versioning](https://semver.org/) as a guide. Prefer patches for fixes, minors for features and majors for breaking changes.
- **Keep versions consistent.** Prefix `git` tags and release titles with `v`, as in `v2.1.0`.
- **Choose release status explicitly.** Prereleases generally carry a suffix like `-beta.1`. The [GitHub release status](#github-releases) determines distribution regardless of the version string.

## Cadence

<!-- canon-section: rules -->

- **Ship early and often.** Release useful increments as they become available. Don’t hold meaningful fixes for unfinished features.
- **Give breaking changes room.** Time major releases around a clear migration path and the readiness of affected projects.
- **Use `edge` early.** Ship prereleases when real-world feedback would help. A release can go straight to `stable`.

## Delivery

<!-- canon-section: rules -->

- **Release from the appropriate branch.** Generally release from the default branch, almost always `main`. For older versions, use a maintenance branch or an earlier revision.
- **Publish consistently.** Build for every destination from the same reviewed commit using the same release version.
- **Publish back to the repository.** Every release updates the release branch with the version, changelog and any tracked release artifacts.
- **Deliver independently.** Give each destination its own [publishing job](../guides/ci-github-workflow.md#release-composition) so you can retry a failed deployment without disturbing successful ones.
- **Tell users what changed.** Use the relevant [changelog entries](../guides/docs-changelog.md#select-the-changes) as GitHub release notes.
