---
standard: release
owner: release
tags: [release, publishing]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Prepare a GitHub Release

**STANDARD:** [Releases](../standards/releases.md)

## Why

Check the changes that will ship before choosing a tag. A draft gives the publisher a chance to review the target, release notes and intended channels before GitHub starts deployment.

## Before you start

Identify the GitHub repository and the package you intend to release. You'll need read access to the target revision, tags, release records and checks. Drafting also requires permission to create releases and a clean checkout for any local preparation. The examples use `git` and require you to sign in with `gh`.

## Steps

1. [Check readiness](#check-readiness) against the requested branch or the repository's default branch. For a readiness or next-tag question, report what you found and stop here.
2. For a draft, confirm the clean checkout points at the intended repository. Switch to the target branch, update it with a fast-forward pull and fetch tags. Confirm its commit matches the remote head. Repeat the checks against that revision.
3. Correct missing entries using the [selected changelog guide](#select-the-changelog-guide). Deliver authorized corrections through the project's normal review or push process. Use the [commit convention](./work-commit-subject.md) for issue-backed changes. Wait until the correction reaches the target, then recheck the revision and its checks.
4. [Prepare the draft](#prepare-the-draft). [Verify it](#verification) and give the publisher the draft URL, reviewed commit and intended status. Leave it unpublished unless publication was explicitly requested.

### Check readiness

- Record the target branch and exact remote commit. Record the working tree state separately. Inspect the target with read-only queries and existing refs.
- Inspect `package.json`, workspace manifests and the release workflow. Check that the intended packages are covered and that publication triggers the expected jobs. Look for `release.published` in `.github/workflows/release.yml` or `release.yaml`, or verify the project's documented alternative.
- Check that the package version is valid SemVer. Compare it with the latest applicable versioned tag reachable from the target. For workspaces, confirm package selection, version strategy and tag pattern. A private coordinator's version cannot establish the release version. Stop if the base is ambiguous or the workflow cannot stamp the selected packages.
- [Select the changelog guide](#select-the-changelog-guide) and compare the changes since that tag with the unreleased section of `CHANGELOG.md`. For a first release, confirm the starting version and check the initial history. Require release notes unless the caller explicitly supplies their own or requests an empty body.
- Apply [Versions and approval](../standards/releases.md#versions-and-approval). Honor a valid explicit version or explain the proposed bump. Check the exact remote tag and existing GitHub releases, including drafts. A failed lookup leaves availability unknown.
- Choose the GitHub status independently using [Channels](../standards/releases.md#channels). Identify the expected destinations and check the required validation results for the same commit. Report known blockers separately from missing or stale evidence.

### Select the changelog guide

At the release revision, start in the directory containing each `CHANGELOG.md`. Look for `contributors/changelog.md` there and in each parent up to the repository root. Use the nearest match and follow its rules and resource links. Use [Write a changelog entry](./docs-changelog.md) only when no match exists.

If the nearest guide is empty or unreadable, or you can't confirm whether it exists, report the gap and pause work that depends on it. Keep checking unrelated release requirements.

### Prepare the draft

Use the unreleased entries for the body unless the caller supplied an alternative. Preserve subheadings and links. Drop the unreleased heading, placeholders and previous releases.

Recheck the target commit, tag and drafts immediately before creation. If the target moved, reassess it first. If a draft already exists, inspect it and confirm whether to resume. When using [`gh release create`](https://cli.github.com/manual/gh_release_create), select the matching flags.

| Intended GitHub status | Draft flags                           |
| ---------------------- | ------------------------------------- |
| Regular Latest         | `--draft --latest`                    |
| Regular non-Latest     | `--draft --latest=false`              |
| Prerelease             | `--draft --prerelease --latest=false` |

## Rules

- Keep readiness and previews read-only. Don't switch branches, fetch, pull, edit files or update refs.
- Use the same tag and title, such as `v1.5.0`. Never reuse or move an existing tag for a new release.
- Leave version stamping to the release workflow. Keep local changes limited to agreed changelog corrections.
- Publish only the reviewed draft. If the reviewed commit is unknown or the branch moved, establish readiness for the current revision and get approval for the changed release first.

## Examples

A project at `v1.4.2` adds CSV export. The team wants a regular release on `edge` only. Propose `v1.5.0` and select regular non-Latest. For this example, `repo` is the verified `OWNER/REPO`, `target` is the reviewed branch and `notes` is the path to the reviewed body.

```sh
# should create an unpublished draft for the reviewed branch
gh release create v1.5.0 --repo "$repo" --target "$target" --title v1.5.0 --draft --latest=false --notes-file "$notes"

# should show the saved draft for comparison
gh release view v1.5.0 --repo "$repo" --json url,tagName,name,targetCommitish,isDraft,isPrerelease,body
```

## Verification

- **Readiness.** Report ready, blocked or uncertain. Include the revision, base tag, proposed version, status, checks and outstanding evidence. A successful rehearsal covers only the steps it ran.
- **Draft.** Compare the saved tag, title, target, draft and prerelease flags and body with the proposal. Record Latest as intent. [Release view](https://cli.github.com/manual/gh_release_view) doesn't return `isLatest`.
- **Publication.** Immediately before publishing, check that the draft, target commit, intended status and checks still match the reviewed result. After publication, verify the tag's commit and the release node's `isDraft`, `isPrerelease` and `isLatest` through GitHub GraphQL. Report deployment separately using the [destination results](../standards/releases.md#delivery-and-recovery).
