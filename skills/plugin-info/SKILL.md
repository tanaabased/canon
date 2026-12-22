---
name: tanaab-plugin-info
description: Show the version, author or skill inventory of the Canon plugin loaded in this session. Use when someone asks which copy of Canon they are using or what ships with it.
license: MIT
metadata:
  type: generic
  org: tanaab
  tags: [plugins, metadata, utility]
  status: needs-review
  version: '{{ canon_version }}'
  openclaw:
    emoji: '🧩'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/plugin-info
    requires:
      bins: [bun]
---

<!--
model-template: skill-generic.md.mtpl.txt
model-template-partials:
  - skill-packaged-execution.md.mtpl.txt
  - skill-output.md.mtpl.txt
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Plugin Info

## Modes

| Mode      | Effect                                                                      | Instructions          |
| --------- | --------------------------------------------------------------------------- | --------------------- |
| `inspect` | Report the loaded plugin's identity and shipped skills without changing it. | [Workflow](#workflow) |

## Scope

Inspect the copy of Canon that supplied this skill. For the latest published version or release history, consult release records separately. A shipped skill may be disabled or unavailable in the current session.

## Workflow

1. Run the [plugin info command](./scripts/plugin-info.js) from this skill with `bun --no-install <skill-directory>/scripts/plugin-info.js`. Use the packaged execution instructions when the host supplies the command directly.
2. Read the package name and version from `package`, the author from `plugin.author` and the inventory from `skills`. Count the full list before filtering it for a specific request. Keep `developmentVersion` separate from the package version when present.
3. Verify the result and respond in the requested [format](#output).

<!-- model-template-partial: skill-packaged-execution.md.mtpl.txt -->

<!-- packaged-execution -->

<!-- /model-template-partial -->

## Verification

Check that the command succeeded and returned the fields described under [JSON](#json). Match every reported name and description to the returned inventory. If a requested name is absent, say it isn't listed in this copy.

## Failure handling

If Bun or the command is unavailable, the command fails or the result is invalid, stop. Report the cause and the smallest step needed to retry with the same plugin. Never substitute a different checkout, the host's skill list or a release tag.

## Output

<!-- model-template-partial: skill-output.md.mtpl.txt -->

Return a Markdown card in chat by default. Return JSON alone when requested.

### Markdown cards

Read [Format a Markdown card](./guides/docs-markdown-cards.md) before formatting.

Use **🧩 PLUGIN INFO** for identity and version requests. Include the command as the source. Add **Development version** after **Version** only when returned. Replace all sample values with the current result.

> ## 🧩 PLUGIN INFO
>
> - **Package:** `@tanaab/canon`
> - **Version:** `0.16.0`
> - **Author:** Tanaab Maneuvering Systems LLC
> - **Skills:** 25
> - **Source:** `bun --no-install scripts/plugin-info.js`

For inventory requests, add the requested rows in command order. Show the full table when asked for all skills. This example shows one requested skill.

> ## 🧩 PLUGIN INFO
>
> - **Package:** `@tanaab/canon`
> - **Version:** `0.16.0`
> - **Author:** Tanaab Maneuvering Systems LLC
> - **Skills:** 25
> - **Source:** `bun --no-install scripts/plugin-info.js`
>
> | Skill                      | Description                                                                                                   |
> | -------------------------- | ------------------------------------------------------------------------------------------------------------- |
> | `tanaab-changelog-advisor` | Write, review or normalize unreleased CHANGELOG.md entries against a change, pull request or release history. |

Use **⚠️ PLUGIN INFO UNAVAILABLE** when you can't verify the result.

> ## ⚠️ PLUGIN INFO UNAVAILABLE
>
> Bun is unavailable, so I couldn't verify the loaded version or skill inventory. Make Bun available to this session and retry.

### JSON

On success, return the complete command result unchanged, even for a filtered question. The required fields are `package` (string `name` and `version`), `plugin` (string `id`, `name`, `author` and `repository`) and `skills` (an array of objects with string `name` and `description`). The optional top-level `developmentVersion` is a string.

On failure, return only `{"error":"<cause>","next":"<recovery step>"}` with both strings filled in. Omit private paths and raw logs. Never wrap JSON in a card, code fence or prose.

<!-- /model-template-partial -->
