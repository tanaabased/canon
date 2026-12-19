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

<!-- canon-partial: readme-companion-standard.md.mtpl.txt -->

## {% fill a task heading describing the first outcome, such as Restore a backup, or the symptom for a troubleshooting guide %}

{% fill when to follow this path, any prerequisites specific to it and the steps in order. Use short numbered steps for procedures, commented examples for commands and a table for choices. Describe the expected result and any recovery steps. Use evidence from the product and its tested workflows. %}
{% if this document covers related tasks %}

{% fill one H2 per additional task or symptom in the same format, ordered by when readers need it. Link to specialized references for complete option or field lists. %}
{% endif %}

<!-- /canon-partial -->
