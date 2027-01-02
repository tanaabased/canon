#!/usr/bin/env bun
import { globSync } from 'node:fs';
import path from 'node:path';

import checkFiles from '../cli/check-files.js';
import checkTemplate, {
  readTemplate,
  templateGlobs,
} from '../template-validation/check-template.js';

const root = process.cwd();
process.exitCode = await checkFiles(
  'validate-template.js',
  'check model templates. without paths, discover templates in templates/ and skills/*/templates/.',
  (file) => checkTemplate(file, readTemplate(file)),
  () =>
    globSync(templateGlobs, {
      cwd: root,
      withFileTypes: true,
    })
      .filter((entry) => entry.isFile() || entry.isSymbolicLink())
      .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)))
      .sort(),
);
