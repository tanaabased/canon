---
standard: work
owner: work
tags: [work, commits]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write an issue-backed commit subject

**STANDARD:** [Work](../standards/work.md)

## Why

A commit subject tells a reader what changed. The issue number lets them find the reason for the change from a single line of `git` history, even when the pull request has a different number.

## Steps

1. Identify the GitHub issue behind the change. Check the task or the linked pull request. If the issue is unclear, confirm it before adding a number.
2. Describe the change in this commit. For a follow-up, say what the follow-up fixes. Keep any additional explanation in the body. When editing a subject, preserve the body, trailers and comments.
3. Check [who supplies the prefix](#prefix-ownership) and prepare the subject. After delivery, [verify the recorded subject](#verification).

## Rules

Use `#<issue-number>: <description>` for human and agent commits backed by a GitHub issue.

- Use the issue number even when working on a pull request. Never substitute the PR number.
- Start the description with a lowercase verb. Use lowercase for ordinary prose and all caps for proper names and terms with established capitalization, such as `OPENCLAW`, `GITHUB` and `EMORI`.
- Use verbs like `fix` and `document` directly. Omit category prefixes such as `fix:` and `docs:`.

### Prefix ownership

Supply the full subject unless Agent System explicitly supplies the trusted issue prefix on the **first lifecycle commit**. In that case, provide the description alone. The presence of Agent System by itself tells you nothing about who adds the prefix.

Supply the full subject for every later commit, including Agent System follow-ups. The final subject always has exactly one issue prefix.

## Examples

The change belongs to issue `42`. The pull request is `73`.

| Delivery                                                        | What you supply                         | What `git` records                      |
| --------------------------------------------------------------- | --------------------------------------- | --------------------------------------- |
| Manual commit or first commit without explicit prefix ownership | `#42: add OPENCLAW delivery support`    | `#42: add OPENCLAW delivery support`    |
| First lifecycle commit with an explicit Agent System prefix     | `add OPENCLAW delivery support`         | `#42: add OPENCLAW delivery support`    |
| Follow-up through either path                                   | `#42: preserve EMORI identity on retry` | `#42: preserve EMORI identity on retry` |

## Violations

`#73: fix EMORI retry handling` points to the pull request instead of the issue.

**Corrected:**

`#42: fix EMORI retry handling`

`#42: #42: add OPENCLAW delivery support` repeats the prefix because both the author and Agent System supplied it.

**Corrected:**

`#42: add OPENCLAW delivery support`

## Verification

Before delivery, compare the subject with the change, backing issue and prefix owner. A draft can establish what to supply. Check what `git` actually recorded after delivery. For the latest commit, run this from the repository.

```sh
# should show one issue prefix and the description for this change
git log -1 --format=%s
```

For an earlier commit, append its SHA. Check the issue number, spacing, verb and casing. Report a discrepancy in an existing commit without rewriting history.

## Exceptions

Generated release commits, dependency automation, merge commits and other machine-owned formats follow their generating workflow. An ordinary issue-backed commit about a release or dependency still follows these rules. GitHub merge and squash settings select message sources and do not change the authored subject convention.
