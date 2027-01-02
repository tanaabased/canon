import assert from 'node:assert/strict';
import { run } from '@tanaab/clikit';
import { cli } from './validate-skill.js';

describe('validate-skill', () => {
  it('should distinguish the publisher from the namespace and reject retired flags', async () => {
    let output = '';
    const streams = {
      stdout: (text) => {
        output += text;
      },
      stderr: (text) => {
        output += text;
      },
    };
    const argv = [
      '--skill-dir',
      'examples/skill-validation/piro-issue-summary-advisor',
      '--org',
      'pirog',
      '--namespace',
      'piro',
      '--container',
      'standalone',
    ];
    assert.equal(await run(cli, { ...streams, argv }), 0);
    assert.match(output, /status: ok/);
    for (const flag of ['--owner', '--organisation']) {
      output = '';
      assert.equal(await run(cli, { ...streams, argv: [...argv, flag, 'pirog'] }), 1);
      assert.match(output, /unknown option/i);
    }
  });
});
