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

1. [Check readiness](#check-readiness) on the repository’s default branch. For [maintenance releases](../standards/releases.md#delivery), check the requested maintenance branch or earlier revision instead. For a readiness or next-tag question, report what you found and stop here.
2. For a draft, confirm the clean checkout points at the intended repository and fetch tags. For a branch, switch to it, pull with fast-forward only and confirm the commit matches the remote head. For a fixed revision, check out the reviewed commit. Repeat the checks against that revision.
3. Correct missing entries using the [selected changelog guide](#select-the-changelog-guide). Deliver authorized corrections through the project's normal review or push process. Use the [commit convention](./work-commit-subject.md) for issue-backed changes. Wait until the correction reaches the target, then recheck the revision and its checks.
4. [Prepare the draft](#prepare-the-draft). [Verify it](#verification) and give the publisher the draft URL, reviewed commit and intended status. Leave it unpublished unless publication was explicitly requested.

### Check readiness

- Record the exact remote commit and target branch, if any. Record the working tree state separately. Inspect the target with read-only queries and existing refs. If a publisher writes back to a branch, verify that the intended branch points at the reviewed commit and that the publisher targets that branch.
- Inspect `package.json`, workspace manifests and the release workflow. Check that the intended packages are covered and that publication triggers the expected jobs. Look for `release.published` in `.github/workflows/release.yml` or `release.yaml`, or verify the project's documented alternative.
- Check that the package version is valid SemVer. Compare it with the latest applicable versioned tag reachable from the target. For workspaces, verify that the workflow stamps every selected package with the same project version. A private coordinator's version cannot establish the release version. Stop if the base is ambiguous or the workflow cannot stamp the selected packages.
- [Select the changelog guide](#select-the-changelog-guide) and compare the changes since that tag with the unreleased section of `CHANGELOG.md`. For a first release, confirm the starting version and release history. Accept the selected guide’s initial entry without a feature list. Require release notes unless the caller explicitly supplies their own or requests an empty body.
- Follow [Versioning](../standards/releases.md#versioning) and [Cadence](../standards/releases.md#cadence). Honor a valid explicit version or explain the proposed bump. Never invent a prerelease suffix. Check the exact remote tag and existing GitHub releases, including drafts. A failed lookup leaves availability unknown.
- Honor the requested [GitHub release status](../standards/releases.md#github-releases). If unspecified, propose a regular non-Latest release for an older line under maintenance. For the current line, generally propose a prerelease for a version like `2.1.0-beta.1` and Latest for a version like `2.1.0`.
- Compare the intended [channels and rolling tags](../standards/releases.md#channels) with what each publisher will actually update. Flag any unintended movement before publishing. Some publishers send every non-Latest release to `edge`, including maintenance releases.
- Check the required validation results for the same commit. Report known blockers separately from missing or stale evidence.

### Select the changelog guide

At the release revision, use the repository’s root `CHANGELOG.md` for all components. Follow the rules and resource links in `contributors/changelog.md` at the repository root. Use [Write a changelog entry](./docs-changelog.md) only when that guide is absent.

If the project guide is empty or unreadable, or you can't confirm whether it exists, report the gap and pause work that depends on it. Keep checking unrelated release requirements.

### Prepare the draft

Use the unreleased entries for the body unless the caller supplied an alternative. Preserve subheadings and links. Drop the unreleased heading, placeholders and previous releases.

Recheck the target commit, tag and drafts immediately before creation. If the target moved, reassess it first. If a draft already exists, inspect it and confirm whether to resume. When using [`gh release create`](https://cli.github.com/manual/gh_release_create), pass the reviewed branch or full commit SHA to `--target` and select the matching flags.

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

A project at `v1.4.2` adds CSV export. The team wants to publish the version without moving `stable` or `edge`. Propose `v1.5.0` and select regular non-Latest. For this example, `repo` is the verified `OWNER/REPO`, `target` is the reviewed branch and `notes` is the path to the reviewed body.

```sh
# should create an unpublished draft for the reviewed branch
gh release create v1.5.0 --repo "$repo" --target "$target" --title v1.5.0 --draft --latest=false --notes-file "$notes"

# should show the saved draft for comparison
gh release view v1.5.0 --repo "$repo" --json url,tagName,name,targetCommitish,isDraft,isPrerelease,body
```

## Verification

- **Readiness.** Report ready, blocked or uncertain. Include the revision, base tag, proposed version, status, checks and outstanding evidence. A successful rehearsal covers only the steps it ran.
- **Draft.** Compare the saved tag, title, target, draft and prerelease flags and body with the proposal. Record Latest as intent. [Release view](https://cli.github.com/manual/gh_release_view) doesn't return `isLatest`.
- **Publication.** Immediately before publishing, check that the draft, target commit, intended status and checks still match the reviewed result. After publication, verify the tag's commit and the release node's `isDraft`, `isPrerelease` and `isLatest` through GitHub GraphQL.
- **Delivery.** Report each [destination’s result](../standards/releases.md#delivery) separately. Verify published versions, repository updates and channel tags against the intended release. Distinguish publication from installation and activation.
- **Recovery.** Check what already landed before recommending a retry. Use the original commit for missing work. If only a tag update failed, repair just that tag with approval. Never overwrite a newer promotion or republish an existing version.
