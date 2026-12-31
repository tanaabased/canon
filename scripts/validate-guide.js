#!/usr/bin/env bun
import { realpathSync } from 'node:fs';
import path from 'node:path';

import { checkSourceGuide } from '../guide-validation/guide-validation.js';

const files = process.argv.slice(2);
if (!files.length || files.includes('--help')) {
  process.stdout.write('USAGE: bun scripts/validate-guide.js <project>/guides/<name>.md [...]\n');
  process.exit(files.length ? 0 : 1);
}

for (const file of files) {
  try {
    const target = realpathSync(file);
    const root = path.dirname(path.dirname(target));
    const relative = path.relative(root, target);
    if (!/^guides\/[a-z0-9-]+\.md$/.test(relative))
      throw new Error('Expected a source guide at guides/<name>.md.');
    checkSourceGuide(root, relative);
    process.stdout.write(file + ' passed\n');
  } catch (error) {
    process.stderr.write(file + ': ' + error.message + '\n');
    process.exitCode = 1;
  }
}
