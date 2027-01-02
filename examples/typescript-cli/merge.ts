import { readFileSync } from 'node:fs';
import { defineCommand } from '@tanaab/clikit';

function readSettings(file: string): Record<string, unknown> {
  const data = JSON.parse(readFileSync(file, 'utf8'));
  if (!data || typeof data !== 'object' || Array.isArray(data))
    throw new Error('expected a JSON object in ' + file);
  return data;
}

export const command = defineCommand({
  description: 'merge top-level JSON settings from left to right. later values win.',
  options: {
    input: {
      type: 'list',
      short: 'i',
      metavar: 'file',
      minItems: 2,
      positional: true,
      default: [],
      env: true,
      description: 'add a settings file',
      help: 'use paths or repeated --input flags to replace the inherited list.',
    },
  },
  examples: [{ command: 'merge base.json local.json', outcome: 'apply local overrides' }],
  run({ options }) {
    const settings = options.input.reduce(
      (result, file) => ({ ...result, ...readSettings(file) }),
      {},
    );
    return JSON.stringify(settings, null, 2);
  },
});

export const cli = { name: 'merge', command };
