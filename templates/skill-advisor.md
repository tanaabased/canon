---
# use the public namespace even inside a plugin. replace tokens and remove author notes.
name: '{{ skill_id }}'
# lead with the action and target. "review pull request labels" beats "help with github".
description: '{{ trigger }}'
license: MIT
metadata:
  type: advisor
  org: tanaab
  # omit unassigned fields. use domain ids, and keep the publisher in org.
  standard: '{{ standard_id }}'
  owner: '{{ owner_id }}'
  # start with the standard id, then add relevant topics once
  tags: ['{{ standard_id }}', '{{ topic }}']
  status: in-progress
  openclaw:
    emoji: '🦉'
    homepage: '{{ skill_url }}'
    # add os or requires only for hard runtime dependencies
---

# {{ display_name }}

## Modes

| Mode        | Effect                                   | Instructions            |
| ----------- | ---------------------------------------- | ----------------------- |
| `write`     | Create or update the requested artifact. | [Workflow](#workflow)   |
| `review`    | Report findings without making changes.  | [Review](#review)       |
| `normalize` | Review, correct and verify the target.   | [Normalize](#normalize) |

Use `preview` with `write` or `normalize` to show the proposed changes without applying them. Start every mode with [Workflow](#workflow).

## Workflow

<!-- copy the Modes, Review and Normalize sections verbatim. fill in the guide link
     and any task-specific steps here. keep domain criteria in the guide.
     for a bundled-only advisor, omit the paragraph about contributors and both guide sections.
     for adoption, use matching subjects, e.g. contributors/changelog.md and ./guides/changelog.md. -->

If `contributors/{{ subject }}.md` exists in the target repository, select it instead of the bundled guide. If absent, offer adoption separately during a write. Continue if declined. Never offer adoption during preview.

1. Read the selected guide in full. If none was selected, read the [bundled guide]({{ bundled_guide_path }}). Stop if the selected guide cannot be read.
2. For `review` or `normalize`, follow the linked instructions above. For `write`, follow the guide and verify the result. In `preview`, show the proposed changes and stop before writing.

## Review

1. Read the full guidance for each selected concern. Use **Applies to** to find the matching artifacts and anything required but missing. Report what you inspected and any gaps in coverage.
2. Check each match against **Why** and **Rules**. Compare it with **Examples** and **Violations**. Account for exceptions, caveats and local decisions. Run only read-only verification.
3. When several artifacts or concerns are in scope, compare them after reviewing each one. Look for duplication, conflicting guidance, gaps and unclear ownership. Recommend consolidation only when it preserves distinct behavior.
4. Give evidence, impact and a suggested correction for each finding. Separate demonstrated problems from preferences. Leave the target unchanged.

## Normalize

Run [Review](#review) first. Resolve unclear choices before editing. In `preview`, show the proposed corrections and stop. Otherwise apply only authorized corrections, verify the result and report any remaining findings or checks you couldn't run.

## Adopt the guide

<!-- optional: keep both guide sections only for advisors that seed a contributor guide. -->

On request or acceptance, copy the whole bundled guide into the missing contributor path. Preserve existing content. Link the guide from `CONTRIBUTING.md` with the source release or commit. Add a direct read instruction to `AGENTS.md`. Reuse matching entries and create missing root files as needed.

## Update the guide

<!-- optional: keep with Adopt the guide. -->

On request, compare the recorded baseline, local guide and bundled guide. Preserve local decisions. Surface conflicts or a missing baseline before overwriting changes. Reconcile links and version after applying agreed updates. Leave an aligned repository untouched.

## Related skills

<!-- optional: name a catalog skill and its trigger for a real handoff. -->
