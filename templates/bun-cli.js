#!/usr/bin/env bun
import { defineCommand, run } from '@tanaab/clikit';

const SCRIPT_VERSION = '';

export const cli = {
  name: 'packing-list',
  version: SCRIPT_VERSION,
  envPrefix: 'TANAAB',
  command: defineCommand({
    description: 'count items, dropping duplicates by default.',
    options: {
      item: { type: 'list', default: [], env: true, description: 'add a packing list item' },
      force: { type: 'boolean', default: false, env: true, description: 'keep duplicate items' },
    },
    examples: [{ command: 'packing-list --item socks --item socks', outcome: 'count one pair' }],
    run({ options, style }) {
      const items = options.force ? options.item : [...new Set(options.item)];
      return 'items: ' + items.join(',') + '\n' + style.action('collected') + ' ' + items.length;
    },
  }),
};

if (import.meta.main) process.exitCode = await run(cli);
