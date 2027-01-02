#!/usr/bin/env bun
import { realpathSync } from 'node:fs';
import path from 'node:path';

import checkFiles from '../cli/check-files.js';
import { checkSourceGuide } from '../guide-validation/guide-validation.js';

process.exitCode = await checkFiles(
  'validate-guide.js',
  'check source guides at guides/<name>.md.',
  (file) => {
    const target = realpathSync(file);
    const root = path.dirname(path.dirname(target));
    const relative = path.relative(root, target);
    if (!/^guides\/[a-z0-9-]+\.md$/.test(relative))
      throw new Error('Expected a source guide at guides/<name>.md.');
    checkSourceGuide(root, relative);
  },
);
