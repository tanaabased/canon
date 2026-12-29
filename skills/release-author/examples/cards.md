# Release Author cards

These examples use fictional data from `example/reports`. Each shows a separate request.

## Readiness

> ## 🔎 RELEASE READINESS
>
> **Ready to draft** · `example/reports` · `main` at `a31c490`
>
> - **Version** · `v1.4.2` → `v1.5.0` for the new CSV export.
> - **Status** · Latest. Both `stable` and `edge` should advance.
> - **Evidence** · The changelog covers the export, the tag is available and release tests passed at `a31c490`.
>
> No changes made.

## Blocked readiness

> ## 🔎 RELEASE READINESS
>
> **Blocked** · `example/reports` · `main` at `a31c490`
>
> - **Conflict** · The requested `v1.5.0` tag already points to `701dc92`.
> - **Unverified** · Draft visibility is unavailable for this account.
>
> Check the existing release before choosing a new tag. No changes made.

## Setup

> ## ✅ RELEASE SETUP
>
> **Ready for a pull request** · `example/reports`
>
> - Verified `package.json` and the repository-only release and rehearsal workflows.
> - Linked `docs/contributing/releases.md` from `AGENTS.md` and `CONTRIBUTING.md`.
>
> The PR rehearsal is pending. No draft created.

## Preview

> ## 📋 RELEASE PREVIEW
>
> **Proposed draft** · `example/reports` · `main` at `a31c490`
>
> - **Version** · `v1.4.2` → `v1.5.0-beta.1` to try CSV export. The tag is available and release tests passed.
> - **Status** · Prerelease. Only `edge` should move.
>
> ### Release notes
>
> - Added CSV export for selected rows.
>
> No changes made. Creating the draft would leave it unpublished.

## Draft

> ## ✅ RELEASE DRAFT
>
> [v1.5.0](https://github.com/example/reports/releases/12345) · `example/reports` · `main` at `a31c490`
>
> - Verified the draft flag, title, tag, branch, prerelease setting and body.
> - Intended status is Latest. Both channels should advance.
>
> Review the notes and confirm the target is still `a31c490` before publishing.

## Published

> ## ✅ RELEASE PUBLISHED
>
> [v1.4.3](https://github.com/example/reports/releases/tag/v1.4.3) · `example/reports` · `maintenance/1.x` at `a31c490`
>
> - Verified the tag commit and regular non-Latest status.
> - Repository sync succeeded. The `npm` job is running. We haven’t verified that `latest` and `edge` stayed put.

## Incomplete

> ## ⚠️ RELEASE INCOMPLETE
>
> **Draft creation unconfirmed** · `example/reports` · `main` at `a31c490`
>
> - GitHub timed out while creating the `v1.5.0-beta.1` prerelease draft.
> - Check the repository's drafts for that tag before trying again.

## Failed

> ## ❌ RELEASE FAILED
>
> **Draft creation denied** · `example/reports` · `main` at `a31c490`
>
> - GitHub rejected creation of the `v1.5.0-beta.1` prerelease draft. No release was published.
> - A maintainer with release access can use the prepared notes.
