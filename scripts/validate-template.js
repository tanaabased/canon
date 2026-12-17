#!/usr/bin/env bun
import { globSync } from 'node:fs';
import path from 'node:path';

import processing from '../templates/template-instructions.md' with { type: 'text' };
import { instructionHeader } from '../utils/template-format.js';
import checkTemplate, { readTemplate } from '../utils/check-template.js';

const instructions = instructionHeader(processing);
const inputs = process.argv.slice(2);
if (inputs.includes('--help')) {
  process.stdout.write(
    'Usage: bun scripts/validate-template.js [file ...]\nWithout paths, check templates/ and skills/*/templates/ under the current directory.\n',
  );
  process.exit(0);
}

const root = process.cwd();
const files = inputs.length
  ? inputs
  : globSync(['templates/**/*', 'skills/*/templates/**/*'], {
      cwd: root,
      withFileTypes: true,
    })
      .filter((entry) => entry.isFile() || entry.isSymbolicLink())
      .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)))
      .sort();

for (const file of files) {
  try {
    const text = readTemplate(file);
    if (!inputs.length && !file.endsWith('.txt') && !/{%|%}/.test(text)) continue;
    checkTemplate(file, text, { instructions });
    process.stdout.write(file + ' passed\n');
  } catch (error) {
    process.stderr.write(file + ': ' + error.message + '\n');
    process.exitCode = 1;
  }
}
