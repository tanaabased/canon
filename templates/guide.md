---
standard: '{{ standard_id }}'
owner: '{{ owner_id }}'
tags: [] # {{ topic_tags }} — add one YAML list item per relevant tag.
status: todo
version: null
---

# {{ task_title }}

**STANDARD:** [{{ standard_title }}]({{ standard_url }})

<!-- Use a verb and a concrete subject, such as “Write a JavaScript function” or “Publish an npm release”. -->
<!-- Omit the standard line when the guide has no assigned standard. -->

## Why

{{ reason_for_the_practice }}

<!-- Give the practical reason someone doing this work would care. One sentence is often enough. -->

## Rules

- {{ rule }}

<!-- Say what to do and when it applies. Include the criteria for creating, keeping, or retiring the artifact when that choice matters. Name any tools or dependencies the reader needs and what each provides. -->

## Setup

<!-- Optional. State when setup is needed. Use the command's shell for the fence. -->

```bash
# should {{ setup_outcome }}
{{ setup_command }}
```

## Steps

1. {{ action }}

<!-- Optional. Use numbered steps if the reader needs to perform actions in order. -->

## Applies to

{{ affected_surfaces }}

<!-- Tell someone doing or reviewing the work where to look and how to recognize a match. For JavaScript unit tests, that might be non-ignored files matching **/*.spec.js that exercise a unit. For a release, it might be a draft GitHub Release. Include exclusions when the match would otherwise be too broad. -->

## Examples

{{ worked_example }}

<!-- Show the actual artifact. Use a fenced snippet for code, configuration, or output. Explain the decision the example demonstrates where it might be easy to miss. -->

## Verification

```bash
# should {{ observable_outcome }}
{{ verification_command }}
```

<!-- Optional. Check the behavior shown in Examples. For a manual check, describe the action and expected result in prose. -->

## Violations

{{ violation_and_correction }}

<!-- Show a plausible mistake, identify the rule it breaks, and give the correction. Omit this section when it would only repeat an example. -->

## Exceptions

{{ exception_and_alternative }}

<!-- Optional. Name the condition under which a rule changes and say what to do instead. -->

## Caveats

{{ practical_limitation }}

<!-- Optional. Explain what can surprise the reader or limit what they can conclude while the rule still applies. -->

## Related material

- [{{ resource_title }}]({{ resource_url }})

<!-- Optional. Link to supplemental examples, related skills, guides, or upstream sources. Keep essential examples inline. Use URLs that work when the guide is copied into another repository. -->
