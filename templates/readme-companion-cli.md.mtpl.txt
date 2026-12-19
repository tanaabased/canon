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

<!-- canon-partial: readme-companion-cli.md.mtpl.txt -->

## Usage

{% fill the invocation syntax for the installed CLI in a fenced block. Explain aliases, argument conventions and how to open help. Link to installation and state any shared prerequisites. Include shared output and exit behavior when it affects callers. %}

## Commands

### `{% fill the first locally documented command as invoked, without flags or placeholders %}`

{% fill when to use it, what changes and what it returns. Mention required access or destructive effects before examples. %}
{% if the command takes options or arguments %}

#### Options

{% endif %}
{% if the command takes options or arguments with at least one environment mapping %}
| Option or argument | Required | Default | Environment variable | Description |
| --- | --- | --- | --- | --- |
{% endif %}
{% if the command takes options or arguments without any environment mappings %}
| Option or argument | Required | Default | Description |
| --- | --- | --- | --- |
{% endif %}
{% if the command takes options or arguments %}
{% fill one row per option or positional from the help and parser. Include aliases, value syntax and conditional requirements. List native overrides and external fallbacks in precedence order when mapped. Link entries with their own headings, using command-qualified anchors for repeated flags. %}
{% endif %}
{% if the command needs explanation beyond its description and table %}

{% fill concise details that affect a decision, such as competing values, incompatible flags, implied actions, output streams or safe retries. Use a paragraph for a shared caveat. Give a complex option its own H5 named with the flag in backticks, such as --cache-path, directly below the table. Skip restatements of help. %}
{% endif %}

#### Examples

{% fill one or more runnable, commented shell examples and the expected result. Prefer a safe preview when supported. Show a meaningful combination of options when it helps the reader. %}
{% if the CLI documents more commands locally %}

{% fill repeat the H3 command layout for every remaining local command in contents order. Leave separately documented subcommands at their linked destinations. Decide whether to include Options, environment mappings and further details separately for each command. Document aliases with their canonical command. %}
{% endif %}

{% if the CLI has global options %}

## Global options

{% fill a table of shared flags using the applicable Options header above, even if no command has local options. List them once. Explain how explicit flags interact with environment and configuration values. Use an H3 for a global flag that needs its own explanation. %}
{% endif %}
{% if environment variables affect behavior across commands %}

## Environment

| Variable | When it applies | Effect |
| --- | --- | --- |
{% fill one row per shared variable verified in the runtime or tests, including external conventions where honored. Give exact triggering values and effects on interaction, diagnostics, paths or output. Include a mapped variable again when it helps explain a cross-command interaction. %}

{% fill a brief note on precedence or exceptions if needed, such as whether an explicit off setting suppresses a CI default. Omit the note if the rows suffice. %}

{% endif %}

<!-- /canon-partial -->
