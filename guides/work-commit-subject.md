---
standard: work
owner: work
tags: [work]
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

An issue number in `git` history tells readers where to find the reason for a change, even when the pull request has a different number.

## Steps

1. Find the backing issue in the task or linked pull request. Confirm an unclear number before using it.
2. Describe what this commit changes. Keep explanations in the body and preserve the body, trailers and comments when editing.
3. Check [who supplies the prefix](#prefix-ownership) before delivery.

## Rules

Write `#<issue-number>: <description>`. Use the issue number even on a pull request. Start with a lowercase verb, omit categories like `fix:` and use lowercase prose with ALL CAPS for proper names and terms with established capitalization, such as `EMORI` and `GITHUB`.

### Prefix ownership

Supply the full subject unless Agent System explicitly supplies the issue prefix on the first lifecycle commit. Only then supply the description alone. Always include the prefix on follow-ups.

## Examples

For issue #42 and pull request #73, the recorded subject is `#42: add OPENCLAW delivery support`. If Agent System supplies the prefix, send `add OPENCLAW delivery support`. A follow-up might be `#42: preserve EMORI identity on retry`.

## Verification

Check the draft against the diff, issue and prefix owner. After delivery, run this in the repository. Append a SHA for an earlier commit.

```sh
# should show exactly one issue prefix followed by the change
git log -1 --format=%s
```

Check the number, spacing, verb and casing. Report discrepancies without rewriting history.

## Exceptions

Generated release, dependency and merge commits follow their generating workflows. Ordinary issue-backed commits about these topics still follow the rules above. Merge and squash settings only select message sources.
