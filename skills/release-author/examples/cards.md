# Release Author cards

These examples use fictional data from `example/reports`. Each shows a separate request.

## Readiness

> ## 🔎 RELEASE READINESS
>
> **Ready to draft** · `example/reports` · `main` at `a31c490`
>
> - **Version** · `v1.4.2` → `v1.5.0` for the new CSV export.
> - **Status** · Regular non-Latest as requested. Neither `stable` nor `edge` should move.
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

## Preview

> ## 📋 RELEASE PREVIEW
>
> **Proposed draft** · `example/reports` · `main` at `a31c490`
>
> - **Version** · `v1.4.2` → `v1.5.0` for CSV export. The tag is available and release tests passed.
> - **Status** · Regular non-Latest. Both channels should stay put.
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
> - Intended status is regular non-Latest. Both channels should stay put.
>
> Review the notes and confirm the target is still `a31c490` before publishing.

## Published

> ## ✅ RELEASE PUBLISHED
>
> [v1.5.0](https://github.com/example/reports/releases/tag/v1.5.0) · `example/reports` · `main` at `a31c490`
>
> - Verified the tag commit and regular non-Latest status.
> - The npm job is running. We haven’t verified that `latest` and `edge` stayed put.

## Incomplete

> ## ⚠️ RELEASE INCOMPLETE
>
> **Draft creation unconfirmed** · `example/reports` · `main` at `a31c490`
>
> - The changelog reached `main`. GitHub timed out while creating the `v1.5.0` prerelease draft.
> - Check the repository's drafts for that tag before trying again.

## Failed

> ## ❌ RELEASE FAILED
>
> **Draft creation denied** · `example/reports` · `main` at `a31c490`
>
> - GitHub rejected creation of the `v1.5.0` prerelease draft. No release was published.
> - A maintainer with release access can use the prepared notes.
