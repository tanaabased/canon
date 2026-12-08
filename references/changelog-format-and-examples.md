# Changelog Format And Examples

Use this reference when drafting or standardizing `CHANGELOG.md` entries.

## Unreleased Heading

When the repo follows the shared [`prepare-release`](https://github.com/tanaabased/actions/blob/main/prepare-release/README.md) contract, the top line must be:

```md
## {{ UNRELEASED_VERSION }} - [{{ UNRELEASED_DATE }}]({{ UNRELEASED_LINK }})
```

Keep that line exact so CI can stamp the unreleased section correctly.

## Entry Rules

- By default, only mutate the upcoming unreleased bullets under the unreleased heading.
- Treat older released sections as read-only unless the user explicitly asks to standardize, correct, or rewrite historical release notes.
- If the user does not state the changelog scope or source, derive the unreleased bullets from the commits between `HEAD` and the most recent versioned tag after refreshing tags when possible.
- Check prior released sections and avoid duplicating a bullet that is already represented there.
- Prioritize new features, bug fixes, security updates, and other changes that materially affect end users or developers.
- Omit low-signal changes by default, including non-breaking dependency updates, small documentation edits, and DevOps churn that does not materially change the user or developer experience.
- Use `-` bullets only.
- Keep bullets alphabetized within each version section.
- Start each bullet with a past-tense verb such as `Added`, `Fixed`, `Removed`, or `Updated`.
- Keep bullets as concise as possible. Aim for under 150 visible characters before any trailing issue or PR link markup.
- Split a long change into multiple bullets when that reads more cleanly than one overloaded line.
- If one unreleased list becomes too large to scan comfortably, group bullets under short `###` subsections such as `### New Features`, `### Bug Fixes`, or `### Developer Notes`.
- When a change belongs to a specific component, name it by the identifier readers use and put that identifier in backticks. For a skill, prefix its declared `name` with `$`, as in `$tanaab-vue-author`. For a package, module, or command, use its published package name, import path, or invocation. Describe project-wide changes in plain language when they have no single owner. Follow [machine-name formatting](../standards/documentation-standards.md#machine-names-and-versions) for other identifiers and versions.
- Mine commit messages for issue or PR links when the scope comes from commit history.
- When a bullet can be matched confidently to one or more PRs or issues, append all relevant linked references on the same line.

## Example Bullets

These examples show the intended shape, including release-action entries from the existing changelog contract.

```md
- Added component testing guidance to `$tanaab-vue-author`.
- Added `PREPARE_RELEASE_VERSION` and the `resolved-version` action output so later steps can reuse the resolved release version.
- Fixed `version=dev` to fall back to `package.json.version` or `v0.0.0-unreleased.<sha>` when no matching tags exist.
- Updated `example-tool` to `1.2.3` and published it on the `edge` channel.
- Updated sync test workflows to validate unsigned (`sync-test`) and verified (`sync-test-verified`) branch flows. [#6](https://github.com/tanaabased/prepare-release-action/pull/6)
```

## Notes

- Prefer user-facing outcome language over implementation diary language.
- Preserve the repo's existing section structure unless the task explicitly changes the changelog format.
