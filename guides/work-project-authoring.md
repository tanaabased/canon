---
standard: work
owner: work
tags: [work, project, issues]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Set up a GitHub project repository

**STANDARD:** [Work](../standards/work.md)

## Why

Set up a GitHub repository where contributors can file issues, review changes and merge work under the project’s branch protections.

## Before you start

Install Bun and sign in with `gh`. Run commands from this guide’s directory. The examples use `acme` as a placeholder for a managed organization. Substitute the exact owner and repository before running them.

## Steps

Check each repository before proposing Canon changes, even in a batch. Follow an explicit adoption decision for this task first, then the **Canon** policy in the root `AGENTS.md`. Otherwise, skip forks used to contribute upstream and use the [owner defaults](../references/project-canon.json) for other repositories. Skip unlisted owners. Set aside forks of unclear purpose for confirmation.

Include repositories marked `apply` and leave out those marked `skip`. For `ask`, offer adoption once at the requested scope and include only accepted repositories.

Check the owner’s [repository settings](../references/work-repository-settings.json) separately. Adopting Canon doesn’t grant write access. Shared defaults cover repository features and merge settings. Only the selected owner supplies access lists.

- **`tanaabased`.** Manage repository settings, access and Canon issue definitions. Use the Tanaab description prefix and security starter.
- **`pirog`.** Manage personal repository settings and labels. Adding personal fields requires a separate account-wide request.
- **`lando`.** Preview only. Compare classic protection with Lando’s usual two approvals, administrator exemption and `rtfm-47` PR bypass. There’s no push allowlist. Preserve exceptions and check rulesets separately.
- **Other owners.** Preview shared settings only. A comparison with Canon’s issue schema doesn’t mean the owner has adopted it.

For a single change, follow only its section. Stop after inspection for preview-only owners. Leave their issue definitions, labels, branding and security reporting alone.

Immediately before applying changes, rerun the preview and compare the targets and effects with what was agreed. Separate commands don’t remember an earlier preview. If the scope or effects changed, stop and review the new diff first.

1. **Inspect first.** Compare the target with its settings and, where adopted, the [issue schema](../references/work-task-management-schema.json).
2. **Align shared [issue definitions](#issue-definitions)** before creating or updating an organization repository. Flag changes that need another administrator and continue independent work.
3. **Apply [repository settings](#repository-settings).** Prepare [About](#about) for creation or an explicit description or topics change.
4. **Check the repository.** Inspect effective issue types and fields, then align [labels](#labels).
5. **Check private reporting.** For full Tanaab setup or a policy request, check the [inventory](#inventory) before adding a file.

```sh
# should show the owner type, managed settings and any branch action
bun ../scripts/repository-policy.js inspect acme/widgets --json

# for organizations, check shared definitions even before the repository exists
bun ../scripts/project-issues.js inspect acme
```

### Issue definitions

Preview in order. Repeat an approved `add-fields`, `colors` or `visibility` command with `--apply`, then inspect again before continuing. These changes affect every repository in the organization.

Set Work size and Complexity to `all` (anyone who can see the issue). Keep Priority, Impact, Start date and Target date [`restricted`](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-fields#setting-field-visibility) to organization members and repository collaborators with read access. Leave Effort unmanaged. Use issue state and assignees instead of adding Status or Owner fields.

```sh
# should list only missing fields marked create-if-missing
bun ../scripts/project-issues.js add-fields acme

# should preserve option identities, names and order
bun ../scripts/project-issues.js colors acme

# should show who would gain or lose access to managed fields
bun ../scripts/project-issues.js visibility acme

# should list outstanding pin changes and their Settings links
bun ../scripts/project-issues.js pins acme
```

In GitHub Settings, compare pins with the preview, save agreed changes and rerun `pins`. Report missing or disabled types, unsupported additions and conflicting definitions. Never replace a field to resolve a mismatch.

For personal repositories, skip organization settings. Only on an explicit account-wide request, preview `bun ../scripts/project-issues.js personal OWNER/REPO` as the signed-in owner. Append `--apply` to add missing restricted fields. Verify both account and repository.

### Repository settings

Before creating a public repository with a README, confirm the target is missing. Check with the owner if access is uncertain. Never create after a failed read.

Use [repository-policy.js](../scripts/repository-policy.js) `apply` only for full repository policy changes. For a single setting, change just that setting in GitHub or with `gh` and verify it. For example, disabling the wiki shouldn’t change branch protection.

For a personal repository, the script applies general settings and leaves collaborators and branch protection untouched. Review both manually because [GitHub limits push restrictions to organizations](https://docs.github.com/en/rest/branches/branch-protection#update-branch-protection).

For organization repositories, review three permissions separately in [repository settings](../references/work-repository-settings.json).

- **Write.** Prefer individual grants. Use a team to manage shared access. Each account in the owner’s `collaborators` needs at least Write. If it already has that access through a team, skip the direct grant. Preserve other contributors’ access and wait for pending invitations to take effect before applying protection.
- **Default-branch pushes.** Check the owner’s `restricted-pushes` and `enforce_admins`. A null list leaves pushes unrestricted by actor. Review [GitHub’s special access for administrators and admin apps](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#restrict-who-can-push-to-matching-branches).
- **PR bypass.** Check the owner’s `pr-bypass` separately from push access.

```sh
# should create the agreed public repository using the About proposal below
bun ../scripts/repository-policy.js create acme/widgets --metadata /path/to/about.json --json
```

Creation and approved initialization of an empty repository both seed `README.md` with the commit subject `initial payload delivery`. New projects start on `main` without named required checks. Choose which checks GitHub should require. For existing repositories, review the diff before applying. For organizations, normalization protects the current default branch and preserves required checks and their providers.

- Use `--initialize` for an agreed initial README in an empty repository.
- Use `--rename-default` only for an agreed rename to `main`. Check clones and workflows first. Resolve any existing `main` branch separately.

```sh
# should align managed settings and leave About unchanged
bun ../scripts/repository-policy.js apply acme/widgets --json
```

### About

Use the brief, README and code to propose a one-line description and three primary topics. Include the owner’s `description-prefix` when configured. Explain the choices and check for private details. Save [about.json](#examples) outside the repository. Copy `current` from inspection for existing projects. Include all topics in `desired.topics` unless removal is agreed.

```sh
# should read the existing description and topics
bun ../scripts/repository-policy.js inspect-metadata acme/widgets --json

# should show additions and removals without writing
bun ../scripts/repository-policy.js inspect-metadata acme/widgets --metadata /path/to/about.json --json

# should apply the agreed proposal to the existing repository
bun ../scripts/repository-policy.js apply-metadata acme/widgets --metadata /path/to/about.json --json
```

### Labels

Check organization default labels in GitHub Settings for future repositories. For existing ones, preview [project-issues.js](../scripts/project-issues.js) with `labels acme` or explicit repository names. Apply only to the reviewed list of `OWNER/REPO` targets.

Defining a label leaves issues untouched. Applying either `truth` or `judgment` to a Tanaab issue makes it eligible for TEMENOS pickup.

```sh
# should show the effective schema and classify existing labels
bun ../scripts/project-issues.js inspect acme/widgets

# should preview creates and definition updates without renaming or deleting labels
bun ../scripts/project-issues.js labels acme/widgets

# should update and verify the selected repository after review
bun ../scripts/project-issues.js labels acme/widgets --apply
```

## Inventory

| Destination   | Template                                         | When needed                                                | Ownership |
| ------------- | ------------------------------------------------ | ---------------------------------------------------------- | --------- |
| `SECURITY.md` | [SECURITY.md](../templates/SECURITY.md.mtpl.txt) | Required for every Tanaab project. Seed only when missing. | `starter` |

Check the checkout and default branch for `.github/SECURITY.md`, `SECURITY.md` or `docs/SECURITY.md`. Leave existing files alone. Offer the root starter only for confirmed absence and get approval before adding it. Flag unavailable checks. Settings commands never add files to the checkout.

## Rules

- Stay within the requested scope and account permissions. Skip and report unavailable actions.
- Keep existing issue values, custom fields, unrelated labels and all issue and pull request associations.
- Use [Theme colors](https://github.com/tanaabased/theme/blob/main/styles/colors.json) for label definitions and the closest GitHub palette colors for field options.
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

## Verification

Repeat the relevant inspections. Compare settings, About and labels with the proposal. Verify organization definitions and effective repository fields separately. Flag incomplete lists, manual checks and remaining work. Confirm any new `SECURITY.md` at the root. Resume a batch only for outstanding targets.

## Related material

- To group related issues under a shared objective, see [Plan and create a GitHub milestone](https://github.com/tanaabased/canon/blob/main/guides/work-milestone-authoring.md).
