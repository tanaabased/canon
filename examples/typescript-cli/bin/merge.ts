#!/usr/bin/env bun
import { readFileSync } from 'node:fs';
import { parseArgs, styleText } from 'node:util';

const SCRIPT_VERSION = '';

function readSettings(file: string): Record<string, unknown> {
  const data = JSON.parse(readFileSync(file, 'utf8'));
  if (!data || typeof data !== 'object' || Array.isArray(data))
    throw new Error('expected a JSON object in ' + file);
  return data;
}

function help(full: boolean) {
  const name = styleText('bold', 'merge');
  const usage = name + ' <file> <file>...';
  const options = styleText('dim', '[options]');
  if (!full)
    return `USAGE:
  ${name} ${options} <file> <file>...

OPTIONS:
  -i, --input <file>  add a file (repeatable)

  -h / --help         show quick / full help
  -V, --version       show the version`;

  return `USAGE:

  ${usage} ${options}
  ${name} --input <file> --input <file>... ${options}

  ${usage}
    [-h]
    [--help]
    [--version]

DESCRIPTION:

  combine JSON objects. later files replace whole values at matching keys.

OPTIONS:

  ${styleText('bold', '-i, --input <file>')}

  repeat for each file instead of using positional paths. either form
  replaces the comma-separated list in MERGE_INPUT.

  ${styleText('bold', '-h / --help')}

  show quick usage or this reference.

  ${styleText('bold', '-V, --version')}

  print the version and exit.

EXAMPLES:

  ${styleText('dim', '# should apply local settings last')}
  ${name} base.json local.json`;
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      input: { type: 'string', short: 'i', multiple: true },
      h: { type: 'boolean' },
      help: { type: 'boolean' },
      version: { type: 'boolean', short: 'V' },
    },
  });
  if (values.h || values.help) return help(Boolean(values.help));
  if (values.version) return 'v' + (SCRIPT_VERSION || '0.0.0-unreleased');
  if (values.input && positionals.length) throw new Error('choose paths or --input');
  const defaults =
    process.env.MERGE_INPUT?.split(',')
      .map((file) => file.trim())
      .filter(Boolean) ?? [];
  const files = values.input ?? (positionals.length ? positionals : defaults);
  if (files.length < 2) throw new Error('provide at least two files');
  const settings = files.reduce((result, file) => ({ ...result, ...readSettings(file) }), {});
  return JSON.stringify(settings, null, 2);
}

try {
  console.log(main());
} catch (error) {
  console.error('error', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
