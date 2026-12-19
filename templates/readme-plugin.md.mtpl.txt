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

<!-- canon-partial: readme-plugin.md.mtpl.txt -->

{% if there is no quickstart or usage shows a distinct everyday task %}
## Usage

{% fill a link to installation when needed, one working invocation through the host and its observable result. Link to the relevant commands or extensions when the plugin provides several. %}
{% endif %}
{% if the plugin exposes user settings %}

## Configuration

{% fill a minimal configuration and the defaults that affect the first run, verified against the host schema. Link to the full reference when available. %}
{% endif %}
{% if disabling or removing the plugin needs special handling %}

## Removal

{% fill how to disable or uninstall it safely and which settings or data remain %}
{% endif %}

<!-- /canon-partial -->
