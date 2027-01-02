#!/usr/bin/env bun
import { realpathSync } from 'node:fs';
import path from 'node:path';

import checkFiles from '../cli/check-files.js';
import checkGuideInput from '../guide-validation/check-guide-input.js';

const root = realpathSync(path.join(import.meta.dir, '..'));
process.exitCode = await checkFiles(
  'check-guides.js',
  'check source guides or skill directories.',
  (file) => checkGuideInput(root, file),
);
