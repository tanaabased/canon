---
{% if one standard governs the task by its Scope in Canon's standards/*.md %}
standard: {% fill the id from that file's YAML front matter.
For example, standards/documentation.md declares docs. %}
{% endif %}
{% if the maintaining domain is known %}
owner: {% fill the domain ID assigned in the request or existing guide.
When the governing domain also maintains the guide, reuse its id. %}
{% endif %}
tags: {% fill a YAML list of topics from the request and, when a standard
applies, its front matter tags. Keep only relevant tags. For a changelog
guide, use [docs, changelog] and leave out readme. Use [] if none apply. %}
status: {% fill the guide's own editorial status. Use todo for a stub,
in-progress while drafting, needs-review when ready for review or due
for another review, and complete only after acceptance. %}
version: null
---

# {% fill a sentence-case task title starting with a verb, e.g. Write a changelog entry %}

{% if one standard governs the task by its Scope in Canon's standards/*.md %}
**STANDARD:** [{% fill the selected standard's H1 text %}](https://github.com/tanaabased/canon/blob/main/standards/{% fill the same file's name including .md %})
{% endif %}

## Why

{% fill one or two sentences about the practical benefit.
“Readers can see what changed since the last release” gives a reason.
“We follow the documentation standard” leaves it unexplained. %}

## Applies to

{% fill the files or situations in scope and how to recognize them.
Include exclusions when useful, e.g. “Use this for unreleased entries
in CHANGELOG.md. Leave published sections intact.” %}

{% if the order of actions matters %}
## Steps

{% fill numbered actions a reader can follow without a skill.
Start with any setup and explain when to skip it.
For commands, label each fence with the actual shell and begin each group
with a lowercase “# should ...” comment.

For a template, name the source and destination. Copy the complete file
first. For updates, compare a separate copy with the existing file.
Explain how to resolve any model instructions or run the designated
renderer. A model template without instructions is ready as copied.
Check the result in its destination format. %}
{% endif %}

## Rules

{% fill one checkable decision per bullet from the applicable standard,
existing guidance and requested changes, regardless of how the work was done.
Include conditions for keeping, combining or retiring work when relevant.
Name required tools and their roles. Include the decisions the reader needs.

“Start each entry with a past-tense verb” is a rule.
“Compare the change with the latest release” is a step. %}

## Examples

{% fill a correct result the reader can use. Fence code, configuration or output.
Keep the smallest useful example inline even when more examples are linked. %}

{% if the reader can check the result %}
## Verification

{% fill a command or manual check and the expected outcome.
Use the actual shell for command fences and a lowercase “# should ...”
comment per group. For a regression, distinguish the broken case from the fix. %}
{% endif %}

{% if a likely mistake helps explain a rule %}
## Violations

{% fill the mistake, the rule it breaks and the correction %}
{% endif %}

{% if a rule changes under specific conditions %}
## Exceptions

{% fill the condition and the alternative to use %}
{% endif %}

{% if a limitation remains when every rule is followed %}
## Caveats

{% fill the limitation and its effect on the reader %}
{% endif %}

{% if further reading is useful %}
## Related material

{% fill a list of descriptive links with full URLs that work in another repository.
Keep required instructions in the guide. %}
{% endif %}
