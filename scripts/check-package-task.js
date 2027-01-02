import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdir, readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { run } from '@tanaab/clikit';
import { runCLI } from '@tanaab/codex-tools';

import { collectPluginInfo } from '../packaging/plugin-info.js';
import { skillResources, processResources } from '../packaging/portable-guides.js';
import guideRevision from '../packaging/guide-revision.js';
import parseSkillFrontmatter from '../skill-validation/parse-skill-frontmatter.js';

process.exitCode = await run({
  name: 'check-package-task.js',
  command: {
    description: 'verify an extracted Canon package.',
    options: {
      directory: {
        type: 'string',
        positional: 'only',
        required: true,
        description: 'extracted package directory',
      },
    },
    run: ({ options }) => checkPackage(options.directory),
  },
});

async function checkPackage(directory) {
  const root = await realpath(directory);
  for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
    const file = path
      .relative(root, path.join(entry.parentPath, entry.name))
      .split(path.sep)
      .join('/');
    assert.ok(
      file !== 'NOTES.md' && !file.endsWith('.spec.js') && !/^(skills\/[^/]+\/)?test\//.test(file),
      'Unexpected development file: ' + file,
    );
    if (!entry.isFile() && !entry.isDirectory()) {
      throw new Error(
        `Codex cannot fingerprint the plugin hook with this entry: ${path.join(entry.parentPath, entry.name)}`,
      );
    }
  }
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
  assert.equal(
    openClaw.version,
    packedInfo.package.version,
    'OpenClaw and npm versions must match.',
  );
  const source = await realpath('.');
  const plans = [];
  const tracked = execFileSync('git', ['ls-files', '--cached', '-z'], {
    cwd: source,
    encoding: 'utf8',
  })
    .split('\0')
    .filter(Boolean);
  for (const file of tracked.filter((file) => path.matchesGlob(file, 'skills/*/build.config.js'))) {
    const { canon } = await import(pathToFileURL(path.join(source, file)).href);
    const directory = path.dirname(file);
    const skill = await readFile(path.join(root, directory, 'SKILL.md'), 'utf8');
    const { metadata } = parseSkillFrontmatter(skill);
    assert.equal(metadata?.org, 'tanaab', directory + ': incorrect skill publisher.');
    assert.equal(
      metadata.version,
      packedInfo.package.version,
      directory + ': incorrect skill version.',
    );
    plans.push(...skillResources(source, directory, canon, true, tracked));
  }
  const revision = process.env.CANON_SOURCE_REVISION ?? guideRevision(source);
  await processResources(root, plans, revision, packedInfo.package.version, false, source);
  const resources = tracked.filter((file) =>
    path.matchesGlob(file, 'skills/*/{assets/*,guides/*.md,templates/*,README.md}'),
  );
  for (const file of ['hooks/hooks.json', 'hooks/model-template.js', ...resources]) {
    assert.deepEqual(
      await readFile(path.join(root, file)),
      await readFile(path.join(source, file)),
      file,
    );
  }
  // packaged commands must start from the guide directory without GITHUB access.
  for (const [command, usage] of [
    ['repository-policy.js', 'repository-policy inspect <OWNER/REPO>'],
    ['project-issues.js', 'project-issues inspect <ORG|OWNER/REPO>'],
  ]) {
    const help = execFileSync(
      process.execPath,
      ['--no-install', '../scripts/' + command, 'inspect', '--help'],
      {
        cwd: path.join(root, 'skills/project-author/guides'),
        encoding: 'utf8',
      },
    );
    assert.ok(help.includes(usage), command);
    const version = execFileSync(
      process.execPath,
      ['--no-install', '../scripts/' + command, '--version'],
      {
        cwd: path.join(root, 'skills/project-author/guides'),
        encoding: 'utf8',
        env: { ...process.env, REPOSITORY_POLICY_JS_JSON: '0' },
      },
    );
    assert.equal(version.trim(), 'v' + packedInfo.package.version, command);
  }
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
}
