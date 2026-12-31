#!/usr/bin/env bun
import { spawnSync } from 'node:child_process';

import { syncTemplates } from '../template-validation/sync-templates.js';

const baselines = new Map();
function previous(file) {
  if (!baselines.has(file)) {
    const result = spawnSync('git', ['show', 'HEAD:' + file], { encoding: 'utf8' });
    baselines.set(file, result.status === 0 ? result.stdout : null);
  }
  return baselines.get(file);
}

const args = process.argv.slice(2);
const write = !args.length;
try {
  if (!write && args.join(' ') !== '--check')
    throw new Error('USAGE: bun bin/sync-templates.js [--check]');
  const count = syncTemplates({
    write,
    previous,
    report: (message) => process.stdout.write(message + '\n'),
  });
  if (!write && count) throw new Error('Run bun run sync:templates and review the changes.');
} catch (error) {
  process.stderr.write(error.message + '\n');
  process.exitCode = 1;
}
