import assert from 'node:assert/strict';

import { runCli } from './repository-policy-command.js';
import { CREATION_PLAN, TARGET } from '../test/fake-github.js';

function captureStream() {
  let content = '';

  return {
    read: () => content,
    write: (chunk) => {
      content += chunk;
    },
  };
}

describe('skills/project-author/scripts/repository-policy', async () => {
  it('should dispatch inspect and print JSON', async () => {
    const stdout = captureStream();
    const stderr = captureStream();
    const report = { changes: [], status: 'aligned', target: TARGET };
    const calls = [];
    const client = {
      inspect: (slug) => {
        calls.push({ command: 'inspect', slug });
        return report;
      },
    };

    const status = await runCli(['inspect', TARGET, '--json'], { client, stderr, stdout });

    assert.equal(status, 0);
    assert.deepEqual(calls, [{ command: 'inspect', slug: TARGET }]);
    assert.equal(stdout.read(), `${JSON.stringify(report, null, 2)}\n`);
    assert.equal(stderr.read(), '');
  });

  it('should let an explicit false override inherited JSON before or after the command', async () => {
    const client = { inspect: (target) => ({ changes: [], status: 'aligned', target }) };
    const env = { REPOSITORY_POLICY_JS_JSON: '1' };
    const inherited = captureStream();
    assert.equal(await runCli(['inspect', TARGET], { client, env, stdout: inherited }), 0);
    assert.equal(JSON.parse(inherited.read()).target, TARGET);
    for (const args of [
      ['--json=false', 'inspect', TARGET],
      ['inspect', TARGET, '--json=false'],
    ]) {
      const stdout = captureStream();
      const status = await runCli(args, { client, env, stdout });
      assert.equal(status, 0);
      assert.ok(stdout.read().startsWith('target: ' + TARGET));
    }
  });

  it('should pass apply authorization flags to the client', async () => {
    const stdout = captureStream();
    const calls = [];
    const client = {
      apply: (slug, options) => {
        calls.push({ options, slug });
        return { changes: [], status: 'aligned', target: slug };
      },
    };

    const status = await runCli(['apply', TARGET, '--initialize', '--rename-default'], {
      client,
      stdout,
    });

    assert.equal(status, 0);
    assert.deepEqual(calls, [{ options: { initialize: true, renameDefault: true }, slug: TARGET }]);
  });

  it('should print usage errors without constructing a client', async () => {
    const stderr = captureStream();

    const status = await runCli(['inspect'], { stderr });

    assert.equal(status, 1);
    assert.match(stderr.read(), /OWNER\/REPO/);
  });

  it('should pass the JSON plan to creation and metadata commands', async () => {
    for (const [command, method] of [
      ['create', 'create'],
      ['inspect-metadata', 'inspectMetadata'],
      ['apply-metadata', 'applyMetadata'],
    ]) {
      const stdout = captureStream();
      const calls = [];
      const client = {
        [method]: (slug, plan) => {
          calls.push({ slug, plan });
          return { changes: [], status: 'aligned', target: slug };
        },
      };
      const status = await runCli([command, TARGET, '--metadata', 'plan.json', '--json'], {
        client,
        stdout,
        readFile: () => JSON.stringify(CREATION_PLAN),
      });
      assert.equal(status, 0);
      assert.deepEqual(calls, [{ slug: TARGET, plan: CREATION_PLAN }]);
    }
  });

  it('should reject unreadable or malformed plans before mutation', async () => {
    for (const readFile of [
      () => '{invalid',
      () => {
        throw new Error('unreadable');
      },
    ]) {
      const stderr = captureStream();
      let calls = 0;
      assert.equal(
        await runCli(['create', TARGET, '--metadata', 'plan.json', '--json'], {
          client: {
            create: () => {
              calls += 1;
            },
          },
          readFile,
          stderr,
        }),
        1,
      );
      assert.equal(calls, 0);
      assert.ok(JSON.parse(stderr.read()).error);
    }
  });

  it('should reject unexpected flags and ambiguous plans before contacting GitHub', async () => {
    const calls = [];
    const client = new Proxy({}, { get: (_, method) => () => calls.push(method) });
    for (const args of [
      ['delete', TARGET],
      ['inspect', TARGET, '--force'],
      ['inspect', TARGET, '--rename-default'],
      ['apply', TARGET, '--initialize=false'],
      ['apply', TARGET, '--no-rename-default'],
      ['create', TARGET],
      ['apply-metadata', TARGET],
      ['apply', TARGET, '--metadata', 'plan.json'],
      ['inspect-metadata', TARGET, '--metadata'],
      ['create', TARGET, '--metadata', 'one', '--metadata', 'two'],
      ['create', TARGET, '--metadata', '--json', 'plan.json'],
    ]) {
      assert.equal(
        await runCli(args, {
          client,
          stderr: captureStream(),
          stdout: captureStream(),
          readFile: () => '{}',
        }),
        1,
        args.join(' '),
      );
    }
    assert.deepEqual(calls, []);
  });
  it('should keep flags before the command and skip the client on help', async () => {
    const stdout = captureStream();
    const calls = [];
    const client = {
      apply(slug, opts) {
        calls.push([slug, opts]);
        return { status: 'ok' };
      },
    };
    assert.equal(await runCli(['--json', '--initialize', 'apply', TARGET], { stdout, client }), 0);
    assert.deepEqual(JSON.parse(stdout.read()), { status: 'ok' });
    assert.equal(await runCli(['apply', '--help'], { stdout, client }), 0);
    assert.deepEqual(calls, [[TARGET, { initialize: true, renameDefault: false }]]);
  });
});
