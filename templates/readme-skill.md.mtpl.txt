--- BEGIN INSTRUCTIONS ---
1. Copy only the body after END INSTRUCTIONS. Skip leading blank lines.
   Use the requested destination or strip the final `.mtpl.txt` from the name.
   For a partial, work in the including template. For updates, work on
   a copy and preserve local edits.

2. If there are no directives, you're done. Otherwise, look for these:

   - `include` inserts a partial from a path relative to this template.
   - `parent` overrides a named choice in the main template.
   - `if` and `endif` surround text to keep when the condition holds.
   - `fill` tells you what value to put in its place.

3. Choose the includes first. Read only those partials at the same revision.
   Use only the body after each partial's END INSTRUCTIONS. Apply its
   parent instructions, even above the include, then insert the remaining
   body. Stop on missing, invalid, nested or conflicting includes or
   unclear targets.

4. Resolve conditions consistently, then replace each entire fill. Ask for
   missing values. Keep fixed text, examples and other tools' placeholders.

5. Remove directives and target labels. Keep paired comments around nonempty
   partials. Check the source marker and list selected includes in order,
   even empty ones. Verify the result in its native format.
--- END INSTRUCTIONS ---

{% parent [title] Use metadata.openclaw.emoji from SKILL.md, a space and interface.display_name from agents/openai.yaml. %}
{% parent [artwork] Use interface.icon_small from agents/openai.yaml relative to the skill directory. %}
{% parent [pitch] Lead with the concrete problem invoking the skill solves for the caller. %}
{% parent [documentation] Omit unless essential material would be hard to find through Overview and Usage. Usually go straight from Overview to Modes, choices or Usage. %}
{% parent [quickstart] Omit. Show the first useful prompts in Usage. %}
{% parent [installation] Omit the separate section. %}
<!-- canon-partial: readme-skill.md.mtpl.txt -->

{% if SKILL.md offers multiple modes %}
## Modes

| Mode | What it does |
| --- | --- |
{% fill one row per mode in SKILL.md order. Use the exact ID in backticks and explain the outcome for this skill, including what can change. %}

{% fill how to use supported modifiers and which modes accept them. Keep preview out of the table when it modifies a mode. Omit this paragraph when there are no modifiers. %}

{% endif %}
{% if the caller can choose among distinct variants %}
## {% fill a short plural heading for the first set of choices. Prefer one word, such as Forms or Formats. Use Types for a single set when the skill name already makes the subject clear. %}

{% fill a two-column table of the actual choices from SKILL.md or its selected guide. Name the first column for the choice. Use exact IDs where defined and link to the relevant guide or partial when useful. Explain when to choose each option in the second column. Give each independent set its own distinct H2 and table, such as Layouts and Companions. Skip internal implementation choices. Flag lists the target project can extend. %}

{% endif %}
## Usage

{% fill open with a link to install the enclosing plugin. Use an absolute repository link for files outside the skill bundle. When Direct invocation applies, offer a link to #direct-invocation in the same sentence. Name supported hosts, inputs, access and any required tools. Explain what must be supplied or replaced in the examples. %}

{% fill introduce the examples as independent prompts. Explain any effects of write requests before the block. Check the prompts, modes and setup offers against SKILL.md. %}

```text
# {% fill the expected result in lowercase %}
Use ${% fill the full public name from SKILL.md %} to {% fill a safe first request using the default prompt from agents/openai.yaml when it fits %}
{% fill additional comment and prompt pairs separated by blank lines in this same fence. Aim for three to five prompts total when useful. Begin each with a lowercase result comment and use the same public name. Show the main job, a distinct capability and a useful edge case. Include an explicit seed or refresh request when supported. Omit extra pairs for a single useful request. %}
```

{% fill link to the relevant human guide or selector if available. Keep local paths inside the bundle. Omit when there is no manual path. %}
{% if the installed skill can seed repository files %}

## Seeding

{% fill when setup is offered, what happens if declined, how to request it again and when updates happen. For replacements explain the approval step. %}

| File | Purpose | Management |
| --- | --- | --- |
{% fill one row per destination or a single linked inventory row for a group of supporting files with the same ownership. Use the repository-relative path in backticks or name the base for a scoped destination. Distinguish Canon-managed files from repository-owned starters. For adopted guides mention how to select a component when supported and where contributors can find them. %}
{% endif %}
{% if a useful request can run from readable source without installed commands %}

## Direct invocation

{% fill tell the reader to replace only the exact dollar-prefixed skill name in one compatible Usage prompt with the text below, keeping Use and to. Require an agent with access to the target and source. Try the substitution and confirm the prompt still asks for the same task. Explain how to substitute the sibling SKILL.md URL for another revision. %}

```text
the skill at {% fill the public GitHub URL of this SKILL.md %} (follow linked files and symlinks at the same revision and stop if required files are unavailable)
```

{% fill when applicable, add a Limitations H3 with the specific excluded prompts, missing capabilities or verification limits. Seeding and refresh require installed distribution copies. Reading Markdown grants no tools or permissions. Omit the heading if no special limits apply. %}
{% endif %}

<!-- /canon-partial -->
