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

<!-- canon-partial: readme-standard.md.mtpl.txt -->

{% if there is no quickstart or usage shows a distinct everyday task %}
## Usage

{% fill a runnable, language-tagged example from a public entrypoint and its expected result. Link to installation if needed and name any additional prerequisites. %}
{% endif %}
{% if the README owns the command reference %}

## CLI

{% fill supported commands, options, defaults and examples from current help. Show how to check the result. %}
{% endif %}
{% if the README owns configuration details %}

## Configuration

{% fill the common choices, defaults and precedence from the current schema. Show a minimal working example. %}
{% endif %}
{% if the README owns a short public API reference %}

## API

{% fill the public signatures, parameters, return values and errors verified against exports and source documentation. Preserve generated sections and their generation markers. %}
{% endif %}
{% if the README owns additional advanced tasks %}

## Advanced

{% fill secondary workflows with concrete task headings, prerequisites and expected results. Keep long independent procedures in their own destinations. %}
{% endif %}

<!-- /canon-partial -->
