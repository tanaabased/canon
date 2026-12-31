---
name: tanaab-plugin-info
description: Tour Canon, find skills by task and suggest prompts to try. Check the loaded plugin's version, author or bundled skills.
license: MIT
metadata:
  type: generic
  org: tanaab
  tags: [plugins]
  status: complete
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

| Mode        | Effect                                                                      | Instructions          |
| ----------- | --------------------------------------------------------------------------- | --------------------- |
| `inspect`   | Report the loaded plugin's identity and shipped skills without changing it. | [Workflow](#workflow) |
| `summarize` | Explain how Canon works and suggest skills and prompts for getting started. | [Workflow](#workflow) |

## Scope

Inspect the copy of Canon that supplied this skill. For the latest published version or release history, consult release records separately. A shipped skill may be disabled or unavailable in the current session.

## Workflow

1. Run the [plugin info command](./scripts/plugin-info.js) from this skill with `bun --no-install <skill-directory>/scripts/plugin-info.js`. Use the packaged execution instructions when the host supplies the command directly.
2. Read the package name and version from `package`, the author from `plugin.author` and the inventory from `skills`. Count the full list before filtering it for a specific request. Keep `developmentVersion` separate from the package version when present.
3. Use `inspect` for exact facts, inventory requests and JSON. Use `summarize` for a tour or help choosing a skill. For a specific task, recommend the closest match from the inventory and explain how to start. Suggest prompts without running them.
4. Verify the result and respond in the requested [format](#output).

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

For a tour, give a screenful of practical guidance in one **🚴 CANON TOUR** card. Use the actual skill count and examples from this copy. Explain the four skill types and walk through one task from the standard to a concrete result. Tailor the task to the caller when possible. Give three copyable, read-only prompts by default. Keep the tour distinct from a full inventory.

> ## 🚴 CANON TOUR
>
> [Canon](https://github.com/tanaabased/canon#readme) is Tanaab’s handbook for people and agents. This copy ships **43 skills** for planning work, writing code and docs, testing changes and shipping releases.
>
> ### How the pieces fit together
>
> Say a new contributor follows your README and the first command fails. Where do you start?
>
> - **Standards** explain the decisions behind the work. Our documentation standard asks what the reader needs to accomplish and how much help they need.
> - **Guides** walk you through the job. The README guide starts with the reader’s first task and asks you to check it against the actual project.
> - **Templates** give you a starting layout. Choose the sections your reader needs. **References** supply details to look up, and **examples** show what a working result looks like.
> - **Skills** let an agent do the work with you. README Advisor uses the project’s own README guide when present, otherwise the copy it ships. You can follow the same guide yourself.
>
> ### Which skill should I use?
>
> | Kind         | What it does                                                   | Example        |
> | ------------ | -------------------------------------------------------------- | -------------- |
> | 🦉 Advisor   | Applies a guide to one kind of change                          | README Advisor |
> | 🔎 Review    | Investigates a question across concerns                        | Project Review |
> | 🤖 Operation | Performs a task such as drafting a GitHub issue                | Task Author    |
> | 🧩 Generic   | Handles a reusable task such as checking the installed version | Plugin Info    |
>
> ### Try it in a project
>
> Open a repository in Codex or OpenClaw. Describe the task or name a skill explicitly. Try these one at a time. They leave files and issues unchanged.
>
> **1. Check the instructions**
>
> Use `$tanaab-readme-advisor` to review the first command in this README. What would a new contributor need to run it?
>
> **2. Investigate the bigger picture**
>
> Use `$tanaab-project-review` to compare the README with the setup scripts and CI. Show where they disagree.
>
> **3. Preview a fix**
>
> Use `$tanaab-readme-advisor` to preview the smallest README fix if you found a mismatch. Show the revised example in chat.
>
> ### Explore further
>
> [Browse skills and guides](https://github.com/tanaabased/canon#skills-and-guides) or ask `$tanaab-plugin-info` to list everything bundled with this copy.

Use **🧩 PLUGIN INFO** for identity and version requests. Include the command as the source. Add **Development version** after **Version** only when returned. Replace all sample values with the current result.

> ## 🧩 PLUGIN INFO
>
> - **Package:** `@tanaab/canon`
> - **Version:** `0.16.0`
> - **Author:** Tanaab Maneuvering Systems LLC
> - **Skills:** 25
> - **Source:** `bun --no-install scripts/plugin-info.js`

For `inspect` inventory requests, add the requested rows in command order. Show the full table when asked for all skills. This example shows one requested skill.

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
