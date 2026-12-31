---
standard: work
owner: work
tags: [work]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Write a commit subject

**STANDARD:** [Work](../standards/work.md)

## Why

A consistent first subject marks the start of the project. After that, an issue number in `git` history tells readers where to find the reason for a change, even when the pull request has a different number.

## Steps

For the repository’s first commit, use exactly `initial payload delivery`, even when a scaffolding issue exists. Skip the issue prefix. The first commit on a new branch follows the usual rules if the repository already has history.

For later issue-backed commits, follow these steps.

1. Find the backing issue in the task or linked pull request. Confirm an unclear number before using it.
2. Describe the change in the subject. If the reason would be hard to infer from the diff, leave a blank line and explain the constraint or tradeoff in the body. Preserve existing body text, trailers and comments when editing the subject.
3. Check [who supplies the prefix](#prefix-ownership) before delivery.

## Rules

- For later issue-backed commits, write `#<issue-number>: <description>`. Use the backing issue number even on a pull request. Start the description with a lowercase verb and omit categories like `fix:`.
- Use lowercase prose with ALL CAPS for proper names and acronyms, such as `EMORI` and `GITHUB`. Preserve the exact spelling of commands, paths and identifiers.

### Prefix ownership

Supply the full subject, including on follow-ups. If the tool making that commit explicitly adds the prefix, supply only the description.

## Examples

For issue #42 and pull request #73, the recorded subject is `#42: add OPENCLAW delivery support`. A follow-up might be `#42: fix the retry example in README.md`.

For a retry change, explain why the limit matters.

```text
#42: retry delivery only before the server accepts the request

a timeout after acceptance can hide a successful delivery. retrying
then would send the same notification twice.
```

## Verification

Check whether this is the repository’s first commit. For later commits, check the draft against the diff, issue and prefix owner. After delivery, run this in the repository. Append a SHA for an earlier commit.

```sh
# should show the recorded subject
git log -1 --format=%s
```

Check the exact initial subject or the issue number, spacing, verb and casing. If there’s a body, verify its rationale against the issue or diff. Report discrepancies without rewriting history.

## Exceptions

Generated release, dependency and merge commits follow their generating workflows. Ordinary issue-backed commits about these topics still follow the rules above. Merge and squash settings only select message sources.

## Related material

- To summarize the commits and link the issues in a pull request, see [Write a pull request](https://github.com/tanaabased/canon/blob/main/guides/work-pull-request.md).
