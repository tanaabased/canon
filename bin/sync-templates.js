#!/usr/bin/env bun
import { spawnSync } from 'node:child_process';

import { run } from '@tanaab/clikit';

import { syncTemplates } from '../template-validation/sync-templates.js';

const baselines = new Map();
function previous(file) {
  if (!baselines.has(file)) {
    const result = spawnSync('git', ['show', 'HEAD:' + file], { encoding: 'utf8' });
    baselines.set(file, result.status === 0 ? result.stdout : null);
  }
  return baselines.get(file);
}

const argv = process.argv.slice(2);
process.exitCode = await run(
  {
    name: 'sync-templates.js',
    debug: false,
    command: {
      description: 'update template copies. use --check to report drift without writing.',
      options: { check: { type: 'boolean', default: false, description: 'only check for drift' } },
      run({ options }) {
        // Writing is the bare invocation only. Explicit false must never enable it.
        if (argv.length && !(argv.length === 1 && argv[0] === '--check'))
          throw new Error('Expected no arguments or --check.');
        const count = syncTemplates({
          write: !options.check,
          previous,
          report: (message) => process.stdout.write(message + '\n'),
        });
        if (options.check && count)
          throw new Error('Run bun run sync:templates and review the changes.');
      },
    },
  },
  { argv },
);
