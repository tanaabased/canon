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

{% parent [quickstart] Omit. Show the first request in Working with the agent. %}
<!-- canon-partial: readme-agent.md.mtpl.txt -->

## Working with {% fill the agent's display name %}

{% fill where to reach this agent, what to delegate, an example request and what the agent returns. Explain what needs human approval and when to involve someone else. Use the agent's published responsibilities. %}
{% if readers also operate this agent %}

## Setup

{% fill supported runtime, required access, safe startup and a readiness check from operator documentation. Name credential sources without exposing values. Link to the operator guide for recovery. %}
{% endif %}

<!-- /canon-partial -->
