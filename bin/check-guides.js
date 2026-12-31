#!/usr/bin/env bun
import { realpathSync } from 'node:fs';
import path from 'node:path';
import checkGuideInput from '../guide-validation/check-guide-input.js';

const root = realpathSync(path.join(import.meta.dir, '..'));
const inputs = process.argv.slice(2);
if (!inputs.length || inputs.includes('--help')) {
  process.stdout.write('USAGE: bun run check:guides <guides/file.md | skills/folder> [...]\n');
  if (!inputs.length) process.exitCode = 1;
} else {
  for (const input of inputs) {
    try {
      await checkGuideInput(root, input);
      process.stdout.write(input + ' passed\n');
    } catch (error) {
      process.stderr.write(input + ': ' + error.message + '\n');
      process.exitCode = 1;
    }
  }
}
