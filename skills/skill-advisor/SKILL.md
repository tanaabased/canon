---
name: tanaab-skill-advisor
description: Write, review, or normalize agent skills, their guides and host metadata. Check a skill collection for overlapping triggers and gaps.
license: MIT
metadata:
  type: advisor
  org: tanaab
  standard: skill
  owner: skill
  tags: [skill, discovery, adoption]
  status: needs-review
  openclaw:
    emoji: '🦉'
    homepage: https://github.com/tanaabased/canon/tree/main/skills/skill-advisor
---

# Skill Advisor

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Workflow

1. Read [Write a skill](./guides/skill-authoring.md) in full. Stop if the guide is unavailable. Inspect the target and its callers. Preserve the project's publisher, namespace, layout, host settings and branding.
2. Select the template for the skill being authored or reviewed. Use [advisor](./templates/skill-advisor.md.txt), [operation](./templates/skill-operation.md.txt), [review](./templates/skill-review.md.txt) or [generic](./templates/skill-generic.md.txt). Pair it with the [README template](./templates/skill-readme.md.txt) and the [Codex template](./templates/openai.yaml.txt). Check [reader compatibility](./references/skill-reader-formats.md) for unusual formats.
3. For `review` or `normalize`, follow the linked instructions above. For `write`, start with complete copies for `SKILL.md`, `README.md` and `agents/openai.yaml`. In `preview`, show the proposed files without writing. For existing skills, reconcile the copies with local choices. Resolve each `if` through its `endif` before replacing retained `fill` instructions. Preserve fixed sections verbatim. For Canon, follow the guide's Packaging section.
4. When migrating, move the legacy publisher to `org` before assigning the editorial `owner`. Check tag consumers before removing legacy tags. Update callers on a rename. Verify the result as the guide describes.

When Bun is available, check the target with the bundled validator. Set `skill_dir` to this skill's directory and `target` to the absolute target directory. Pass overrides explicitly, for example `--org pirog --namespace piro --container codex-plugin`. Report warnings and any unverified checks.

```bash
# should check the target skill without editing it
bun "$skill_dir/scripts/validate-skill.js" --skill-dir "$target"
```

<!-- packaged-execution -->

## Search criteria

Start with the requested skill directory or find `SKILL.md` files under the requested roots. Include each skill's README, `agents/openai.yaml`, linked resources and any callers affected by a rename. Check for missing companion files. Skip generated copies and review shared sources once.

## Review

1. Read the full guidance for each selected concern. Within the requested scope, use the search criteria to find matches and identify required items that are missing. Report what you inspected and any gaps in coverage.
2. Check each match against **Why** and **Rules**. Compare it with **Examples** and **Violations**. Account for exceptions, caveats and local decisions. Run only read-only verification.
3. When several artifacts or concerns are in scope, compare them after reviewing each one. Look for duplication, conflicting guidance, gaps and unclear ownership. Recommend consolidation only when it preserves distinct behavior.
4. Give evidence, impact and a suggested correction for each finding. Separate demonstrated problems from preferences. Leave the target unchanged.

## Normalize

Run [Review](#review) first. Resolve unclear choices before editing. In `preview`, show the proposed corrections and stop. Otherwise apply only authorized corrections, verify the result and report any remaining findings or checks you couldn't run.
