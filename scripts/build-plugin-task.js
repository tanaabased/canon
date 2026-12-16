import { execFile, execFileSync } from 'node:child_process';
import {
  copyFile,
  cp,
  lstat,
  mkdir,
  mkdtemp,
  readdir,
  readlink,
  realpath,
  rename,
  rm,
  symlink,
} from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

import { runCLI } from '@tanaab/codex-tools';
import { file as bunFile } from 'bun';

import { advisorGuides, pinGuideDirectories, processGuides } from '../lib/portable-guides.js';
import guideRevision from '../utils/guide-revision.js';
import stampDevelopmentVersion from '../lib/stamp-development-version.js';

const args = process.argv.slice(2);
const inPlace = args.length === 1 && args[0] === '--in-place';
if (args.length && (!inPlace || process.env.CI !== 'true')) {
  throw new Error('Use bun run build:plugin, or add --in-place in a disposable CI checkout.');
}

function isSelected(file, input = []) {
  const patterns = Array.isArray(input) ? input : [input];
  return (
    patterns.some((pattern) => !pattern.startsWith('!') && path.matchesGlob(file, pattern)) &&
    !patterns.some((pattern) => pattern.startsWith('!') && path.matchesGlob(file, pattern.slice(1)))
  );
}

const exec = promisify(execFile);

async function step(label, execute) {
  const started = performance.now();
  process.stderr.write(`[build:plugin] Starting ${label}\n`);
  try {
    const result = await execute();
    process.stderr.write(
      `[build:plugin] Finished ${label} (${Math.round(performance.now() - started)} ms)\n`,
    );
    return result;
  } catch (error) {
    process.stderr.write(`[build:plugin] Failed at ${label}\n`);
    throw error;
  }
}

async function run(label, command, args, cwd) {
  const { stdout } = await step(label, () => exec(command, args, { cwd, encoding: 'utf8' }));
  return stdout;
}

async function trackedFiles(root, label) {
  const files = await run(label, 'git', ['ls-files', '--cached', '-z'], root);
  return [...new Set(files.split('\0').filter(Boolean))];
}

async function packageSkills(root, tracked, revision) {
  const guides = [];
  const configPath = path.join(root, 'cloud.config.js');
  const { default: cloudConfig } = await import(pathToFileURL(configPath).href);
  const shared = tracked.filter((file) =>
    /^(definitions|guides|old\/(guides|standards)|references|standards|templates|values)\//.test(
      file,
    ),
  );
  const documents = tracked.filter(
    (file) => path.basename(file) === 'SKILL.md' && isSelected(file, cloudConfig.skills),
  );
  for (const document of documents) {
    const directory = path.dirname(document);
    const configFile = path.join(directory, 'build.config.js');
    if (!tracked.includes(configFile)) throw new Error(`${configFile}: required for Canon skills.`);

    const { default: config, canon } = await import(
      pathToFileURL(path.join(root, configFile)).href
    );
    guides.push(...advisorGuides(root, directory, canon));
    // An explicit empty list keeps only the skill's own files and materialized links.
    if (!Array.isArray(config.copy) || config.copy.length > 0) {
      const missingCopy = shared.find((file) => !isSelected(file, config.copy));
      if (missingCopy) {
        throw new Error(`${configFile}: shared resource is not selected: ${missingCopy}`);
      }
    }
    const uncovered = tracked.find(
      (file) =>
        file.startsWith(`${directory}/scripts/`) &&
        !isSelected(path.relative(directory, file), config.entrypoints),
    );
    if (uncovered) {
      throw new Error(`${configFile}: command must match entrypoints: ${uncovered}`);
    }
  }
  await step('package skills with Codex Tools', async () => {
    pinGuideDirectories(root, guides, revision);
    const status = await runCLI(['cloud', 'package', configPath]);
    if (status !== 0) throw new Error(`Skill packaging failed (exit ${status}).`);
  });
  await step('prepare portable guides', async () => {
    const { version } = await bunFile(path.join(root, 'package.json')).json();
    processGuides(root, guides, revision, version, true);
  });
}

async function statIfPresent(file) {
  try {
    return await lstat(file);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return undefined;
  }
}

async function snapshotFiles(root, snapshot, tracked) {
  for (const file of tracked) {
    const source = path.join(root, file);
    const parent = path.dirname(source);
    const resolvedParent = await realpath(parent).catch((error) => {
      if (error.code !== 'ENOENT') throw error;
      return undefined;
    });
    if (!resolvedParent) continue;
    if (resolvedParent !== parent) throw new Error(`Expected a regular tracked parent: ${file}`);
    const stat = await statIfPresent(source);
    if (!stat) continue;
    if (!stat.isFile() && !stat.isSymbolicLink()) {
      throw new Error(`Expected a tracked file or link: ${file}`);
    }
    const target = path.join(snapshot, file);
    await mkdir(path.dirname(target), { recursive: true });
    if (stat.isSymbolicLink()) await symlink(await readlink(source), target);
    else await copyFile(source, target);
  }
}

async function stagePlugin(snapshot, staged) {
  const entries = await readdir(snapshot);
  await mkdir(staged);
  for (const entry of entries) {
    if (entry === '.git') continue;
    await cp(path.join(snapshot, entry), path.join(staged, entry), {
      recursive: true,
      verbatimSymlinks: true,
    });
  }
}

async function publishOutput(staged, output, backup) {
  const previous = await statIfPresent(output);
  if (previous && !previous.isDirectory()) throw new Error(`Expected a directory: ${output}`);
  if (previous) await rename(output, backup);
  try {
    await rename(staged, output);
  } catch (error) {
    if (previous) await rename(backup, output);
    throw error;
  }
}

async function buildDist(root, tracked) {
  const scratch = path.join(root, '.temp');
  const output = path.join(root, 'dist');
  await mkdir(scratch, { recursive: true });
  if ((await realpath(scratch)) !== scratch)
    throw new Error(`Expected a regular directory: ${scratch}`);
  const work = await mkdtemp(path.join(scratch, 'build-plugin-'));
  const snapshot = path.join(work, 'source');
  const staged = path.join(work, 'package');
  const backup = path.join(work, 'previous-dist');
  const lock = path.join(scratch, 'build-plugin-publish.lock');
  let published = false;
  try {
    await step('copy tracked inputs to snapshot', () => snapshotFiles(root, snapshot, tracked));
    const description = await run(
      'describe source revision',
      'git',
      ['describe', '--tags', '--match', 'v[0-9]*', '--always', '--dirty'],
      root,
    );
    await step('stamp development manifests', () =>
      stampDevelopmentVersion(snapshot, description.trim()),
    );
    // CODEX TOOLS needs a GIT index; build one from the snapshot, never from the source checkout.
    await run(
      'initialize snapshot Git repository',
      'git',
      ['init', '--quiet', '--template='],
      snapshot,
    );
    await run('index snapshot files', 'git', ['add', '--force', '--all'], snapshot);
    await packageSkills(
      snapshot,
      await trackedFiles(snapshot, 'list tracked snapshot files'),
      revision,
    );
    await step('stage built plugin files', () => stagePlugin(snapshot, staged));
    const verifier = fileURLToPath(new URL('./check-package-task.js', import.meta.url));
    await step('verify staged plugin', () =>
      execFileSync(process.execPath, [verifier, staged], {
        cwd: snapshot,
        stdio: 'inherit',
        env: { ...process.env, CANON_SOURCE_REVISION: revision },
      }),
    );
    await mkdir(lock);
    try {
      await step('replace dist with verified artifact', () =>
        publishOutput(staged, output, backup),
      );
      published = true;
    } finally {
      await rm(lock, { recursive: true, force: true });
    }
    process.stdout.write(`Built Canon plugin in ${output}\n`);
  } finally {
    // if rollback itself failed, leave the last good output at the backup path.
    if (published || !(await statIfPresent(backup))) {
      await rm(work, { recursive: true, force: true });
    }
  }
}

const root = await step('resolve build directory', () => realpath('.'));
const revision = guideRevision(root);
const tracked = await trackedFiles(root, 'list tracked source files (git ls-files --cached -z)');
if (inPlace) await packageSkills(root, tracked, revision);
else await buildDist(root, tracked);
