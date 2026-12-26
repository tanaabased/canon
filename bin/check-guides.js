#!/usr/bin/env bun
import { realpathSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { checkSourceGuide } from '../lib/guide-validation.js';
import { skillResources } from '../lib/portable-guides.js';

const root = realpathSync(path.join(import.meta.dir, '..'));
const inputs = process.argv.slice(2);
if (!inputs.length || inputs.includes('--help')) {
  process.stdout.write('USAGE: bun run check:guides <guides/file.md | skills/folder> [...]\n');
  if (!inputs.length) process.exitCode = 1;
} else {
  for (const input of inputs) {
    try {
      const target = path.relative(root, realpathSync(input));
      if (/^guides\/[a-z0-9-]+\.md$/.test(target)) checkSourceGuide(root, target);
      else if (/^skills\/[a-z0-9-]+$/.test(target)) {
        const config = path.join(root, target, 'build.config.js');
        if (realpathSync(config) !== config)
          throw new Error('Expected a regular Canon build config.');
        const { canon } = await import(pathToFileURL(config).href);
        if (!skillResources(root, target, canon).some((plan) => plan.guide))
          throw new Error('No current or declared guides to check.');
      } else throw new Error('Expected a Canon guide or skill directory.');
      process.stdout.write(input + ' passed\n');
    } catch (error) {
      process.stderr.write(input + ': ' + error.message + '\n');
      process.exitCode = 1;
    }
  }
}
