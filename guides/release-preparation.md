---
standard: release
owner: release
tags: [release, publishing]
status: complete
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

These release requirements apply to projects we control. If the project is external or ownership is unclear, follow the maintainer’s release process and ask before adopting Canon defaults.

Identify the repository, release line and destinations. You need read access to the target revision, tags, releases, drafts and checks. Creating or publishing a draft requires release access. The command examples use an authenticated `gh`.

## Steps

1. [Check readiness](#check-readiness) on the default branch or the requested [maintenance branch or earlier revision](../standards/releases.md#delivery). For a readiness or next-tag question, stop after reporting the result.
2. If setup is missing, use the [inventory](#inventory). Send changelog corrections through the project’s usual review process. Recheck the target and checks once the changes land.
3. [Prepare the draft](#prepare-the-draft). [Verify it](#verification) and give the publisher the URL, reviewed commit and intended status.
4. Only when authorized, [publish the reviewed draft](#publish-the-draft) and [verify each destination](#verification).

### Check readiness

- Record the exact remote commit and target branch, if any. Local changes won’t ship. Confirm the branch receiving the release commit points at the reviewed revision. For a fixed SHA, verify the workflow explicitly targets the correct branch.
- Check the root `package.json` for the owner’s scoped project name and a SemVer version. Compare it with the latest applicable versioned tag reachable from the target. For a first release, confirm the starting version against the project’s history. Resolve conflicts before choosing a tag.
- Check the workflow at that revision. Publishing must update the repository and trigger each configured destination independently. Check that workspace packages, generated files and host manifests use the same project version.
- [Select the changelog guide](#select-the-changelog-guide). Compare the unreleased entries with the changes since the base tag. Flag missing, duplicate, inaccurate or overstated claims. Accept the guide’s first-release entry without a feature list. Resolve material discrepancies before drafting, even if the release notes are supplied separately.
- Follow [Versioning](../standards/releases.md#versioning) and [Cadence](../standards/releases.md#cadence). Honor a valid explicit version or explain the proposed bump. Never invent a prerelease suffix. Check the exact remote tag and existing releases, including drafts. A failed lookup leaves availability unknown.
- Confirm the [GitHub release status](../standards/releases.md#github-releases). Generally propose Latest for `2.1.0`, prerelease for `2.1.0-beta.1` and regular non-Latest for an older line. Compare the intended [channels and rolling tags](../standards/releases.md#channels) with each publisher’s behavior. Resolve unintended movement before publishing.
- Check required validation for the same commit. Separate known blockers from missing or stale evidence.

### Select the changelog guide

At the release revision, use the repository’s root `CHANGELOG.md` for all components. Follow the repository’s `contributing/changelog.md` under its documentation source directory (`docs/` by default or the VitePress site root plus any configured `srcDir`). Use [Write a changelog entry](./docs-changelog.md) only when that guide is absent.

If the project guide is empty or unreadable, or you can’t confirm whether it exists, pause work that depends on it. Keep checking unrelated requirements.

### Prepare the draft

Use the unreleased entries for the body unless the publisher supplied an alternative or explicitly requested an empty body. Preserve subheadings and links. Drop the unreleased heading, placeholders and previous releases.

Recheck the commit, tag and drafts immediately before creation. Reassess a moved target. If a draft already exists, inspect it and confirm whether to resume. With [`gh release create`](https://cli.github.com/manual/gh_release_create), pass the reviewed branch or full commit SHA to `--target`. Use the tag as the title.

| Intended status    | Create draft                          | Publish existing draft                      |
| ------------------ | ------------------------------------- | ------------------------------------------- |
| Latest             | `--draft --latest`                    | `--draft=false --latest`                    |
| Regular non-Latest | `--draft --latest=false`              | `--draft=false --latest=false`              |
| Prerelease         | `--draft --prerelease --latest=false` | `--draft=false --prerelease --latest=false` |

### Publish the draft

Reopen the verified draft in GitHub Releases. Recheck the commit, body, tag, title, status and checks. Confirm the prerelease and Latest choices and select **Publish release**. With [`gh release edit`](https://cli.github.com/manual/gh_release_edit), use the existing tag, `--repo OWNER/REPO` and the matching publish flags above. Latest takes effect on publication.

## Inventory

Start with these files at the repository root. Reuse equivalent workflows, including `.yaml` files. Preserve existing destinations, gates and permissions.

| Destination                              | Template                                                | When needed                                                                         | Ownership |
| ---------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------- | --------- |
| `.github/workflows/pr-release-tests.yml` | [Rehearsal](../templates/pr-release-tests.yml.mtpl.txt) | Rehearse each job on pull requests without publishing credentials.                  | `starter` |
| `.github/workflows/release.yml`          | [Release](../templates/release.yml.mtpl.txt)            | Publish on `release.published`. Confirm the sync branch and authorized secret name. | `starter` |
| `package.json`                           | [Project manifest](../templates/package.json.mtpl.txt)  | Every release project, including private workspace roots.                           | `starter` |

The root manifest needs only a scoped `name` and `version`, for example `{"name": "@tanaab/reports", "version": "1.4.2"}`. Confirm the owner’s package namespace separately from the GitHub login. Preserve established package identities. Add `private: true` if the root must never publish to `npm`.

Use [`publish-repo`](https://github.com/tanaabased/actions/tree/v1/publish-repo) once to stamp and synchronize the version, changelog and tracked artifacts. By default it writes to the branch named by the release target. For a SHA target, configure `sync-branch` explicitly. Rehearse it with `dry-run: true`. Keep the same preparation commands in both jobs. Use `PREPARE_RELEASE_VERSION` for extra files that need the version before automatic stamping.

Add independent registry jobs only where the project ships. They use [`prepare-release`](https://github.com/tanaabased/actions/tree/v1/prepare-release) to prepare their own checkout without pushing. Check the rehearsal and actual release use the same inputs apart from synthetic release data and publication credentials.

## Rules

- Keep readiness and previews read-only. Don’t switch branches, fetch, pull, edit files or update refs.
- Never reuse an existing version tag for a new release. Leave version stamping and tag synchronization to the release workflow.
- Publish only the reviewed draft. If the commit is unknown or the branch moved, establish readiness and get approval for the changed release first.

## Examples

The `1.x` line needs a fix while `2.x` remains Latest. For this example, `repo` is the verified `OWNER/REPO` and `notes` points to the reviewed body.

```sh
# should create an unpublished draft for the maintenance branch
gh release create v1.4.3 --repo "$repo" --target maintenance/1.x --title v1.4.3 --draft --latest=false --notes-file "$notes"

# should show the saved draft for comparison
gh release view v1.4.3 --repo "$repo" --json url,tagName,name,targetCommitish,isDraft,isPrerelease,body
```

After approval and a final check, publish the draft.

```sh
# should publish the maintenance release without moving Latest
gh release edit v1.4.3 --repo "$repo" --draft=false --latest=false
```

## Verification

- **Readiness.** Report ready, blocked or uncertain. Include the revision, base tag, proposed version, status, checks and outstanding evidence. A successful rehearsal covers only the steps it ran.
- **Draft.** Compare the saved tag, title, target, draft and prerelease flags and body with the proposal. Record Latest as intent. [`gh release view`](https://cli.github.com/manual/gh_release_view) doesn't return `isLatest`.
- **Publication.** Immediately before publishing, check that the draft, target commit, intended status and checks still match the reviewed result. After publication, compare the release workflow’s source SHA with the reviewed commit. Verify the release node’s `isDraft`, `isPrerelease` and `isLatest` through GitHub GraphQL.
- **Delivery.** Report each [destination’s result](../standards/releases.md#delivery) separately. For `publish-repo`, verify the release branch and version tag received the prepared commit based on the reviewed SHA. Check the stamped files, published versions and channel tags. Distinguish publication from installation and activation.
- **Recovery.** Check what already landed before recommending a retry. Use the original commit for missing work. If only a tag update failed, repair just that tag with approval. Never overwrite a newer promotion or republish an existing version.

## Related material

- To configure release triggers, jobs, permissions or `sync-tags`, see [Write a GitHub Actions workflow](https://github.com/tanaabased/canon/blob/main/guides/ci-github-workflow.md#release-composition).
- To configure `npm` packaging, trusted publishing and channels, see [Configure `npm` releases](https://github.com/tanaabased/canon/blob/main/guides/release-npm-package.md).
- To configure ClawHub publication for an OpenClaw plugin, see [Configure ClawHub releases](https://github.com/tanaabased/canon/blob/main/guides/release-clawhub-package.md).
- To choose the rolling tags an action or catalog exposes to callers, see [Build a GitHub Action](https://github.com/tanaabased/canon/blob/main/guides/code-github-action.md#distribution).
