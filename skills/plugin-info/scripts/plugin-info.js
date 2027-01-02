import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

import { run } from '@tanaab/clikit';

import version from '../../../cli/command-version.js';
import { collectPluginInfo } from '../../../packaging/plugin-info.js' with { type: 'macro' };

const info = collectPluginInfo();
const root = path.resolve(import.meta.dir, '../../..');
function describeCheckout(root) {
  if (
    !existsSync(path.join(root, '.git')) ||
    !existsSync(path.join(root, 'packaging/plugin-info.js'))
  ) {
    return;
  }
  const git = spawnSync('git', ['describe', '--tags', '--match', 'v[0-9]*', '--always'], {
    cwd: root,
    encoding: 'utf8',
  });
  if (git.status === 0) return git.stdout.trim();
}
process.exitCode = await run({
  name: 'plugin-info.js',
  version,
  command: {
    description: 'print the Canon package identity and shipped skills as JSON.',
    options: {},
    run() {
      const developmentVersion = version ? undefined : describeCheckout(root);
      return JSON.stringify(developmentVersion ? { ...info, developmentVersion } : info, null, 2);
    },
  },
});
