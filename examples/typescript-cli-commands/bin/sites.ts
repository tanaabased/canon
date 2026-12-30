#!/usr/bin/env bun
import { readFileSync } from 'node:fs';
import { parseArgs, styleText } from 'node:util';

const SCRIPT_VERSION = '';
type Sites = Record<string, string>;

const commands = {
  list: {
    summary: 'list site names',
    usage: 'list',
    example: 'sites list --prefix doc',
    run(sites: Sites, args: string[]) {
      const { values } = parseArgs({ args, options: { prefix: { type: 'string' } } });
      return Object.keys(sites)
        .filter((name) => name.startsWith(values.prefix ?? ''))
        .join('\n');
    },
  },
  url: {
    summary: 'print the address of one site',
    usage: 'url <name>',
    example: 'sites url docs',
    run(sites: Sites, args: string[]) {
      const { positionals } = parseArgs({ args, allowPositionals: true });
      const [name] = positionals;
      if (positionals.length !== 1 || !Object.hasOwn(sites, name))
        throw new Error('choose one name from sites list');
      return sites[name];
    },
  },
};

function help(command: keyof typeof commands | undefined, full: boolean) {
  const name = styleText('bold', 'sites');
  const item = command && commands[command];
  const usage = item?.usage ?? '<command>';
  const options = [
    ...(command === 'list'
      ? [['--prefix <text>', 'keep names starting with this text. defaults to all names.']]
      : []),
    ['--file <path>', 'read this inventory before running a command. defaults to sites.json.'],
    ['-h / --help', 'show quick / full help'],
    ['-V, --version', 'show the version'],
  ];
  const gap = full ? '\n\n' : '\n';
  function section(title: string, rows: string[][]) {
    return (
      styleText('green', title + ':') +
      gap +
      rows
        .map(([key, description]) =>
          full
            ? '  ' + styleText('bold', key) + '\n\n  ' + description
            : '  ' + key.padEnd(19) + description.split('.')[0],
        )
        .join(gap)
    );
  }
  const sections = [
    'USAGE:' +
      gap +
      '  ' +
      name +
      ' ' +
      styleText('dim', full ? '[--file <path>]' : '[options]') +
      ' ' +
      usage,
  ];
  if (full) {
    if (command === 'list') sections[0] += '\n    [--prefix <text>]';
    sections[0] += '\n    [-h]\n    [--help]\n    [--version]';
    sections.push(
      'DESCRIPTION:\n\n  ' + (item?.summary ?? 'look up sites in a JSON inventory') + '.',
    );
  }
  if (!item)
    sections.push(
      section(
        'COMMANDS',
        Object.entries(commands).map(([key, c]) => [key, c.summary]),
      ),
    );
  sections.push(section('OPTIONS', options));
  if (full)
    sections.push(
      'EXAMPLES:\n\n  ' +
        styleText('dim', '# should ' + (item?.summary ?? 'list site names')) +
        '\n  ' +
        (item?.example ?? 'sites list'),
    );
  return sections.join('\n\n');
}

function main(args: string[]) {
  const file = args[0] === '--file' ? args.splice(0, 2)[1] : 'sites.json';
  if (!file) throw new Error('--file needs a path');
  const command = args[0] === 'list' || args[0] === 'url' ? args[0] : undefined;
  if (command) args.shift();
  if (args.includes('--help') || args.includes('-h') || (!command && !args.length))
    return help(command, args.includes('--help'));
  if (args.includes('--version') || args.includes('-V'))
    return 'v' + (SCRIPT_VERSION || '0.0.0-unreleased');
  if (!command) throw new Error('choose list or url. try sites -h');
  const sites: Sites = JSON.parse(readFileSync(file, 'utf8'));
  return commands[command].run(sites, args);
}

try {
  console.log(main(process.argv.slice(2)));
} catch (error) {
  console.error('error', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
