import { readFile } from 'node:fs/promises';

import { run } from '@tanaab/clikit';

import manifest from '../../../package.json' with { type: 'json' };
import { inspectInventory, previewTests } from '../inventory.js';

function route(description, select) {
  return {
    description,
    options: {
      input: {
        type: 'string',
        positional: 'only',
        required: true,
        metavar: 'file',
        description: 'JSON request with the checkout root',
      },
    },
    async run({ options }) {
      const input = JSON.parse(await readFile(options.input, 'utf8'));
      const catalog = await inspectInventory(input.root);
      return JSON.stringify(select(catalog, input), null, 2);
    },
  };
}

process.exitCode = await run({
  name: 'labeler',
  envPrefix: 'LABELER_JS',
  debug: { namespace: 'labeler.js' },
  version: manifest.version,
  description: 'inspect available test groups or preview a selection without changing labels.',
  examples: [
    {
      command: 'bun labeler.js inventory request.json',
      outcome: 'list test groups for the checkout specified in request.json',
    },
  ],
  commands: {
    inventory: route('list groups and workflow coverage.', (catalog) => catalog),
    preview: route('preview the proposed test labels.', previewTests),
  },
});
