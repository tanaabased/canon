import { readFileSync } from 'node:fs';
import { defineCommand, type MultiCli } from '@tanaab/clikit';

function inventory(file: unknown): Record<string, string> {
  if (typeof file !== 'string' || !file) throw new Error('--file needs a path');
  return JSON.parse(readFileSync(file, 'utf8'));
}

export const cli = {
  name: 'sites',
  description: 'look up sites in a JSON inventory.',
  globals: {
    file: {
      type: 'string',
      metavar: 'path',
      default: 'sites.json',
      description: 'read this inventory',
    },
  },
  commands: {
    list: defineCommand({
      description: 'list site names.',
      options: { prefix: { type: 'string', description: 'keep names starting with this text' } },
      examples: [{ command: 'sites list --prefix doc', outcome: 'list documentation sites' }],
      run({ globals, options }) {
        return Object.keys(inventory(globals.file))
          .filter((name) => name.startsWith(options.prefix ?? ''))
          .join('\n');
      },
    }),
    url: defineCommand({
      description: 'print the address of one site.',
      options: {
        name: { type: 'string', positional: 'only', required: true, description: 'site name' },
      },
      examples: [{ command: 'sites url docs', outcome: 'print the documentation address' }],
      run({ globals, options }) {
        const sites = inventory(globals.file);
        if (!Object.hasOwn(sites, options.name)) throw new Error('choose one name from sites list');
        return sites[options.name];
      },
    }),
  },
} satisfies MultiCli;
