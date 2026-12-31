import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs, styleText } from 'node:util';

function sourceVersion() {
  const root = resolve(import.meta.dirname, '../..');
  if (!existsSync(resolve(root, '.git'))) return '0.0.0-unreleased';
  return execFileSync('git', ['describe', '--tags', '--match', 'v[0-9]*', '--always'], {
    cwd: root,
    encoding: 'utf8',
  }).trim();
}

function slug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function main(args: string[], version: string) {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: {
      version: { type: 'boolean', short: 'V' },
      h: { type: 'boolean' },
      help: { type: 'boolean' },
    },
  });
  const name = styleText('bold', 'slug');
  if (values.help) {
    return `USAGE:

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
  ${name} 'First Flight'`;
  } else if (values.h) {
    return `USAGE:
  ${name} [options] <title>

OPTIONS:
  -h / --help      show quick / full help
  -V, --version    show the version`;
  }
  if (values.version) return 'v' + (version || sourceVersion()).replace(/^v/, '');
  const [title] = positionals;
  const result = title && slug(title);
  if (positionals.length !== 1 || !result)
    throw new Error('provide one title with ASCII letters or digits');
  return result;
}
