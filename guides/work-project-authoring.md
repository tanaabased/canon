---
standard: work
owner: work
tags: [work, projects, issues, labels]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Set up a GitHub project repository

**STANDARD:** [Work](../standards/work.md)

## Why

A project needs a repository where contributors can open issues, review changes and merge work. Check the organization's issue definitions first so a new repository can use them from day one.

## Before you start

Identify the exact `OWNER/REPO` and what should change. Use Bun and sign in with `gh` using an account that can access the target. Run the commands from the directory containing this guide. Replace `acme` and `acme/widgets` with the actual organization and repository.

## Steps

1. **Check the target.** For creation or full normalization, inspect the [repository settings](../references/work-repository-settings.json) and the owner's [issue definitions](../references/work-task-management-schema.json) before writing. For a narrower request, check just that area. For an inspection or preview, report findings and proposals only.
2. **Align the organization.** For an organization owner, use [Issue definitions](#issue-definitions) before creating or normalizing the repository. Record changes that require another administrator. Continue independent repository work when organization access is missing.
3. **Set up the repository.** Follow [Repository settings](#repository-settings). Include [About](#about) for creation or an explicit description or topics request.
4. **Check the result in the repository.** Inspect effective issue types and fields, then align [labels](#labels). Confirm the saved result under [Verification](#verification).
5. **Check private reporting.** For full Tanaab project setup or a policy request, check the [inventory](#inventory) before adding a local policy.

```sh
# should show the owner type, managed settings and any branch action
bun ../scripts/repository-policy.js inspect acme/widgets --json

# should check shared definitions even before the repository exists
bun ../scripts/project-issues.js inspect acme
```

### Issue definitions

Review the organization's issue types, fields and pins. The following commands preview each correction. To make an authorized change, repeat its command with `--apply`. Work in order and inspect again after each change. A missing prerequisite in a preview can clear after the preceding change.

```sh
# should list only missing fields marked createIfMissing
bun ../scripts/project-issues.js add-fields acme

# should preserve option identities, names and order
bun ../scripts/project-issues.js colors acme

# should show who would gain or lose access to managed fields
bun ../scripts/project-issues.js visibility acme

# should list outstanding pin changes and their Settings links
bun ../scripts/project-issues.js pins acme
```

Pins require GitHub Settings. Check the current selection against the preview, save only the agreed pin changes and rerun `pins`. Check organization default labels in Settings separately. Report missing or disabled types, unsupported field additions and conflicting definitions for manual resolution. Never replace a field to resolve a mismatch.

For a personal repository, skip organization settings. Only on an explicit account-wide request, use `bun ../scripts/project-issues.js personal OWNER/REPO` as the signed-in owner. Add `--apply` to create missing restricted fields. Check both the account and repository afterward.

### Repository settings

Use [repository-policy.js](../scripts/repository-policy.js) for the complete managed settings. Confirm a missing repository with its owner when access is uncertain. Creation makes a public repository with a README and configures it. Never use creation to recover from a failed read.

Manage contributor access through GitHub teams. In [`work-repository-settings.json`](../references/work-repository-settings.json), `collaborators` lists accounts that need at least Write access. Inherited access counts. Keep other contributors’ access intact.

Under `branches.main.protection`, use `restrictions` for accounts allowed to push to the default branch and `required_pull_request_reviews.bypass_pull_request_allowances` for those allowed to bypass pull requests. Review each list independently before normalization. Apply protection to administrators too. Review [GitHub’s special access for administrators and admin apps](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#restrict-who-can-push-to-matching-branches).

```sh
# should create the agreed public repository using the About proposal below
bun ../scripts/repository-policy.js create acme/widgets --metadata /path/to/about.json --json
```

New projects start on `main` with no named required checks. Choose which checks GitHub should require for the project. Normalization preserves existing check names and their providers.

For an **existing** repository, review the diff and use the command below. It protects the current default branch, even when a separate `main` branch exists. Add `--initialize` to create an initial README in an empty repository.

Use `--rename-default` only for an agreed rename to `main`. Check affected clones and workflow references first. If `main` already exists, resolve the branch choice separately.

```sh
# should align managed settings and leave About unchanged
bun ../scripts/repository-policy.js apply acme/widgets --json
```

The push restrictions require an organization owner. Personal repositories still support inspection, About changes and labels. A pending collaborator invitation leaves configuration incomplete. Wait for effective access before continuing with protection.

### About

Use the project brief, README and code to propose a one-line description beginning with `Tanaab-based ` and three useful primary topics. Explain the choices. Preserve additional topics unless removal is agreed. Topics can reveal private project details.

Save a proposal like the [example](#examples) outside the repository. For an existing project, copy `current` from the first command. Set `desired.topics` to the **complete** final list.

```sh
# should read the existing description and topics
bun ../scripts/repository-policy.js inspect-metadata acme/widgets --json

# should show additions and removals without writing
bun ../scripts/repository-policy.js inspect-metadata acme/widgets --metadata /path/to/about.json --json

# should apply the agreed proposal to the existing repository
bun ../scripts/repository-policy.js apply-metadata acme/widgets --metadata /path/to/about.json --json
```

### Labels

Use [project-issues.js](../scripts/project-issues.js) to compare label definitions. For a batch, preview the organization with `labels acme` or list the repositories. Apply only to explicit repository names. Organization defaults affect new repositories. Existing repositories need their own updates.

```sh
# should show the effective schema and classify existing labels
bun ../scripts/project-issues.js inspect acme/widgets

# should preview creates and definition updates without renaming or deleting labels
bun ../scripts/project-issues.js labels acme/widgets

# should update and verify the selected repository after review
bun ../scripts/project-issues.js labels acme/widgets --apply
```

## Inventory

| Destination   | Template                                         | When needed                                                                | Ownership |
| ------------- | ------------------------------------------------ | -------------------------------------------------------------------------- | --------- |
| `SECURITY.md` | [SECURITY.md](../templates/SECURITY.md.mtpl.txt) | Offer during Tanaab project setup when the project has no security policy. | `starter` |

Look for `SECURITY.md` in `.github/`, the repository root and `docs/` on the default branch and in the checkout. Keep existing policies, including inherited ones. For Tanaab projects, flag missing private reporting instructions or a reporting address that differs from the starter. If no policy exists, offer to copy the starter to the repository root. The settings commands leave policy files alone.

## Rules

- Organization fields and pins affect every project under that owner. Respect the requested scope and the permissions of the current account. Skip and report unavailable actions. Keep working on independent, authorized changes.
- Keep existing issue values, custom fields, unrelated labels and all issue and pull request associations. Changing an issue belongs to issue authoring.
- Recheck a changed proposal before applying it. Stop the affected sequence on a denial, incomplete read or uncertain write. Keep the repository and verify what changed before resuming.

## Examples

For a new CSV export tool, save this proposed `about.json`. Use `null` for `current` only during creation.

```json
{
  "target": "acme/widgets",
  "current": null,
  "desired": {
    "description": "Tanaab-based CSV export for selected table rows.",
    "topics": ["csv", "export", "tables"]
  }
}
```

If you can create the repository but lack permission to add an organization field, finish the allowed settings and labels. Report the missing field and the organization that owns it.

## Verification

For a new `SECURITY.md`, check the rendered instructions and email link against the agreed private reporting route. After publication, confirm GitHub shows the intended policy.

Repeat the applicable inspections. Compare the saved settings, About values and labels with the agreed changes. Verify organization definitions and effective repository fields separately. A partial field list only proves what was visible. Record manual checks and outstanding work separately. For batches, reconcile each target and resume with only the remaining repositories.
