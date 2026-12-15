---
# use the public namespace even inside a plugin. replace tokens and remove author notes.
name: '{{ skill_id }}'
# lead with the action and target. "review pull request labels" beats "help with github".
description: '{{ trigger }}'
license: MIT
metadata:
  type: operation
  org: tanaab
  # omit unassigned fields. use domain ids, and keep the publisher in org.
  standard: '{{ standard_id }}'
  owner: '{{ owner_id }}'
  # start with the standard id, then add relevant topics once
  tags: ['{{ standard_id }}', '{{ topic }}']
  status: in-progress
  openclaw:
    emoji: '🤖'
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

## Target and inputs

<!-- name one result, where it lives and the authoritative inputs.
     for issue creation, use the repository form and identify the target repository. -->

{{ target_and_inputs }}

## Workflow

<!-- keep read-only, preview and authorized effects distinct.
     show the failure path for partial writes and the readback that prevents retries. -->

1. {{ resolve_target }}
2. {{ perform_action }}

## Setup

<!-- optional: offer native files or configuration separately. preserve local choices. -->

## Verification

<!-- give observable evidence of success and the output the caller receives.
     an issue url identifies the issue. read back the fields to verify what was saved. -->

{{ verify_result }}

## Related skills

<!-- optional: name the next skill and the condition for handing off. -->
