---
id: release
tags: [release, packaging, publishing, npm, clawhub, distribution]
status: needs-review
---

<!--
canon-template: standard.md.mtpl.txt
canon-partials: []
-->

# Releases

## Scope

This standard governs version selection, approval, distribution and recovery. Release authors, workflow maintainers and publishers must agree on the revision, version and destinations so that approving one release cannot deliver another.

## Versions and approval

- Use Semantic Versioning as a guide. Favor a patch for fixes, a minor for meaningful additions and a major for breaking changes. Honor an explicit valid version. Use `v<semver>` for the GitHub tag and title and the unprefixed version in the package. Never invent a prerelease suffix.
- Use the default branch unless another target is specified. For multiple publishable packages, establish which packages ship, whether versions are shared or independent and how tags identify them. A private workspace root does not determine their versions.
- Readiness assessment is read-only. Identify the revision inspected and report missing or stale evidence. Prepare a draft by default. Publishing the reviewed GitHub Release authorizes deployment through `release.published` unless the project defines another approval gate.

## Channels

The version, GitHub release status and npm distribution tags answer different questions. A suffix suggests a default when drafting. It never overrides an explicit status or selects the npm channel for a published GitHub Release.

Use GitHub prerelease by default for a prerelease version and regular Latest otherwise. A GitHub prerelease cannot be Latest. Apply the **published** status even on the first release.

| GitHub status       | npm distribution                    | Example                                  |
| ------------------- | ----------------------------------- | ---------------------------------------- |
| Regular Latest      | Update `latest` and normally `edge` | `v2.0.0-beta.1` explicitly marked Latest |
| Regular, non-Latest | Update only `edge`                  | `v1.9.3` published without Latest        |
| Prerelease          | Update only `edge`                  | `v2.0.0` marked as a prerelease          |

`latest` is the default installation channel. An edge-only release leaves it unchanged, even if it is unset. Outside a GitHub release event, `publish-npm` falls back to version syntax (prerelease to `edge`, otherwise `latest`). Honor documented custom channel names and sync settings.

## Destinations

Choose destinations per package. A GitHub Release can approve delivery to several of them.

| Product                                    | Default destination                                                                     |
| ------------------------------------------ | --------------------------------------------------------------------------------------- |
| Published JavaScript or TypeScript package | npm under `@tanaab` for Tanaab packages                                                 |
| Codex plugin                               | npm only. Preserve documented archive exceptions.                                       |
| Native OpenClaw plugin                     | Both npm and ClawHub                                                                    |
| GitHub Action                              | Repository tags and optionally Marketplace. Publish to npm only for a separate package. |
| Committed release files and updated refs   | Repository synchronization                                                              |

For a package that supports both hosts, publish once to npm and once to ClawHub. Preserve each host’s native identity. Document any exception to these defaults with the installation path it serves.

## Delivery and recovery

- Each destination owns its credentials, verification and retries. Repository synchronization is a peer destination. A moved tag must never change the source for another job or retry.
- Build independently from the original release commit. Align version, manifests, runtime entries, contents and compatibility across destinations. Registry names and host IDs may differ.
- Rehearse preparation and native dry runs on pull requests without publication credentials or external writes. Each archive publisher must publish the exact artifact it validated in its own release job.
- Distinguish rehearsal, publication and installation. Rely on the publisher's completion checks. After partial delivery, inspect what succeeded and recover only the missing work from the original commit. A failed job may have published a package before a channel update failed.
