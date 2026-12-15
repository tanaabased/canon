---
# use the public namespace even inside a plugin. replace tokens and remove author notes.
name: '{{ skill_id }}'
# lead with the action and target. "review pull request labels" beats "help with github".
description: '{{ trigger }}'
license: MIT
metadata:
  type: review
  org: tanaab
  # omit unassigned fields. use domain ids, and keep the publisher in org.
  standard: '{{ standard_id }}'
  owner: '{{ owner_id }}'
  # start with the standard id, then add relevant topics once
  tags: ['{{ standard_id }}', '{{ topic }}']
  status: in-progress
  openclaw:
    emoji: '🔎'
    homepage: '{{ skill_url }}'
    # add os or requires only for hard runtime dependencies
---

# {{ display_name }}

## Modes

<!-- remove the normalize row and preview note together with the optional section. -->

| Mode | Effect | Instructions |
| --- | --- | --- |
| `review` | Report findings without making changes. | [Review](#review) |
| `normalize` | Review, correct and verify the target. | [Normalize](#normalize) |

Use `preview` with `normalize` to show proposed changes without applying them. Start with [Scope](#scope) and [Method](#method).

## Scope

<!-- name the question, filters and exclusions. -->

{{ review_question }}

## Method

<!-- for an investigation, replace the selection steps with the specific evidence path. -->

Select advisors by the requested scope, standard, owner and topics. Read each advisor and follow its guide selection instructions. Report an empty selection as a coverage gap. For one advisor, review its targets. For several, also compare the findings across advisors.

When reviewing a standard, trace the decision through links and search for the convention itself to catch untagged consumers. If the decision appears wrong, flag it for review before propagating a change.

## Review

1. Read the full guidance for each selected concern. Use **Applies to** to find the matching artifacts and anything required but missing. Report what you inspected and any gaps in coverage.
2. Check each match against **Why** and **Rules**. Compare it with **Examples** and **Violations**. Account for exceptions, caveats and local decisions. Run only read-only verification.
3. When several artifacts or concerns are in scope, compare them after reviewing each one. Look for duplication, conflicting guidance, gaps and unclear ownership. Recommend consolidation only when it preserves distinct behavior.
4. Give evidence, impact and a suggested correction for each finding. Separate demonstrated problems from preferences. Leave the target unchanged.

## Normalize

<!-- optional: retain only when the selected concerns support normalization. -->

Run [Review](#review) first. Resolve unclear choices before editing. In `preview`, show the proposed corrections and stop. Otherwise apply only authorized corrections, verify the result and report any remaining findings or checks you couldn't run.

## Related skills

<!-- optional: identify a handoff by public name and trigger. -->
