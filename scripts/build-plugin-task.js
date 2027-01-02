import { execFile, execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, realpath, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

import { run as runCommand } from '@tanaab/clikit';
import { runCLI } from '@tanaab/codex-tools';
import { file as bunFile } from 'bun';

import {
  skillResources,
  processResources,
  rewriteResources,
} from '../packaging/portable-guides.js';
import { snapshotFiles, statIfPresent } from '../packaging/snapshot-files.js';
import guideRevision from '../packaging/guide-revision.js';
import stampDevelopmentVersion from '../packaging/stamp-development-version.js';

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
  process.stderr.write(`[build:plugin] starting ${label}\n`);
  try {
    const result = await execute();
    process.stderr.write(
      `[build:plugin] finished ${label} (${Math.round(performance.now() - started)} ms)\n`,
    );
    return result;
  } catch (error) {
    process.stderr.write(`[build:plugin] failed at ${label}\n`);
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
  const resources = [];
  const configPath = path.join(root, 'cloud.config.js');
  const { default: cloudConfig } = await import(pathToFileURL(configPath).href);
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
    resources.push(...skillResources(root, directory, canon, false, tracked));
    if (!Array.isArray(config.copy) || config.copy.length) {
      throw new Error(
        `${configFile}: use copy: [] and mirror shared resources with relative symlinks.`,
      );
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
  rewriteResources(root, resources, revision);
  const { version } = await bunFile(path.join(root, 'package.json')).json();
  const stamp = path.join(root, 'cli/command-version.js');
  if ((await realpath(stamp)) !== stamp) throw new Error('Expected a regular CLI version module.');
  await writeFile(stamp, `export default ${JSON.stringify(version)};\n`);
  await step('package skills with Codex Tools', async () => {
    const status = await runCLI(['cloud', 'package', configPath]);
    if (status !== 0) throw new Error(`Skill packaging failed (exit ${status}).`);
  });
  await step('prepare externalized copies', async () => {
    await processResources(root, resources, revision, version, true);
  });
}

async function stagePlugin(snapshot, staged) {
  const output = await run(
    'list package files',
    'npm',
    ['pack', '--dry-run', '--ignore-scripts', '--json'],
    snapshot,
  );
  const [pack] = JSON.parse(output);
  await snapshotFiles(
    snapshot,
    staged,
    pack.files.map(({ path }) => path),
  );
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

async function buildDist(root, tracked, revision) {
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
    // CODEX TOOLS verifies bundled dependencies against the snapshot's own node_modules.
    await run(
      'install locked snapshot dependencies',
      'bun',
      ['install', '--frozen-lockfile', '--ignore-scripts', '--prefer-offline'],
      snapshot,
    );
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
    process.stdout.write(`built CANON plugin in ${output}\n`);
  } finally {
    // if rollback itself failed, leave the last good output at the backup path.
    if (published || !(await statIfPresent(backup))) {
      await rm(work, { recursive: true, force: true });
    }
  }
}

const argv = process.argv.slice(2);
process.exitCode = await runCommand(
  {
    name: 'build-plugin-task.js',
    debug: false,
    command: {
      description: 'build the Canon plugin into dist/.',
      options: {
        'in-place': {
          type: 'boolean',
          default: false,
          description: 'replace source files in a disposable CI checkout',
        },
      },
      async run({ options }) {
        const inPlace = options['in-place'];
        if (
          argv.length &&
          !(argv.length === 1 && argv[0] === '--in-place' && process.env.CI === 'true')
        ) {
          throw new Error(
            'Use bun run build:plugin, or add --in-place in a disposable CI checkout.',
          );
        }
        const root = await step('resolve build directory', () => realpath('.'));
        const revision = guideRevision(root);
        const tracked = await trackedFiles(
          root,
          'list tracked source files (git ls-files --cached -z)',
        );
        if (inPlace) await packageSkills(root, tracked, revision);
        else await buildDist(root, tracked, revision);
      },
    },
  },
  { argv },
);
