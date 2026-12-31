---
standard: docs
owner: docs
tags: [docs]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a changelog entry

**STANDARD:** [Documentation](../standards/documentation.md)

## Why

Write a changelog entry so readers can see what changed for them and decide whether to upgrade. Recording the change while the details are fresh also gives the next release author a starting point.

## Steps

1. Open the project’s shared root `CHANGELOG.md`. For a new changelog using [`publish-repo`](https://github.com/tanaabased/actions/tree/v1/publish-repo), render the [changelog template](../templates/CHANGELOG.md.mtpl.txt). The template omits its marker because the release job prepends a new heading. For other workflows, follow the project’s release format.
2. Work on unreleased entries by default. [Select the changes](#select-the-changes), [write the entries](#write-the-entries) and [group them](#group-the-entries). Keep the release placeholders intact.

### Published entries

Include published entries only when the request explicitly selects a release, a range of releases or the whole changelog. Review without editing. When normalizing, tidy wording, formatting and grouping within each release. Preserve release headings, release order, links and meaning. Correct published facts only when explicitly requested and supported by evidence.

## Rules

### Select the changes

Check the project’s release history. A missing changelog or unavailable tags alone tell you nothing about earlier releases. When preparing the first release, including a prerelease, use this single entry and skip the writing and grouping rules below. The README introduces the project.

```md
- Initial payload delivery.
```

Keep existing first-release notes when normalizing history. A first `stable` release after an `edge` release counts as a later release.

For later releases, use the requested change, pull request or version range. For an open range, start at the latest applicable versioned tag reachable from the target revision (normally `HEAD`). On a maintenance branch, stay on that release line. Check remote tags when possible without updating local refs during review or preview. If history is incomplete, report the gap.

Include new capabilities, fixes, security changes, and other outcomes readers would notice. Routine dependency bumps, internal CI changes, and small documentation edits usually need an entry only when they change something a reader can do or needs to know. Check earlier sections for an existing entry about the same change. For a known release tag such as `v1.2.0`, inspect the range with `git log --oneline v1.2.0..HEAD`. [Revision ranges for `git log`](https://git-scm.com/docs/git-log)

### Write the entries

Use a dash bullet and start with a past-tense verb such as “Added” or “Fixed.” Describe the outcome in one sentence. Aim for under 150 visible characters before trailing issue or PR links. Name affected commands, packages, and versions in backticks. For a skill, use its declared name with a `$` prefix. Use plain language for a project-wide change.

Combine commits that deliver one outcome into a single bullet. Split distinct outcomes even when they shipped in one pull request. Append relevant issue or PR links on the same line. Look for those links in commit messages.

### Group the entries

In a catalog or monorepo, give each changed component an H3 under the release heading. Omit components without reader-visible changes. List a change that affects several components once under `### Shared` and name the affected components.

For a single product, usually keep up to five entries flat. At ten or more, prefer headings. In between, split when readers would want to jump to a particular group.

When a single product needs headings, group by change type by default. Use **Features**, **Improvements**, **Bug fixes** or **Notes** as needed. Switch to capabilities only when the change types still leave long lists that are hard to scan. For example, twenty bug fixes might be easier to browse under **Search**, **Export** and **Sync**.

Keep breaking changes and required upgrade steps easy to find. For example, retain a **Deprecations** heading when regrouping would bury migration instructions.

Use one level of H3s, omit empty groups and alphabetize bullets within each group or flat list. If a single product has only one useful group, keep the list flat.

## Examples

Suppose a pull request adds title search for saved reports, fixes CSV export dropping the final row, and refactors the internal query builder. The first two changes affect readers. Add the following entries under the existing unreleased heading:

```md
- Added title search for saved reports.
- Fixed `reports export` dropping the final row of CSV output.
```

In an actions catalog, the same release can cover several actions. Only the actions with changes appear below the unreleased heading.

```md
### `setup-bun`

- Added support for major versions in `.bun-version`.

### `setup-codex`

- Fixed a missing error message when installation fails.
```

Here are more examples of individual entries.

```md
- Added `$tanaab-vue-component-test-advisor` for rendered Vue tests.
- Added `PREPARE_RELEASE_VERSION` and the `resolved-version` action output so later steps can reuse the resolved release version.
- Fixed `version=dev` to fall back to `package.json.version` or `v0.0.0-unreleased.<sha>` when no matching tags exist.
- Updated `example-tool` to `1.2.3` and published it on the `edge` channel.
- Updated sync test workflows to validate unsigned (`sync-test`) and verified (`sync-test-verified`) branch flows. [#6](https://github.com/tanaabased/prepare-release-action/pull/6)
```

## Verification

Check grouping, order, formatting and links in the selected sections. Confirm that release headings, placeholders and out-of-scope entries are unchanged.

When preparing a first release, check for the initial entry above. For a coverage review, compare each selected release with its own diff, issues or pull requests. Check names and behavior, omissions, duplicates and unsupported claims. A formatting pass alone can’t establish coverage.

## Related material

- To check readiness and draft a release from the reviewed entries, see [Prepare a GitHub Release](https://github.com/tanaabased/canon/blob/main/guides/release-preparation.md).
