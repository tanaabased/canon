# Release Destinations

Use this reference to identify where Tanaab-owned release artifacts are delivered.

- Treat this as a routing map, not a replacement for the owning skill's `Deployment` or release workflow guidance.
- A GitHub Release may be the approval event and metadata surface for any row; the release destination is where consumers obtain the supported artifact.
- Decide destinations and npm privacy per package scope. A repository may intentionally use more than one destination.
- Treat repository publication as a peer destination. Follow [Release Composition](../standards.old/release-composition.md) for shared immutable checkouts and consistent job names across destinations.

| Product surface                | Default release destination                      | Package and artifact contract                                                                                                                                                                     |
| ------------------------------ | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex-compatible plugin bundle | npm                                              | Publish the complete plugin under `@tanaab` without `"private": true`; retain the native plugin name. Follow `$tanaab-codex-plugin-advisor` for artifact checks and justified archive exceptions. |
| GitHub Action                  | Repository release tags and optional Marketplace | Commit the action runtime consumed through repository refs. Treat npm publication as a separate explicit package contract rather than an implied action destination.                              |
| Publishable JavaScript package | npm                                              | Use the `@tanaab` package identity and do not set `"private": true` on the publishable package scope.                                                                                             |
| Native OpenClaw code plugin    | npm, ClawHub, or both                            | When both are selected, keep the pipelines independently operable while aligning release source, version, manifest, runtime entries, contents, and compatibility.                                 |

Use the owning repository's README to document its supported install path. Keep package preparation, validation, credentials, channels, and workflow mechanics in the applicable skill's deployment or release section.

## npm Release Channels

- Keep three signals separate: a SemVer prerelease suffix (for example, `1.0.0-beta.2`) describes version syntax; GitHub reports whether a published release is Latest or a prerelease; npm `latest` and `edge` are distribution tags. npm `latest` is the default install tag, not a stability guarantee.
- On `release.published`, `publish-npm` uses the reported GitHub status, regardless of SemVer syntax:

  | Example                                         | GitHub status          | npm tag                                     |
  | ----------------------------------------------- | ---------------------- | ------------------------------------------- |
  | `v1.0.0-beta.2` deliberately selected as Latest | Regular Latest         | `latest`, optionally synchronized to `edge` |
  | `v1.0.0-beta.2` marked as a GitHub prerelease   | Prerelease, non-Latest | `edge` only                                 |
  | `v1.0.0` published without Latest status        | Regular non-Latest     | `edge` only                                 |

  The same rule applies to a first release: a GitHub prerelease does not establish npm's default-install `latest` tag. Outside release events, the action falls back to SemVer syntax: versions with a prerelease suffix use `edge`, and other versions use `latest`.
