# `merge`

## Usage

```text
merge <file> <file>... [options]
merge --input <file> --input <file>... [options]

merge <file> <file>...
  [--debug]
  [-h]
  [--help]
  [--version]
```

## Description

merge top-level JSON settings from left to right. later values win.

## Options

### `-i, --input <file>`

add a settings file. requires at least 2 values. overrides `MERGE_INPUT`.

use paths or repeated --input flags to replace the inherited list.

### `--debug`

use `--debug=false` to override `MERGE_DEBUG` or select `--debug=merge`. defaults to off.

### `-h / --help`

use `-h` for quick usage or `--help` for the full reference.

### `-V, --version`

print the version and exit.

## Environment

### `DEBUG`

select diagnostic namespaces when `MERGE_DEBUG` is unset.

### `FORCE_COLOR`

set to `1` to enable color when redirected.

### `NO_COLOR`

set a nonempty value to disable styling, even with `FORCE_COLOR`.

### `RUNNER_DEBUG`

set to `1` to enable diagnostics when no other debug setting applies.

## Examples

```sh
# should apply local overrides
merge base.json local.json
```
