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

<!-- canon-partial: readme-companion-install.md.mtpl.txt -->

## {% fill the first supported target or a concrete installation task for a single target %}

{% fill when to choose this path, target-specific requirements and any permission or state changes to expect. Use the release package, manifest and tested installation workflow. %}

```sh
# {% fill a short lowercase description of the installation %}
{% fill the supported installation command with the published package name and required options. For a graphical installer replace this fence with numbered steps. %}
```

{% fill any activation or reload step and how to confirm success. Link to the README quickstart when appropriate. %}

{% if other installation targets are supported %}
{% fill one H2 per remaining target in the same order and format. Keep mutually exclusive alternatives separate. %}
{% endif %}
{% if version selection or upgrades need shared instructions %}

## Versions and upgrades

{% fill how to select supported versions and upgrade safely. Distinguish a package upgrade from reloading or synchronizing a local copy. %}
{% endif %}
{% if the project documents a source installation for contributors %}

## Install from source

{% fill a link directly to the source installation section in the contributor documentation. Keep the procedure there. %}
{% endif %}

<!-- /canon-partial -->
