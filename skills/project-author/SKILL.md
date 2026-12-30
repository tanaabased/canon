---
name: tanaab-project-author
description: Create, inspect or normalize GitHub repos, settings and labels. Seed SECURITY.md on request. Check org issue types, fields and pins or add personal fields.
license: MIT
metadata:
  type: operation
  org: tanaab
  standard: work
  owner: work
  tags: [work, project, issues]
  status: complete
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🤖'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/project-author
    requires:
      bins: [bun, gh]
---

<!--
model-template: skill-operation.md.mtpl.txt
model-template-partials: [skill-packaged-execution.md.mtpl.txt, skill-seed-materials.md.mtpl.txt, skill-output.md.mtpl.txt]
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Project Author

## Modes

| Mode        | Effect                                              | Instructions            |
| ----------- | --------------------------------------------------- | ----------------------- |
| `inspect`   | Report current state and gaps without writing.      | [Inspect](#inspect)     |
| `create`    | Create and configure a public GitHub repository.    | [Create](#create)       |
| `normalize` | Align an existing project or specified definitions. | [Normalize](#normalize) |

Use `preview` with `create` or `normalize` to show the proposed changes without writing. Keep uncertain requests read-only.

## Target and inputs

Require an explicit `OWNER/REPO` for project changes. Accept an organization for shared issue definitions or a label inventory. Resolve the requested scope, expected outcome and verified GitHub identity. A project is a repository. Exclude Projects boards, issue contents, releases, secrets and local scaffolding beyond [seeding a missing `SECURITY.md`](#seed-materials) with approval.

## Workflow

### Check the target

1. **Read [Set up a GitHub project repository](./guides/work-project-authoring.md) in full before acting in any mode.** Read the applicable [repository settings](./references/work-repository-settings.json) and [issue definitions](./references/work-task-management-schema.json) at the same revision.
2. Match the exact owner against `owners`. For `preview` or unlisted owners, including `lando`, stop at read-only comparisons in every mode. Report exceptions and check rulesets separately. Never apply another owner’s actors, branding, labels, fields or security starter.
3. Run [repository-policy.js](./scripts/repository-policy.js) and [project-issues.js](./scripts/project-issues.js) as directed in the guide, preserving host identity, environment and permissions. Defer only work that needs unavailable resources or access.
4. Inspect only the requested scope. For full setup, inspect the repository and, when applicable, its organization before writing. Check authorization separately for each change. Show owner-wide effects and distinguish Write access, default-branch push and PR bypass. Preserve inherited access, team membership and organization base permissions. On personal repositories, report skipped collaborator grants and branch protection for manual review. Personal fields require an explicit account-wide request.
5. For full Tanaab setup or a policy request, check the [inventory](./guides/work-project-authoring.md#inventory). Distinguish missing from unverified coverage. For `SECURITY.md` alone, use `normalize` with [Seed materials](#seed-materials) only.

### Select the batch

For label batches, list repositories once, exclude archived or disabled entries and deduplicate by full name. Treat an organization preview as an inventory. Apply the [guide’s selection rules](./guides/work-project-authoring.md#steps) to each repository, including local overrides and upstream forks. Explain exclusions and unresolved choices before confirming the list.

Before applying changes, verify every selected owner has `mode: manage` and `issue-policy: canon`. Pass only the confirmed repository names to the label command. Stop the batch on a failed preflight, changed plan or incomplete write. Report verified, interrupted and remaining targets separately.

### Execute the requested mode

#### Inspect

Use read-only commands. Report verified drift, pending branch actions, schema gaps and manual checks. Never pass `--apply` or run a repository mutation.

#### Create

Confirm the public target is missing, its owner supports the policy and About matches the brief. Preview the settings, About, shared changes, expected labels and checks that must wait. When authorized, align shared definitions first, create once, verify the repository identity and finish label setup. Leave existing repositories intact.

#### Normalize

Show the diff, highlighting removed protections, visibility changes and topic removals. Stop for previews. Reserve `repository-policy.js apply` for the full repository policy. For a narrower request use a targeted GitHub operation. If it would affect anything else, show the wider diff and wait for approval. Leave About alone unless requested. Report manual steps separately.

### Pause and resume

Resolve only outstanding decisions, including unexpected removals, initial commits or branch renames on existing repositories. Immediately before applying or resuming, compare a fresh preview with the agreed targets and remaining changes. Separate CLI invocations don’t retain approval. Skip verified successes and stop for approval of new or changed effects. Never treat a command flag as permission.

<!-- model-template-partial: skill-packaged-execution.md.mtpl.txt -->

<!-- packaged-execution -->

When running a guide’s command from the target project, resolve the script path relative to the bundled guide first. Pass the absolute path to the installed or temporary script to `bun`.

<!-- /model-template-partial -->

## Seed materials

<!-- model-template-partial: skill-seed-materials.md.mtpl.txt -->

1. Select only **Inventory** rows this skill offers. Resolve from the requested directory, otherwise the stated base or repository root. Reuse local or inherited settings. Leave out-of-scope parents alone. Offer guide adoption separately.
2. Never reseed starters. Prefer native commands for missing dependencies. Compare each relevant starter’s proposed state with its template, even if dependencies are already present. Include only missing configuration required for this setup. Preserve equivalent settings and unrelated local choices.
3. In non-preview `write`, offer missing files, dependencies and required configuration together per scope. Offer unmanaged replacements only at managed destinations. Skip unrelated files, managed copies and incomplete management headers. Report and skip unreadable paths.
4. Use `$tanaab-render-model-template` to preview `.mtpl.txt` results before writing. Copy finished files unchanged. Keep replacement paths. Skip and explain missing or invalid sources or instructions.
5. Check format and supported markers. Managed files need `managed-by: tanaab/canon`, expected `source` and installed `version`. Starters remain repository-owned without management metadata.
6. Show changes and losses. Require explicit approval for setup and each replacement. Recheck paths before writing. Skip and report changed destinations. Verify results. On decline, use existing setup and report blocked checks.

<!-- /model-template-partial -->

For `create` and `normalize`, the optional `write` step uses the [guide inventory](./guides/work-project-authoring.md#inventory) after the repository exists. Seed only in a verified checkout of the named `tanaabased` project. If setup is declined or you can’t confirm the policy is missing, leave files alone and continue independent work. Distinguish a local file from a published policy.

## Verification

Follow [Verification](./guides/work-project-authoring.md#verification) for each selected target. For previews compare proposals against live inputs without writing. For changes confirm the saved values and distinguish owner-wide results from repository results. Never report full alignment with unchecked required surfaces.

## Failure handling

Distinguish denied access from absence. Skip a denied operation without retrying or changing accounts. Continue independent authorized work. If creation or a write is uncertain, inspect that exact target before considering another write. Keep partial successes and resume only the outstanding authorized steps.

## Output

<!-- model-template-partial: skill-output.md.mtpl.txt -->

Return one Markdown card in chat by default or JSON alone on request for any mode. Keep the same evidence and scope in both formats.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) before formatting. Consult the matching [card example](./examples/cards.md). Replace sample values with verified links, current findings and explicit gaps. List each target for a batch.

- **❌ PROJECT FAILED** when the operation couldn't proceed. Give the cause and next safe action.
- **⚠️ PROJECT INCOMPLETE** for partial, skipped or uncertain work. Show completed effects, remaining work and where to resume.
- **📝 PROJECT PREVIEW** for a proposed change. Show the diff and any owner-wide effects.
- **🏗️ PROJECT STATUS** for inspection. Separate drift from unchecked items.
- **✅ PROJECT CREATED** or **✅ PROJECT NORMALIZED** for verified success. Include unchanged results and scope.

### JSON

Return an object with required keys `mode` (one of the mode names), `preview` (boolean), `status` (`inspected`, `preview`, `created`, `normalized`, `incomplete` or `failed`), `targets` (array) and `next` (string or null). Each target has `name` (organization or repository string), `findings`, `proposed`, `verified` and `gaps` (arrays of strings). Use empty arrays for no entries. Put failures and missing evidence in `gaps`. Keep `verified` for confirmed writes only.

<!-- /model-template-partial -->

## Related skills

- To set up issue forms or create and assess an issue, use `$tanaab-task-author`.
- To group related issues under a shared objective, use `$tanaab-milestone-author`.
