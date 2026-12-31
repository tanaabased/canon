---
standard: code
owner: code
tags: [code, cli]
status: complete
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Design a command-line interface

**STANDARD:** [Coding](../standards/coding.md)

## Why

People should be able to learn a command at the terminal. Agents and scripts need the same answers without a prompt, and results they can consume without parsing a progress bar.

## Steps

1. Identify the command’s job, callers and supported runtimes. Preserve existing interfaces and let the host control its own presentation.
2. Define the inputs, defaults, prompts, results and exit status. Write [quick and full help](#help-output) from the same information.
3. Choose the [streams](#logging-rules) and styles for each result. [Check the installed command](#verification) as a person and through a pipe.

## Rules

### Options

Support only controls the command needs. Resolve each value once in this order of precedence, from highest to lowest.

**Explicit option → environment → configuration when supported → detected or declared default.**

Keep an explicit false, zero or empty list distinct from omission.

| Common type | Command line        | Environment        |
| ----------- | ------------------- | ------------------ |
| Switch      | `--debug`           | `TOOL_DEBUG=1`     |
| String      | `--name mike`       | `TOOL_NAME=mike`   |
| Number      | `--port 8080`       | `TOOL_PORT=8080`   |
| Choice      | `--format json`     | `TOOL_FORMAT=json` |
| List        | `--item a --item b` | `TOOL_ITEM=a,b`    |

- Show a switch by itself. Accept explicit values such as `--debug=false` to override inherited settings. Avoid automatic `--no-` variants. Preserve established flags and native syntax such as `-Force:$false`.
- Prefer `1` and `0` for environment switches. Accept `true`, `yes`, `on` and `enabled` or `false`, `no`, `off` and `disabled` without regard to case. Empty means off. Unset inherits. Reject unknown values unless the option documents another form.
- Check numbers and choices against the supported range or set. Split environment lists on commas and trim entries. Repeated flags replace the entire inherited list. For example, `TOOL_ITEM=a,b tool --item c --item d` selects only `c,d`.
- Stop interpreting options at `--`. Forward the remaining arguments intact when wrapping another command.

### Interaction

Ask only for unresolved choices. An explicit answer wins even in an interactive terminal.

- Offer `--auto` on commands that prompt. Use available defaults and accept routine confirmations. Avoid adding separate `--yes` and `--non-interactive` flags for new commands.
- Skip prompts when `CI` or `NONINTERACTIVE` is enabled or interactive input is unavailable. Use safe defaults. If a required answer or authorization is missing, exit nonzero and name the input needed.
- Keep `--force` separate for a specific documented override. Neither `--auto` nor a missing terminal grants destructive consent.

### Help output

Make help available offline before setup, prompts or credentials. Use `lower w EMPHACASE` for terminal prose. Keep identifiers literal. Print plain text when piped and reserve paging for interactive terminals.

At every command depth, `-h` shows quick usage and `--help` opens the full reference for that command and its immediate children. A bare multi-command tool shows quick usage. A single command can run without arguments. Skip a separate `help` subcommand. Respect native help when a host owns the interface.

- **Quick help.** Put the preferred invocation with `[options]` below **USAGE**. Show compact **COMMANDS** and **OPTIONS** rows where applicable. Combine `-h / --help` with “show quick / full help” on one row. Save the description and reference material for full help.
- **Full help.** Start with [expanded usage](#expanded-usage), then **DESCRIPTION**, **COMMANDS**, **OPTIONS**, **ENVIRONMENT**, **EXAMPLES** and **NOTES** as applicable. Put additional sections such as exit status where they help. Skip the quick summary. Leave a blank line after each heading and between each bold item and its explanation. Align both at the same indent.
- **Options.** In both views, alphabetize by long name within each group. Put local options first, then a blank line and the applicable globals. Document aliases together. In full help, explain arguments, accepted values, defaults, configuration keys and environment overrides beside the relevant option. Use `on` and `off` for switches. Omit defaults for actions like `--version`.
- **Environment and examples.** Reserve **ENVIRONMENT** for shared controls and explain when each takes effect. Introduce each runnable example with a dim `# should …` comment naming its expected result. Separate notes with blank lines and use a bullet per caveat. Keep essential warnings beside the action.
- **Published references.** Check Markdown against the installed command. Reuse its definitions and examples. Map sections to headings, inline literals to backticks and commands to fenced blocks. Leave out ANSI, terminal wrapping and local values.

### Expanded usage

Lead with the recommended invocation. Write required values as `<value>`, optional parts as `[optional]` and repetitions with `...`. Bold the executable, leave subcommands and required arguments plain and dim optional groups. Use ordinary line breaks. Reserve shell continuations for copyable commands that need them.

- **One form.** Indent one optional flag per line under the invocation, in reference order. Show the long spelling for true aliases. List `-h` and `--help` separately because they do different things. Include version and help in the list.
- **Equivalent forms.** When only the input syntax changes, list each form with `[options]`, preferred first. Repeat the preferred form below and expand the shared flags once. Keep input alternatives out of that list.
- **Different behavior or options.** Give each form its own flag list. Above each, add a dim `# should …` comment explaining the difference. For large command trees, list immediate children and leave each child’s flags to its own help.

### Multiple commands

Keep global options at the root and local options on their command. For example, `items --verbose add --name pen` passes global verbosity to `add`. Reject `items list --name pen` if only `add` accepts `--name`. Reject unknown commands with a useful error and nonzero status before running any handler.

### Version reporting

- Print exactly one leading `v` for every version. Keep `package.json` and internal versions unprefixed. Both `1.2.3` and `v1.2.3` display as `v1.2.3`.
- From source, run `git describe --tags --match 'v[0-9]*' --always` in the CLI’s checkout. Resolve it from the entrypoint, never the caller’s working directory. Show the exact tag (`v1.2.3`), the tag plus distance and hash (`v1.2.3-4-gabcdef0`) or the prefixed short hash when no matching tag is reachable.
- Stamp the version into the distribution. Installed commands report that version without invoking `git`. Display `v0.0.0-unreleased` for an unstamped copy without a source checkout.

### Style surface

Use lowercase action and status labels. Align labels within each summary. Emphasize only the key words. Respect terminal color controls and keep every message understandable without color.

| Style                    | Use                                                    |
| ------------------------ | ------------------------------------------------------ |
| `bold`                   | Executable, item titles and important status           |
| `dim`                    | Optional groups, defaults, inline code and comments    |
| `tp` · `#00c88a`         | All section headings, including `USAGE`, and key verbs |
| `ts` · `#db2777`         | Targets and destinations                               |
| `green`, `yellow`, `red` | Success, warning and failure labels, respectively      |

### Logging rules

Send results to `stdout` and diagnostics to `stderr` or the corresponding native streams. Preserve child output and exit status. A reporting failure must never hide the original failure.

- Resolve debugging from the explicit switch, the tool’s own variable, a supported `DEBUG` namespace selector and finally `RUNNER_DEBUG=1` in GitHub Actions. Default to off. Explicit off wins over inherited debugging.
- With namespace support, accept `--debug=tool:config,tool:engine`. Interpret boolean values first. Bare `--debug` enables the tool’s own diagnostics and leaves the next argument alone.
- Log useful decisions and safe arguments. Redact secrets before displaying or retaining diagnostics. Skip raw dumps of unreviewed arguments or environment variables.

### Machine-readable output

Derive human and machine output from the same result. For JSON, write one value and a newline. For JSONL, write one complete value per line. Keep ANSI, progress, prompts and debug messages out of machine output. Preserve exit status in every format.

## Examples

### Quick help

```text
USAGE:
  merge [options] <file> <file>...

OPTIONS:
  -a, --arrays <mode>   choose an array strategy [default: auto]
  --compact             print JSON on one line
  -i, --input <file>    add a file (repeatable)

  --debug               send diagnostics to stderr
  -h / --help           show quick / full help
  -V, --version         show the version
```

### Equivalent inputs

The same command accepts positional paths or repeated flags. Here’s the start of its full help.

```text
USAGE:

  merge <file> <file>... [options]
  merge --input <file> --input <file>... [options]

  merge <file> <file>...
    [--arrays <mode>]
    [--compact]
    [--debug]
    [-h]
    [--help]
    [--version]

DESCRIPTION:

  merge two or more JSON files from left to right. later values win.
```

### Different operations

Only the second form accepts `--dry-run`.

```text
USAGE:

  # should list files that differ from the cache
  tool cache check
    [--json]

  # should update the cache or preview the changes
  tool cache sync
    [--dry-run]
    [--json]
```

### Full command reference

```text
USAGE:

  devtool start [service...]
    [--timeout <seconds>]
    [-h]
    [--help]

DESCRIPTION:

  start all services or just the named services and their dependencies.

OPTIONS:

  --timeout <seconds>

  wait up to 60 seconds by default. a positive integer overrides
  DEVTOOL_TIMEOUT and the start.timeout setting.

  -h / --help

  show quick usage with -h or this reference with --help.

ENVIRONMENT:

  NO_COLOR

  set a nonempty value to disable terminal colors.

EXAMPLES:

  # should wait up to 90 seconds for the database
  devtool start database --timeout 90

EXIT STATUS:

  0   ready
  1   startup failed

NOTES:

  • a timeout stops the wait. services may still be starting.
```

## Verification

Compare both help views with actual behavior. Run each input form. Check that equivalent forms agree and that flags specific to one operation appear only there. Try competing inputs, a missing required answer without a terminal and a disabled debug override. Capture results, diagnostics and exit status separately for success and failure. Run the source and packaged commands from an unrelated checkout and check each version. Check terminal and redirected output with and without color. Parse promised JSON or JSONL with debugging enabled.

## Related material

- To implement a CLI with Bun, see [Build a TypeScript or JavaScript CLI](https://github.com/tanaabased/canon/blob/main/guides/code-typescript-cli.md).
- To implement a shell command or wrapper, see [Build a shell CLI](https://github.com/tanaabased/canon/blob/main/guides/code-shell-cli.md).
- To publish a command reference, see [Write a README](https://github.com/tanaabased/canon/blob/main/guides/docs-readme.md#link-commands-and-settings).
