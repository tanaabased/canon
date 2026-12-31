import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import manifest from './package.json' with { type: 'json' };

const source = await readFile('bin/slug.ts', 'utf8');
await mkdir('dist', { recursive: true });
await writeFile(
  'dist/slug.ts',
  source.replace("const SCRIPT_VERSION = '';", `const SCRIPT_VERSION = '${manifest.version}';`),
);
execFileSync('bun', ['build', 'dist/slug.ts', '--target=node', '--outfile=dist/slug']);
const body = (await readFile('dist/slug', 'utf8')).replace(/^#![^\n]*\n/, '');
await writeFile('dist/slug', '#!/usr/bin/env node\n' + body);
await chmod('dist/slug', 0o755);
