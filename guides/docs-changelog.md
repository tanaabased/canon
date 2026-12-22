---
standard: docs
owner: docs
tags: [docs, changelog]
status: needs-review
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

1. Open the project’s `CHANGELOG.md`. For a new changelog using [`prepare-release`](https://github.com/tanaabased/actions/blob/main/prepare-release/README.md), render the [changelog template](../templates/CHANGELOG.md.mtpl.txt). Otherwise follow the project’s release format.
2. [Select the changes](#select-the-changes) and [write the entries](#write-the-entries) in the unreleased section. Preserve the exact release placeholders and existing sections. Edit released entries only when explicitly correcting history.

## Rules

### Select the changes

Inspect the existing changelog and use the requested change, pull request, or version range. When the range is open, check the latest versioned tag against the remote if possible and review the commits from that tag through `HEAD`. During review or preview, inspect remote tags without updating local refs. If the tag or part of the history is unavailable, identify the gap before claiming the entries cover a release.

Include new capabilities, fixes, security changes, and other outcomes readers would notice. Routine dependency bumps, internal CI changes, and small documentation edits usually need an entry only when they change something a reader can do or needs to know. Check earlier sections for an existing entry about the same change. For a known release tag such as `v1.2.0`, inspect the range with `git log --oneline v1.2.0..HEAD`. [Git log revision ranges](https://git-scm.com/docs/git-log)

### Write the entries

Use a dash bullet and start with a past-tense verb such as “Added” or “Fixed.” Describe the outcome in one sentence. Aim for under 150 visible characters before trailing issue or PR links. Name affected commands, packages, and versions in backticks. For a skill, use its declared name with a `$` prefix. Use plain language for a project-wide change.

Alphabetize bullets within each section. If the unreleased list is too long to scan, group related entries under short headings such as `### Bug fixes`. Keep bullets alphabetical within each group. Append the relevant issue or PR links on the same line when the change evidence identifies them.

Split a long change into multiple bullets when that reads more cleanly than one overloaded line. When the scope comes from Git history, use the commit messages to find relevant issue and PR links.

## Examples

Suppose a pull request adds title search for saved reports, fixes CSV export dropping the final row, and refactors the internal query builder. The first two changes affect readers. Add the following entries under the existing unreleased heading:

```md
- Added title search for saved reports.
- Fixed `reports export` dropping the final row of CSV output.
```

These examples show the intended shape, including release-action entries from the existing changelog contract.

```md
- Added component testing guidance to `$tanaab-vue-advisor`.
- Added `PREPARE_RELEASE_VERSION` and the `resolved-version` action output so later steps can reuse the resolved release version.
- Fixed `version=dev` to fall back to `package.json.version` or `v0.0.0-unreleased.<sha>` when no matching tags exist.
- Updated `example-tool` to `1.2.3` and published it on the `edge` channel.
- Updated sync test workflows to validate unsigned (`sync-test`) and verified (`sync-test-verified`) branch flows. [#6](https://github.com/tanaabased/prepare-release-action/pull/6)
```

## Verification

Read each entry against the underlying diff, issue, or PR. Check the command name, affected behavior, and linked change. Check the order, formatting and links. Look for omissions and duplicate outcomes. Combine fragmented entries about the same change and remove details that don’t help readers. Confirm that previous releases and the machine-readable heading are intact.
