---
# use the public namespace even inside a plugin. replace tokens and remove author notes.
name: '{{ skill_id }}'
# lead with the action and target. "review pull request labels" beats "help with github".
description: '{{ trigger }}'
license: MIT
metadata:
  type: generic
  org: tanaab
  # omit unassigned fields. use domain ids, and keep the publisher in org.
  standard: '{{ standard_id }}'
  owner: '{{ owner_id }}'
  # start with the standard id, then add relevant topics once
  tags: ['{{ standard_id }}', '{{ topic }}']
  status: in-progress
  openclaw:
    emoji: '🧩'
    homepage: '{{ skill_url }}'
    # add os or requires only for hard runtime dependencies
---

# {{ display_name }}

## Modes

<!-- use one row per supported mode. link to the relevant instructions.
     state which modes allow preview without writing. omit preview for read-only work. -->

| Mode | Effect | Instructions |
| --- | --- | --- |
| `{{ mode }}` | {{ effect }} | [Workflow](#workflow) |

## Workflow

<!-- use this fallback only when the job falls outside advisor, operation and review.
     explain the trigger, relevant limits and what the caller receives. -->

{{ workflow }}

## Verification

<!-- optional: describe an observable check when the outcome can be verified. -->

## Related skills

<!-- optional: name each skill and its trigger. -->
