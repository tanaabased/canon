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

<!-- canon-partial: readme-catalog.md.mtpl.txt -->

## {% fill a descriptive title for the collection, such as Recipes or Actions %}

{% fill how to choose an item and where to find its instructions. For collections without a shared first run, point to a useful first example. %}

{% fill a Markdown table covering the published inventory. Identify each item by name or ID in the first column. Label that column for the kind of item, such as Skill, Recipe or Action. Link the identifier to the item's own README or best available destination, or use a separate link column when clearer. Choose other columns only when they help readers compare, choose or use the items. Group long collections under task-oriented H3 headings with a table per group. %}

<!-- /canon-partial -->
