#!/usr/bin/env bun
import { globSync, readFileSync, realpathSync, statSync } from 'node:fs';
import path from 'node:path';

import checkTemplate from '../utils/check-template.js';

const inputs = process.argv.slice(2);
if (inputs.includes('--help')) {
  process.stdout.write(
    'Usage: bun scripts/validate-template.js [file ...]\nWithout paths, check templates in this checkout.\n',
  );
  process.exit(0);
}

const root = path.resolve(import.meta.dir, '..');
const files = inputs.length
  ? inputs
  : globSync(['templates/**/*', 'skills/*/templates/**/*'], {
      cwd: root,
      withFileTypes: true,
    })
      .filter((entry) => entry.isFile() || entry.isSymbolicLink())
      .map((entry) => path.relative(process.cwd(), path.join(entry.parentPath, entry.name)))
      .sort();

for (const file of files) {
  try {
    const source = realpathSync(file);
    if (!statSync(source).isFile()) throw new Error('Expected a template file.');
    const text = readFileSync(source, 'utf8');
    if (!inputs.length && !file.endsWith('.txt') && !source.endsWith('.txt') && !/{%|%}/.test(text))
      continue;
    if (path.basename(file) !== path.basename(source))
      throw new Error('Keep the source filename ' + path.basename(source) + ' in the symlink.');
    checkTemplate(file, text);
    process.stdout.write(file + ' passed\n');
  } catch (error) {
    process.stderr.write(file + ': ' + error.message + '\n');
    process.exitCode = 1;
  }
}
