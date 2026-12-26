---
name: tanaab-project-author
description: Create, inspect or normalize a GitHub project repository, its settings, description, topics and labels. Seed a missing SECURITY.md on request. Check organization issue types, fields and pins or add missing personal issue fields.
license: MIT
metadata:
  type: operation
  org: tanaab
  standard: work
  owner: work
  tags: [work, projects, issues, labels]
  status: needs-review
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

1. **Read [Set up a GitHub project repository](./guides/work-project-authoring.md) in full before acting in any mode.** Use the [repository settings](./references/work-repository-settings.json) and [issue schema](./references/work-task-management-schema.json) at the same revision for desired state. Read the applicable definitions before proposing changes.
2. Run the guide's commands using [repository-policy.js](./scripts/repository-policy.js) and [project-issues.js](./scripts/project-issues.js) relative to the guide. Preserve the host's GitHub identity, environment and permissions. If required material or access is unavailable, defer only dependent work.
3. For a full project request, inspect the target and check its organization before any writes. For a narrower request, restrict reads and changes to the requested concern. Never infer permission from access. Identify organization-wide effects explicitly. Show missing Write access separately from default-branch push and pull request bypass changes. Preserve inherited access. Keep team membership and organization base permissions outside repository normalization. A personal field change needs an explicit account-wide request.
4. For full Tanaab project setup or a `SECURITY.md` request, check the guide’s [inventory](./guides/work-project-authoring.md#inventory). Report unknown coverage separately from a missing policy. Keep `inspect` and previews read-only. For a policy alone, use `normalize` scoped to [Seed materials](#seed-materials) and skip settings and schema commands.

### Select the batch

For label batches, list active repositories once, exclude archived or disabled entries and deduplicate by full name. Confirm the selected set is within scope. Pass the fixed list to the label command. Stop the batch on a failed preflight, changed plan or incomplete write. Report verified, interrupted and remaining targets separately.

### Execute the requested mode

#### Inspect

Report managed drift, pending branch actions, schema gaps and manual checks for the requested scope. Include only verified evidence. Use the guide's read-only commands. Never pass `--apply` or run a repository mutation.

#### Create

Confirm the exact public target is missing, the owner supports the policy and the proposed About values match the brief. In preview, show creation settings, About, shared changes and expected labels. Mark repository checks that must wait. Otherwise follow the guide in order. Align authorized organization definitions first, create once, verify the repository identity and finish repository labels. Keep an existing repository intact.

#### Normalize

For full normalization, check and align shared definitions first, then managed settings and repository labels. Leave About alone unless requested. For a targeted change such as labels alone, follow only that procedure. Show the scope and diff, including any removed protections, changed visibility or topic removals. In preview stop here. Apply authorized corrections with the bundled commands. Report manual work separately.

### Pause and resume

Resolve only outstanding decisions, including unexpected removals, initial commits or branch renames on existing repositories. Before resuming, compare fresh inspection with the agreed scope. Revisit changed effects and skip verified successes. Never treat a command flag as permission.

<!-- model-template-partial: skill-packaged-execution.md.mtpl.txt -->

<!-- packaged-execution -->

<!-- /model-template-partial -->

## Seed materials

<!-- model-template-partial: skill-seed-materials.md.mtpl.txt -->

1. Select applicable **Inventory** files offered by this skill. Use the requested directory, otherwise the stated base or repository root. Reuse effective local or inherited settings. Leave out-of-scope parents unchanged. Offer guide adoption separately.
2. In non-preview `write`, group missing files and dependency changes into one offer per scope. Offer unmanaged replacements only at managed destinations. Never reseed starters. Extend them for missing dependencies by native command only. Skip unrelated files, existing managed files and incomplete management headers. Report unreadable paths without touching them.
3. Use `$tanaab-render-model-template` for `.mtpl.txt` sources. Preview the result before writing. Copy finished sources such as portable guides unchanged. Retain replacement paths. Skip and explain missing or invalid sources or instructions.
4. Validate format and supported template markers. Verify managed files have `managed-by: tanaab/canon`, expected `source` and installed `version`. Leave starters repository-owned without management metadata.
5. Show changes and any local losses. Require explicit approval for setup and each replacement. Recheck destinations before writing. Skip and report changed paths. Verify results. On decline, use existing setup and report blocked checks.

<!-- /model-template-partial -->

For `create` and `normalize`, the optional `write` step uses the [guide inventory](./guides/work-project-authoring.md#inventory) after the repository exists. Seed only in a verified checkout of the named Tanaab project. If setup is declined or you can’t confirm the policy is missing, leave files alone and continue independent work. Distinguish a local file from a published policy.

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

- `$tanaab-task-author` to create issues, set issue values or set up issue forms.
- `$tanaab-milestone-author` to plan, assign or track issues in a milestone.
