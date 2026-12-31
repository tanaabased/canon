---
standard: release
owner: release
tags: [release, packaging, publishing]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Configure ClawHub releases

**STANDARD:** [Releases](../standards/releases.md)

## Why

A native OpenClaw plugin can install from `npm` and still be missing from ClawHub. Give ClawHub its own job so you can test and retry that delivery independently.

## Before you start

Confirm the plugin ID, ClawHub listing, publisher handle and directory containing the built package. The handle can differ from the `npm` scope. A maintainer needs a GitHub Actions secret with publishing access to that handle for live releases.

The [publisher](https://github.com/tanaabased/actions/tree/v1/publish-clawhub) installs the CLI. Reuse an existing pin. For a Bun project that needs one, run this from the package directory the action reads.

```sh
# should pin the CLI for both rehearsal and publication
bun add --dev --exact clawhub
```

## Steps

1. Select `publish-clawhub` in the [release template](../templates/release.yml.mtpl.txt) for `.github/workflows/release.yml` and the [rehearsal template](../templates/pr-release-tests.yml.mtpl.txt) for `.github/workflows/pr-release-tests.yml`. Keep repository and `npm` jobs independent. In existing workflows, merge only the relevant job or steps and preserve local gates.
2. Follow the [package steps](../templates/release-package-steps.yml.mtpl.txt) in each job. Check out the event commit, prepare the version and build with lifecycle scripts disabled during dependency installation and packing. If the manifest declares a version, stamp it with `PREPARE_RELEASE_VERSION` or regenerate it from the prepared source. Match the `npm` job’s preparation and archive checks.
3. Pack the directory that contains both manifests with [npm-pack](https://github.com/tanaabased/actions/tree/v1/npm-pack). Check that archive and pass its path to the [dry run](#examples). For pull requests, use the template’s synthetic release inputs and stop after the dry run.
4. On `release.published`, pass the same archive and owner to the live step. Supply the token only there. Keep `contents: read` for automatic tag selection.

## Rules

- Each registry packs its own archive from the same release commit. Keep the source repository and commit accurate when using a reusable workflow.
- Leave `tags` unset on release events so [GitHub release status](../standards/releases.md#github-releases) controls the channels. Latest moves `latest` and `edge`. A prerelease moves only `edge`. Other releases use `release-<release ID>` and move neither.
- Keep publication off pull requests. A successful dry run proves neither publisher access nor live delivery.

## Examples

After the archive check, use the first step in both jobs. Include the second only in the release job. Replace `tanaab` and `CLAWHUB_TOKEN` with the confirmed handle and secret name.

```yaml
- name: Dry-run ClawHub publication
  uses: tanaabased/actions/publish-clawhub@v1
  with:
    tarball: ${{ steps.pack.outputs.tarball-path }}
    owner: tanaab
    dry-run: true
- name: Publish ClawHub
  uses: tanaabased/actions/publish-clawhub@v1
  with:
    tarball: ${{ steps.pack.outputs.tarball-path }}
    owner: tanaab
    clawhub-token: ${{ secrets.CLAWHUB_TOKEN }}
```

## Verification

- **Archive.** Extract the tarball outside the checkout. Check the package name and version, native plugin ID, declared manifest version, plugin family, `openclaw.compat.pluginApi` and `openclaw.build.openclawVersion`. Resolve each shipped runtime entry with consumer dependencies. Fix mismatches before publication.
- **Rehearsal.** Confirm a pull request run checked and dry-ran the same archive without the publishing secret. Check the release job for an intervening rebuild or repack.
- **Delivery.** After an approved release, verify the listing, owner, version, source commit and tags in ClawHub. Check installation separately. If publication times out, check the original attempt before retrying. Retry only a confirmed missing delivery from the original commit.

## Related material

- To verify registration and exercise an installed plugin, see [Build an OpenClaw plugin](https://github.com/tanaabased/canon/blob/main/guides/code-openclaw-plugin.md).
- To configure the other registry job, see [Configure `npm` releases](https://github.com/tanaabased/canon/blob/main/guides/release-npm-package.md).
- To coordinate publication across destinations, see [Prepare a GitHub Release](https://github.com/tanaabased/canon/blob/main/guides/release-preparation.md).
