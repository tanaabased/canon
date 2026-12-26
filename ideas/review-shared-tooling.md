---
author: pirog
created: 2026-12-10
updated: 2026-12-25
impact: medium
standard: code
tags: [tooling, audit, ownership, kit, skill]
---

<!--
model-template: idea.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Package extraction audit

**🟡 Medium impact** · By `pirog` · Created 2026-12-10 · Updated 2026-12-25

## Problem

Repeated advice across repositories can look like duplicated software. Extracting a package too early gives every consumer another release to manage.

## Proposal

When several teams follow the same guide, ask what they repeat. A common decision can stay in a standard. A file that teams adapt once can stay a starter. A package becomes worth considering when independent repos repeatedly implement the same behavior and would benefit from receiving fixes through a shared version.

Start with one candidate. Compare Canon’s standards, guides, and skills with the Tanaab repos that apply them. Read existing ideas first, including near matches under other names. For each candidate, trace one specific repeated change to its callers, compare their necessary differences, and check what a first-party or upstream tool already provides.

Recommend a change grounded in source. On request, use [Idea Advisor](../skills/idea-advisor/README.md) to update a matching idea or draft a new one. If an existing tool already does the job, or the evidence is too thin, report that finding in chat. Name the repos inspected so a partial audit is recognizable.

If repeated audits justify a skill, keep it available by explicit invocation on both hosts. Codex supports `policy.allow_implicit_invocation: false` in `agents/openai.yaml`. OpenClaw supports `disable-model-invocation: true` with `user-invocable: true` in skill frontmatter. [Codex skill policy](https://learn.chatgpt.com/docs/build-skills) · [OpenClaw skill invocation](https://docs.openclaw.ai/tools/skills)

### What would justify extraction?

During [Project Review](../skills/project-review/SKILL.md#collective-review), identify the callers, the behavior they need to share, and a change each caller would otherwise have to make. Check whether an existing skill, action, package, or host already provides it. Describe what consumers could delete and which choices they would keep. Weigh that saving against installation, upgrades, compatibility, and maintenance. A separate repo makes sense when someone can own its releases and consumers can adopt them independently.

The [project boundaries](../standards/projects.md#boundaries) can help decide whether a shared tool merits its own repository. The domain that owns a decision would still name the adopted tool, link to it, and say when to use it. For example, a branding standard could point to Theme for shared visual assets. The [Repo Kit proposal](./code-repo-kit.md) would belong to Coding. Domain pages could introduce first-party tools at the decision they support, without maintaining another package inventory.

### Findings from the current catalog

| Area                                  | Evidence and next decision                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CLI presentation                      | [CLI Kit](./code-cli-kit.md) could replace repeated color and output handling in two JS/TS commands. The empty `NO_COLOR` case gives the pilot a concrete decision to settle.                                                                                                                                                                                                                                                                          |
| Skill scaffolding                     | Compare the [skill validation helpers](#skill-validation) with what the installed Skill Advisor already provides.                                                                                                                                                                                                                                                                                                                                      |
| Agent setup and maintenance           | [Agent Kit](./agents-agent-kit.md) could distribute optional maintenance scripts and prompts to Tanaab workspaces using the general Agent System runtime.                                                                                                                                                                                                                                                                                              |
| Work tracking                         | Repositories can adapt the three issue templates seeded by [Task Author](../skills/task-author/SKILL.md). GitHub consumes those files from each repo. Project Author, Task Author and Milestone Author apply related work decisions. Compare each operation with Agent System before moving it, preserving the standalone path for teams using Canon directly.                                                                                         |
| Plugins, releases, changelogs, and CI | Codex Tools packages plugins. Tanaab Actions already supplies preparation, validation, and destination-specific publication steps. Use those owners for repeated executable work. Keep host contracts, release destinations, and the choice of checks visible in the repo. [Plugin guide](../guides/code-codex-plugin.md) · [npm release guide](../guides/release-npm-package.md)                                                                      |
| Vue, documentation, and testing       | Theme, Component Playground, and Leia already implement shared rendering, demos, and executable scenarios. README structure, what a test proves, when to document an API, and the scope of a review still require judgment. The [recorded-response guide](../guides/test-recorded-responses.md) names a concrete fixture workflow in Agent System. A second independent consumer with the same recording and replay needs would justify revisiting it. |

### Skill validation

EMORI and SMUTLORD each check front matter and section order. Try moving one wrapper such as [Me’s Skill Author](https://github.com/pirog/me/blob/main/skills/skill-author/SKILL.md) from the old scaffolder to the installed [Skill Advisor](../skills/skill-advisor/SKILL.md) and annotated templates. Verify that the workspace keeps its namespace, branding and authoring instructions.

Consider `@tanaab/skill-kit` only if a second caller, such as a CI job, still needs the same validator without an installed skill.

## Deliverable

A read-only audit of one candidate kit with the consumers, code each could remove, local exceptions and a recommendation to extract, reuse an existing tool or leave things alone.
