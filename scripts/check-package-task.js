import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { runCLI } from '@tanaab/codex-tools';
import { Glob } from 'bun';

import { collectPluginInfo } from '../lib/plugin-info.js';
import { advisorGuides, processGuides } from '../lib/portable-guides.js';
import guideRevision from '../utils/guide-revision.js';
import parseSkillFrontmatter from '../utils/parse-skill-frontmatter.js';

const [directory, ...extra] = process.argv.slice(2);
if (!directory || directory.startsWith('-') || extra.length) {
  throw new Error('Usage: bun run check:package <extracted-package-directory>');
}

const root = await realpath(directory);
const status = await runCLI(['cloud', 'verify', 'cloud.config.js', '--package', root]);
if (status !== 0) process.exit(status);

const [sourceInfo, packedInfo, openClaw] = await Promise.all([
  collectPluginInfo(await realpath('.')),
  collectPluginInfo(root),
  readFile(path.join(root, 'openclaw.plugin.json'), 'utf8').then(JSON.parse),
]);
assert.deepEqual(
  packedInfo,
  sourceInfo,
  'Package metadata and skills must match the prepared checkout.',
);
assert.equal(openClaw.id, packedInfo.plugin.id, 'OpenClaw and Codex plugin IDs must match.');
assert.equal(openClaw.version, packedInfo.package.version, 'OpenClaw and npm versions must match.');
const source = await realpath('.');
const plans = [];
for (const file of new Glob('skills/*/build.config.js').scanSync({ cwd: source })) {
  const { canon } = await import(pathToFileURL(path.join(source, file)).href);
  const directory = path.dirname(file);
  const skill = await readFile(path.join(root, directory, 'SKILL.md'), 'utf8');
  const { metadata } = parseSkillFrontmatter(skill);
  // Legacy skills still use owner for the publisher.
  if (metadata?.org === 'tanaab')
    assert.equal(
      metadata.version,
      packedInfo.package.version,
      directory + ': incorrect skill version.',
    );
  plans.push(...advisorGuides(source, directory, canon, true));
}
processGuides(
  root,
  plans,
  process.env.CANON_SOURCE_REVISION ?? guideRevision(source),
  packedInfo.package.version,
);
assert.deepEqual(openClaw.skills, ['./skills'], 'OpenClaw must expose the shared skills.');
const pluginInfo = execFileSync(
  process.execPath,
  ['--no-install', path.join(root, 'skills/plugin-info/scripts/plugin-info.js')],
  { cwd: root, encoding: 'utf8' },
);
assert.deepEqual(
  JSON.parse(pluginInfo),
  packedInfo,
  'The plugin info command must report the packed manifests and shipped skills.',
);
