#!/usr/bin/env bun
import { globSync } from 'node:fs';
import path from 'node:path';

import checkTemplate, {
  readTemplate,
  templateGlobs,
} from '../template-validation/check-template.js';

const inputs = process.argv.slice(2);
if (inputs.includes('--help')) {
  process.stdout.write(
    'USAGE: bun scripts/validate-template.js [file ...]\nwithout paths, check .mtpl.txt files in templates/ and skills/*/templates/ under the current directory.\n',
  );
  process.exit(0);
}

const root = process.cwd();
const files = inputs.length
  ? inputs
  : globSync(templateGlobs, {
      cwd: root,
      withFileTypes: true,
    })
      .filter((entry) => entry.isFile() || entry.isSymbolicLink())
      .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)))
      .sort();

for (const file of files) {
  try {
    const text = readTemplate(file);
    checkTemplate(file, text);
    process.stdout.write(file + ' passed\n');
  } catch (error) {
    process.stderr.write(file + ': ' + error.message + '\n');
    process.exitCode = 1;
  }
}
