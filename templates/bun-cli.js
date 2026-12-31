#!/usr/bin/env bun

import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { format, inspect, parseArgs } from 'node:util';

import ansis from 'ansis';
import Debug from 'debug';

const CLI_NAME = path.basename(process.argv[1] ?? 'bun-cli');
const DEBUG_NAMESPACE = '@tanaab/bun-cli';
const color = ansis.extend({
  tp: '#00c88a',
  ts: '#db2777',
});
const { bold, dim, green, red, tp, ts, yellow } = color;

const SCRIPT_VERSION = '';

function getSourceVersion() {
  const bin = import.meta.dirname;
  const root = path.dirname(bin);
  if (path.basename(bin) !== 'bin' || !existsSync(path.join(root, '.git')))
    return '0.0.0-unreleased';
  try {
    return execFileSync('git', ['describe', '--tags', '--match', 'v[0-9]*', '--always'], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '0.0.0-unreleased';
  }
}

const debug = Debug(DEBUG_NAMESPACE);

function normalizeMessage(message, stream) {
  if (typeof message === 'string') {
    return message;
  }

  return inspect(message, {
    colors: stream.isTTY,
    depth: 6,
  });
}

function writeLine(stream, message = '', ...args) {
  const line = format(normalizeMessage(message, stream), ...args);
  const styled = stream.isTTY || process.env.FORCE_COLOR;
  stream.write((styled ? line : ansis.strip(line)) + '\n');
}

function writeStatus(stream, label, colorize, message = '', ...args) {
  const normalizedMessage = normalizeMessage(message, stream);
  writeLine(stream, `${bold(colorize(label))} ${format(normalizedMessage, ...args)}`);
}

function log(message = '', ...args) {
  writeLine(process.stdout, message, ...args);
}

function note(message = '', ...args) {
  writeStatus(process.stdout, 'note', ts, message, ...args);
}

function success(message = '', ...args) {
  writeStatus(process.stdout, 'done', green, message, ...args);
}

function warn(message = '', ...args) {
  writeStatus(process.stderr, 'warn', yellow, message, ...args);
}

function fail(message = '', exitCode = 1) {
  writeStatus(process.stderr, 'error', red, message);
  process.exit(exitCode);
}

function switchValue(value) {
  const key = String(value).trim().toLowerCase();
  if (['1', 'true', 'yes', 'on', 'enabled'].includes(key)) return true;
  if (['', '0', 'false', 'no', 'off', 'disabled'].includes(key)) return false;
}

function enabled(value, name) {
  const result = switchValue(value ?? '0');
  if (result === undefined) throw new Error(`expected on or off for ${name}`);
  return result;
}

function configureDebug(value) {
  // the debug library already handles DEBUG selectors
  if (value === undefined && process.env.DEBUG !== undefined) return;
  const setting = value ?? (process.env.RUNNER_DEBUG === '1' ? 'on' : 'off');
  const active = switchValue(setting);
  if (active === undefined) Debug.enable(setting);
  else Debug.enable(active ? `${DEBUG_NAMESPACE},${DEBUG_NAMESPACE}:*` : '');
}

function resolveInvocation(args) {
  // attach switch values to avoid consuming a subcommand or child flag
  const end = args.indexOf('--');
  return parseArgs({
    args: args.map((arg, i) =>
      (end < 0 || i < end) && ['--debug', '--auto', '--force'].includes(arg) ? `${arg}=1` : arg,
    ),
    allowPositionals: true,
    options: {
      h: { type: 'boolean' },
      help: { type: 'boolean' },
      version: { type: 'boolean', short: 'V' },
      debug: { type: 'string' },
      force: { type: 'string' },
      auto: { type: 'string' },
      item: { type: 'string', multiple: true },
    },
  });
}

function showHelp(full) {
  if (!full) {
    return log(`${tp('USAGE:')}
  ${bold(CLI_NAME)} ${dim('[options]')}

${tp('OPTIONS:')}
  ${bold('--auto')}           use defaults without prompting
  ${bold('--force')}          keep duplicate items
  ${bold('--item <value>')}   add an item (repeatable)

  ${bold('--debug')}          send diagnostics to stderr
  ${bold('-h / --help')}      show quick / full help
  ${bold('-V, --version')}    show the version`);
  }
  log(`${tp('USAGE:')}

  ${bold(CLI_NAME)}
    ${dim('[--auto]')}
    ${dim('[--force]')}
    ${dim('[--item <value>...]')}
    ${dim('[--debug]')}
    ${dim('[-h]')}
    ${dim('[--help]')}
    ${dim('[--version]')}

${tp('DESCRIPTION:')}

  collect items for a report and print the list and count.

${tp('OPTIONS:')}

  ${bold('--auto')}

  skip the optional item prompt. overrides ${dim('TANAAB_AUTO')}. defaults to off.

  ${bold('--force')}

  keep duplicate items. overrides ${dim('TANAAB_FORCE')}. defaults to off.

  ${bold('--item <value>')}

  repeat this flag to replace the comma-separated list in ${dim('TANAAB_ITEM')}.


  ${bold('--debug')}

  send diagnostics to ${dim('stderr')}. overrides ${dim('TANAAB_DEBUG')}.
  select a namespace with ${dim('--debug=' + DEBUG_NAMESPACE)}.
  use ${dim('--debug=false')} to silence inherited diagnostics.

  ${bold('-h / --help')}

  use ${dim('-h')} for quick help or ${dim('--help')} for this reference.

  ${bold('-V, --version')}

  print the version and exit.

${tp('ENVIRONMENT:')}

  ${bold('CI')}

  enable to skip prompts in automated runs.

  ${bold('DEBUG')}

  select debug namespaces when ${dim('--debug')} and ${dim('TANAAB_DEBUG')} are unset.

  ${bold('FORCE_COLOR')}

  set to ${dim('1')} to enable styling in redirected output.

  ${bold('NONINTERACTIVE')}

  enable to skip prompts even in a terminal.

  ${bold('NO_COLOR')}

  set a nonempty value to disable terminal styling.

  ${bold('RUNNER_DEBUG')}

  set to ${dim('1')} to enable diagnostics unless overridden.

${tp('EXAMPLES:')}

  ${dim('# should collect a and b once each')}
  ${bold(CLI_NAME)} ${dim('--force=false --item a --item a --item b')}

${tp('NOTES:')}

  • explicit ${dim('--force=false')} drops duplicates even with ${dim('TANAAB_FORCE=1')}.`);
}

async function runCli({ auto, force, items, positionals }) {
  if (
    !auto &&
    !items.length &&
    !positionals.length &&
    process.stdin.isTTY &&
    process.stderr.isTTY &&
    !enabled(process.env.CI, 'CI') &&
    !enabled(process.env.NONINTERACTIVE, 'NONINTERACTIVE')
  ) {
    const { createInterface } = await import('node:readline/promises');
    const prompt = createInterface({ input: process.stdin, output: process.stderr });
    try {
      const item = await prompt.question('optional item: ');
      if (item) items.push(item);
    } finally {
      prompt.close();
    }
  }
  debug('force=%s auto=%s items=%d', force ? 'on' : 'off', auto ? 'on' : 'off', items.length);
  if (positionals.length) warn('handle or reject positional arguments before shipping this CLI');
  const selected = force ? items : [...new Set(items)];
  note('received repeatable items: %s', selected.join(',') || 'none');
  success('%s %s', tp('collected'), ts(String(selected.length)));
}

async function main(args) {
  const { values, positionals } = resolveInvocation(args);
  if (values.h || values.help) return showHelp(values.help);
  if (values.version) {
    const version = SCRIPT_VERSION || getSourceVersion();
    return log(`v${version.replace(/^v/, '')}`);
  }
  configureDebug(values.debug ?? process.env.TANAAB_DEBUG);
  await runCli({
    auto: enabled(values.auto ?? process.env.TANAAB_AUTO, '--auto'),
    force: enabled(values.force ?? process.env.TANAAB_FORCE, '--force'),
    items:
      values.item ??
      (process.env.TANAAB_ITEM ?? '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    positionals,
  });
}

await main(process.argv.slice(2)).catch((error) => fail(error.message));
