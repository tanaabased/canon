---
standard: skill
owner: skill
tags: [skill, discovery, adoption]
status: needs-review
version: '{{ canon_version }}'
---

# Write a skill

**STANDARD:** [Skills](../standards/skills.md)

## Why

A skill gives an agent a repeatable way to do a job. Write one when you regularly have to explain the same procedure to an agent. A specific description helps the agent pick it when someone asks for that work.

## Steps

Choose the template for the job the agent will do.

| Template                                           | Choose it when the agent should                                         | Canon defaults |
| -------------------------------------------------- | ----------------------------------------------------------------------- | -------------- |
| [`advisor`](../templates/skill-advisor.md.txt)     | Apply one guide to writing, reviewing and correcting an artifact.       | 🦉 `#00c88a`   |
| [`operation`](../templates/skill-operation.md.txt) | Deliver a result such as filing or summarizing an issue.                | 🤖 `#db2777`   |
| [`review`](../templates/skill-review.md.txt)       | Combine several advisors or investigate a question with its own method. | 🔎 `#ffb000`   |
| [`generic`](../templates/skill-generic.md.txt)     | Do a job that falls outside those three types.                          | 🧩 `#748a81`   |

1. Create the skill directory. Copy the selected template to `SKILL.md`, the [README template](../templates/skill-readme.md.txt) to `README.md` and the [Codex template](../templates/openai.yaml.txt) to `agents/openai.yaml`. For existing files, compare against the templates and preserve local choices.
2. Apply the same decision wherever a condition repeats across the three files. Discard excluded blocks and remove all conditional markers. Replace each remaining `fill` with the requested content. Preserve fixed text and build markers. Check the result as Markdown or YAML.
3. Add the artwork and resources the skill uses. For an advisor, link the full guide at `./guides/<subject>.md` from **Workflow**. Follow the template's instructions for optional adoption.
4. For Canon, add [the build configuration](#packaging). Check the README example against the supported modes. Update callers if you renamed the skill.

## Rules

- Extend an existing skill when only the mode or output changes. Split jobs with different triggers, permissions or recovery steps.
- When reviewing a collection, look for competing triggers, conflicting ownership, contradictory instructions, missing handoffs and obsolete callers.
- Keep always-on constraints in repository instructions. Use a template alone when someone only needs to fill in a file.
- Start with **Modes**. List only supported modes, their effects and links to instructions. Use `write` for creating or updating, `review` for read-only findings and `normalize` for reviewing, applying authorized corrections and verifying the result. Describe what `preview` shows without writing.
- Give callers a `README.md` with a concrete request, the expected result and any changes the skill can make. Link to the modes in `SKILL.md`. Include a remote prompt only when the agent can follow the instructions from source.
- Follow the selected template's instructions about required sections, optional behavior and fixed text. Keep the criteria for judging an artifact in its guide.
- Put the paths, patterns and exclusions for finding review targets in the advisor's **Search criteria**. Keep the search within the scope the caller requested.
- Use the target's native inputs when available. For example, a skill filing issues can read the repository's issue forms. Explain how to verify a write before retrying it.

### Identity and discovery

- Start the description with the action, target and distinguishing trigger. Keep the same public name in the Codex prompt. Honor the project's namespace and branding.
- Put the publisher in `metadata.org`. Use `standard` for the governing domain ID and `owner` for the maintaining domain. Omit unassigned fields. Start `tags` with the standard ID when assigned, then add relevant topics once. Inherit the advisor guide's topics. Check the scope if several standards appear to govern one job.
- Set the skill's own `status` to `todo`, `in-progress`, `needs-review` or `complete`. A reviewed guide can still have an unfinished wrapper.
- Set the OpenClaw emoji and HTTPS source URL in front matter. Preserve custom host fields. Add OS or dependency requirements only when the whole skill needs them. In Codex, set `policy.allow_implicit_invocation: false` for explicit use only. Declare required tools with their type and value.

### Organization

- Add directories only as needed. Use `guides/` for task instructions, `examples/` for additional worked examples, `references/` for lookup material and `templates/` for files to copy.
- Use the full public name for standalone folders. Inside a plugin, omit the namespace from the folder. Keep it in the public name. Use lowercase words separated by hyphens. End advisor names in `-advisor`.
- Use project artwork. In Canon, link the repository's `assets/composer-<type>.svg` and `assets/icon-large.png` to the small and large icon paths shown in [Examples](#examples).
- Mirror each guide's relative file paths. For example, a link from `guides/skill-authoring.md` to `../templates/guide.md.txt` needs a symlink at `templates/guide.md.txt` inside the skill. Check the links in any additional guides you include. For optional browsing, Canon turns directory links into versioned GitHub URLs before packaging. You don't need to bundle the directory.
- Link shared files by relative symlink when packaging materializes them. Use skill-local paths. Keep the full guided template filename in the skill and every link to it. Compare the packaged bytes with the source.
- Reserve scripts for repeatable computation or precise sequences of effects. Bundle dependencies. Use `lib/` for orchestration, `utils/` for helpers and `test/` for tests. Name other skills by their public catalog name.

### Packaging

Canon's root `cloud.config.js` selects every tracked `skills/*/SKILL.md`. Put a `build.config.js` beside each one. Start with `export default { copy: [] };` for a skill that needs only its own files and relative symlinks.

- Track both ends of each symlink. Packaging replaces the link with a regular copy under its skill-local name. Use `copy` for additional repository files. Keep existing shared copy patterns intact until you migrate their readers.
- List runnable scripts in `entrypoints` and put `<!-- packaged-execution -->` where their instructions belong in `SKILL.md`. Omit both for a skill without commands.
- Use `render` for values known at build time. Name the exact skill-relative file and limit delimiters to the ones you own. Codex Tools renders the packaged copy after resolving links and bundling commands. Leave guided template instructions intact for the author.

For example, Skill Advisor links `guides/skill-authoring.md` to the shared authoring guide. Its source version field contains the name `canon_version` inside double braces. This configuration stamps only the bundled copy with the plugin version.

```js
export default {
  entrypoints: ['scripts/validate-skill.js'],
  copy: [],
  render: {
    'guides/skill-authoring.md': {
      delimiters: ['{{ }}'],
      values: { canon_version: ({ version }) => version },
    },
  },
};
```

Use `version` for both development and release builds. Canon prepares the version before packaging. The development snapshot has no Git history for `getGitVersion()`. See [Codex Tools configuration](https://github.com/tanaabased/codex-tools/blob/main/CONFIG.md#buildconfigjs) for supported options and value functions.

### Portable guides

For an advisor that offers adoption, add a named export to its `build.config.js`. List the skill-relative guide path used in **Workflow**. Keep Codex Tools options in the default export.

```js
export const canon = { portableGuides: ['guides/changelog.md'] };
```

Codex Tools finishes copying and stamping the bundled guide first. Canon then writes `portable/changelog.md` with the same content and version. It pins relative file and image links to the exact release tag at the source commit, including beta tags. Development links use the full commit SHA. Same-page anchors, external URLs and code examples stay intact. A dirty development build links to the committed source, so use a published build for adoption.

Leave `portable/` out of source control. Use the bundled guide for ordinary work and the portable copy for adoption and refresh. In the README, explain that invoking the skill from GitHub cannot seed or refresh a guide.

## Examples

A read-only operation can summarize a GitHub issue without changing it. This is the entire directory for that example.

```text
skills/issue-summary/
├── README.md
├── SKILL.md
├── build.config.js
├── agents/
│   └── openai.yaml
└── assets/
    ├── icon-small.svg
    └── icon-large.png
```

### SKILL.md

```markdown
---
name: tanaab-issue-summary
description: Summarize the current scope and blockers of one GitHub issue.
license: MIT
metadata:
  type: operation
  org: tanaab
  standard: work
  owner: work
  tags: [work, issues]
  status: needs-review
  openclaw:
    emoji: '🤖'
    homepage: https://example.org/skills/issue-summary
---

# Issue Summary

## Modes

| Mode        | Effect                                            | Instructions          |
| ----------- | ------------------------------------------------- | --------------------- |
| `summarize` | Report the issue and blockers without editing it. | [Workflow](#workflow) |

## Target and inputs

Use one issue URL and the conversation visible to the caller.

## Workflow

Read the issue and its comments. Summarize the request, latest decision and
unresolved blockers. Cite the source of each decision. Leave GitHub unchanged.

## Verification

Check each claim against the linked issue. Identify any inaccessible comments.
```

### agents/openai.yaml

Use the skill's actual source URL and matching project artwork.

```yaml
interface:
  display_name: 'Issue Summary'
  short_description: 'Summarize a GitHub issue and its blockers.'
  icon_small: './assets/icon-small.svg'
  icon_large: './assets/icon-large.png'
  brand_color: '#db2777'
  default_prompt: 'Use $tanaab-issue-summary to summarize this GitHub issue.'
```

### README.md

```markdown
# Issue Summary

Summarize one GitHub issue and its blockers without editing it. The agent needs
read access to the issue and its comments.

## Usage

In Codex or OpenClaw, paste the issue URL after this request.

> Use $tanaab-issue-summary to summarize this issue.

Expect the latest decision, its source and any unresolved blockers.

See [supported modes](./SKILL.md#modes).
```

## Violations

“Help with GitHub” could trigger for almost any repository task. “Summarize the current scope and blockers of one GitHub issue” gives callers a specific reason to select this operation. If it also posts comments, disclose that effect and require authorization before posting.

## Verification

- Match the folder, public name and prompts. Follow each local link and confirm both images exist.
- Try the README request and a nearby task. The example should summarize the issue without changing it. A request to file a bug belongs to an issue author.
- For a skill that recommends tools, check upstream evidence and migration cost before changing a recommendation.

With Bun and Canon available, run the optional structural check from Canon's root. Replace the target with the skill directory. For a custom publisher and namespace, pass the project’s settings explicitly, for example `--org pirog --namespace piro`.

```bash
# should validate the skill files and local links
bun skills/skill-advisor/scripts/validate-skill.js --skill-dir skills/skill-advisor --container codex-plugin
```

For a migrated advisor in a trusted Canon checkout, check the guide and its declared resources. Fix reported problems and repeat the check.

```bash
# should verify the guide and its links inside the skill
bun run check:guides skills/skill-advisor
```

For packaged skills, check the extracted files outside the source tree. A structural check alone cannot establish that the host selects the right skill.

## Related material

- [Reader format observations](../references/skill-reader-formats.md)
