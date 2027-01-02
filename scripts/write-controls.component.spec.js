import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { runIssueCli } from './project-issues.js';

describe('CLI write controls', () => {
  it('should reject alternate switch spellings before touching a checkout', () => {
    mkdirSync('.temp', { recursive: true });
    const cwd = mkdtempSync(path.resolve('.temp/cli-'));
    try {
      for (const [script, flags] of [
        ['bin/sync-templates.js', ['--no-check', '--check=false', '--check --check']],
        ['scripts/build-plugin-task.js', ['--in-place=true', '--no-in-place', '--in-place']],
      ]) {
        for (const flag of flags) {
          const result = spawnSync(process.execPath, [path.resolve(script), ...flag.split(' ')], {
            cwd,
            env: { ...process.env, CI: 'false' },
            encoding: 'utf8',
          });
          assert.equal(result.status, 1, flag);
          assert.match(result.stderr, /Expected no arguments or --check|disposable CI checkout/);
        }
      }
      assert.deepEqual(readdirSync(cwd), []);
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });
  it('should keep --apply explicit, final and unavailable on read-only commands', async () => {
    let calls = 0;
    const client = new Proxy(
      {},
      {
        get() {
          calls++;
          throw new Error('unexpected client access');
        },
      },
    );
    const streams = { stdout: () => {}, stderr: () => {} };
    for (const args of [
      ['inspect', 'tanaabased', '--apply'],
      ['colors', '--apply', 'tanaabased'],
      ['colors', 'tanaabased', '--apply=true'],
      ['colors', 'tanaabased', '--no-apply'],
      ['colors', 'tanaabased', '--apply', '--apply'],
    ]) {
      assert.equal(await runIssueCli(args, { client }, streams), 1);
    }
    assert.equal(await runIssueCli(['colors', '--help'], { client }, streams), 0);
    assert.equal(calls, 0);
  });
});
