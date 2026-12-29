---
standard: code
owner: code
tags: [code, tooling]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Recommend a tool change

**STANDARD:** [Coding](../standards/coding.md)

## Why

A newer release might fix a bug the project hits or require a runtime it cannot use. Check what actually runs before recommending a change.

## Steps

1. Identify the tool and the behavior that matters. Check the resolved version in the relevant environment, lockfile or action revision. A version range, moving tag or successful minimum-version check alone cannot tell you what ran.
2. Compare the running version, the latest compatible release and the latest available release. Use dated registry or release evidence for the selected channel, stable by default. Reuse each lookup and group tools that are already current.
3. Explain the benefit of changing or keeping the tool. Account for intentional pins, behavior changes and migration cost. Name the owner, current and proposed versions or usage, smallest change and a check that would demonstrate the benefit.

## Rules

- Check only tools relevant to the request. When working offline, use available evidence and label anything you cannot verify.
- Treat an incompatible upgrade as a separate migration. A recommendation grants no permission to install software, edit lockfiles, migrate or publish.

## Examples

A project runs `2.3.1`. In this example, `2.3.2` fixes a failure on Windows and `3.0.0` requires a newer runtime. Recommend that the package maintainer update to `2.3.2` and rerun the failing Windows scenario. Leave the runtime upgrade for a separate decision.

## Verification

Check that the cited release addresses the observed problem and supports the project's runtime. If the installed version is unknown, say what evidence would resolve it.

## Related material

- To record an approved change to the tool inventory, see [Write a Canon standard](https://github.com/tanaabased/canon/blob/main/guides/docs-standard-authoring.md).
