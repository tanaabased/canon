#!/usr/bin/env bun
import { parseArgs, styleText } from 'node:util';

const SCRIPT_VERSION = '';

function slug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    version: { type: 'boolean', short: 'V' },
    h: { type: 'boolean' },
    help: { type: 'boolean' },
  },
});
const name = styleText('bold', 'slug');
if (values.help) {
  console.log(`USAGE:

  ${name} <title>
    [-h]
    [--help]
    [--version]

DESCRIPTION:

  make a URL slug from the ASCII letters and digits in a title.

OPTIONS:

  ${styleText('bold', '-h / --help')}

  show quick usage or this reference.

  ${styleText('bold', '-V, --version')}

  print the version and exit.

EXAMPLES:

  ${styleText('dim', '# should print first-flight')}
  ${name} 'First Flight'`);
} else if (values.h) {
  console.log(`USAGE:
  ${name} [options] <title>

OPTIONS:
  -h / --help      show quick / full help
  -V, --version    show the version`);
} else if (values.version) {
  console.log('v' + (SCRIPT_VERSION || '0.0.0-unreleased').replace(/^v/, ''));
} else if (positionals.length !== 1 || !slug(positionals[0])) {
  console.error('error provide one title with ASCII letters or digits');
  process.exitCode = 1;
} else console.log(slug(positionals[0]));
