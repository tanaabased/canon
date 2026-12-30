<!-- model-template-partial: readme-companion-cli.md.mtpl.txt -->

## Usage

{% fill the invocation syntax from the installed CLI’s full help at each selected command. Prefer generated Markdown when available and check it against the installed CLI. Show quick and full help where supported. Put usage in a fenced text block. Lead with the preferred form. List equivalent inputs together and expand their shared options under the preferred form once. For distinct operations, put a # should comment above each form and show only its own applicable flags. Keep different behaviors such as -h and --help separate. Omit shell continuations in usage. Explain aliases, argument conventions and how to open help. Link to installation and state any shared prerequisites. Include shared output and exit behavior when it affects callers. %}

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

{% fill one or more runnable shell examples, each preceded by a # should comment naming its expected result. Use shell continuations only when needed to copy a multiline command. Prefer a safe preview when supported. Show a meaningful combination of options when it helps the reader. %}
{% if the CLI documents more commands locally %}

{% fill repeat the H3 command layout for every remaining local command in the order used by the contents or page outline. Leave separately documented subcommands at their linked destinations. Decide whether to include Options, environment mappings and further details separately for each command. Document aliases with their canonical command. %}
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

<!-- /model-template-partial -->
