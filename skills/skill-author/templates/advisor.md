---
template_type: advisor
default_category_tag: docs
optional_top_level_headings:
  - '## Related skills'
  - '## Preferred Tools'
  - '## Review Criteria'
  - '## Bundled Resources'
---

---

name: {{ skill_id }}
description: {{ description_yaml }}
license: {{ license }}
metadata:
  type: {{ type }}
  owner: {{ owner }}
  tags:
{{ metadata_tags_yaml }}
  openclaw:
    emoji: {{ openclaw_emoji }}
    homepage: {{ openclaw_homepage }}
---

# {{ display_name }}

## Workflow

1. Before making the requested change, read `contributors/{{ guide_subject }}.md` from the target repository root. Use its local decisions. If the file exists but cannot be read, report the read failure before editing.
2. If the guide is absent, read the [bundled guide](./references/{{ guide_subject }}.md) from this skill. Offer to add it to the repository. If the user declines, use the bundled guide for this task.
3. Apply the selected guide to the requested work. Verify the result as the guide describes and report any check you could not perform.

## Adopt the guide

When the user asks to add the guide or accepts the offer to seed it:

- Copy the entire bundled guide to `contributors/{{ guide_subject }}.md` if the path is absent. Treat an existing copy as repository-owned.
- In `CONTRIBUTING.md`, link directly to the guide for contributors working on this surface. Record the bundled guide's Canon release or source commit beside the link. Mention a companion guide when it is present and applies to the same change.
- In `AGENTS.md`, add a direct instruction to read `contributors/{{ guide_subject }}.md` before working on this surface. Fit both entries into the existing structure, creating either root file if needed. Reuse an entry that already serves this purpose.

## Update the guide

When the user requests a refresh, compare the adopted guide with the bundled version. Use the recorded source version to distinguish upstream changes from local decisions. If the baseline is unavailable or changes overlap, show the differences that need a decision. Apply the agreed updates, then reuse the adoption steps to reconcile the links and version. An aligned guide and entries need no edits.

## Related skills

- List each handoff and its trigger. Omit this section when there are no handoffs.

## Preferred Tools

- List tools that have concrete adoption criteria for this surface.

## Review Criteria

- Inspect the changed surface, compare it with the repository guide, and recommend corrections supported by the evidence.

## Bundled Resources

- [Portable contributor guide](./references/{{ guide_subject }}.md)
