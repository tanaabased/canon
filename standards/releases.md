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

A release must deliver the revision and version the publisher approved.

- **Approval.** Choose the [version and revision](#versions-and-approval) and distinguish a draft from permission to publish.
- **Distribution.** Map published status to [channels](#channels) and each product to its [destinations](#destinations).
- **Recovery.** Verify [delivery](#delivery-and-recovery) separately at each destination before retrying.

These decisions apply to release authors, workflows and publishers, including projects that publish several packages or serve multiple hosts.

## Versions and approval

<!-- canon-section: rules -->

- **Version the change.** Use Semantic Versioning as a guide. Favor a patch for fixes, a minor for meaningful additions and a major for breaking changes. Honor an explicit valid version. Use `v<semver>` for GitHub tags and titles and the unprefixed version in packages. Never invent a prerelease suffix.
- **Identify what ships.** Use the default branch unless another target is specified. For multiple packages, establish which ones ship, whether versions are shared or independent and how tags identify them. A private workspace root does not determine their versions.
- **Separate readiness from approval.** Assess readiness without writing. Identify the revision inspected and report missing or stale evidence. Prepare a draft by default. Publishing the reviewed GitHub Release authorizes deployment through `release.published` unless the project defines another gate.

## Channels

<!-- canon-section: rules -->

**Publish by status.** A version suffix suggests a default when drafting. It never overrides an explicit status or selects the npm channel for a published GitHub Release. Default to GitHub prerelease for a prerelease version and regular Latest otherwise. A prerelease cannot be Latest.

| GitHub status       | npm distribution                    | Example                                  |
| ------------------- | ----------------------------------- | ---------------------------------------- |
| Regular Latest      | Update `latest` and normally `edge` | `v2.0.0-beta.1` explicitly marked Latest |
| Regular, non-Latest | Update only `edge`                  | `v1.9.3` published without Latest        |
| Prerelease          | Update only `edge`                  | `v2.0.0` marked as a prerelease          |

Apply this mapping even on the first release. An edge-only release leaves the default installation channel `latest` unchanged, even when unset. Honor documented custom channel names and sync settings.

## Destinations

<!-- canon-section: inventory -->

Choose the default destinations for each package. One GitHub Release can approve delivery to several destinations.

| Product                                    | Use                                                                                         | Skills                                                                                             | Guides                                                                          |
| ------------------------------------------ | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Published JavaScript or TypeScript package | Publish Tanaab packages to npm under `@tanaab`.                                             | <ul><li>[`$tanaab-npm-release-advisor`](../skills/npm-release-advisor/README.md)</li></ul>         | <ul><li>[Configure npm releases](../guides/release-npm-package.md)</li></ul>    |
| Codex plugin                               | Publish to npm only. Preserve documented archive exceptions.                                | <ul><li>[`$tanaab-codex-plugin-advisor`](../skills/codex-plugin-advisor/README.md)</li></ul>       | <ul><li>[Build a Codex plugin](../guides/code-codex-plugin.md)</li></ul>        |
| Native OpenClaw plugin                     | Publish to npm and ClawHub.                                                                 | <ul><li>[`$tanaab-openclaw-plugin-advisor`](../skills/openclaw-plugin-advisor/README.md)</li></ul> | <ul><li>[Build an OpenClaw plugin](../guides/code-openclaw-plugin.md)</li></ul> |
| GitHub Action                              | Use repository tags and optionally Marketplace. Publish to npm only for a separate package. | <ul><li>[`$tanaab-github-action-advisor`](../skills/github-action-advisor/README.md)</li></ul>     | <ul><li>[Build a GitHub Action](../guides/code-github-action.md)</li></ul>      |
| Committed release files and updated refs   | Synchronize the repository independently of registry publication.                           | <ul><li>[`$tanaab-release-author`](../skills/release-author/README.md)</li></ul>                   | <ul><li>[Prepare a GitHub Release](../guides/release-preparation.md)</li></ul>  |

For one package supporting both plugin hosts, publish once to npm and once to ClawHub. Preserve each host’s native identity. Document exceptions with the installation path they serve.

## Delivery and recovery

<!-- canon-section: rules -->

- **Build from the approved commit.** Each destination builds independently from the original release commit, even if a tag moves. Align versions, manifests, runtime entries, contents and compatibility. Registry names and host IDs may differ.
- **Publish what passed.** Rehearse preparation and native dry runs on pull requests without publication credentials or external writes. Each archive publisher must publish the exact artifact it validated in its release job.
- **Recover each destination independently.** Each destination owns its credentials, verification and retries. Distinguish rehearsal, publication, installation and activation. Check what succeeded and recover only missing work from the original commit. A failed job may already have published the package.
