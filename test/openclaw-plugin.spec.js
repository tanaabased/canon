import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import plugin from '../index.js';
import owners from '../references/project-canon.json' with { type: 'json' };
import config from '../hooks/hooks.json' with { type: 'json' };
import manifest from '../openclaw.plugin.json' with { type: 'json' };

function register(pluginConfig) {
  const hooks = new Map();
  plugin.register({ pluginConfig, on: (name, handler) => hooks.set(name, handler) });
  return hooks;
}

describe('index', () => {
  it('should append stable guidance without replacing the prompt or changing the event', () => {
    const hooks = register();
    assert.deepEqual([...hooks.keys()], ['before_prompt_build']);
    const event = Object.freeze({ prompt: 'Keep the user request.', messages: Object.freeze([]) });
    const result = hooks.get('before_prompt_build')(event, {});
    assert.deepEqual(Object.keys(result), ['appendSystemContext']);
    assert.match(result.appendSystemContext, /tanaab-\*/);
    assert.match(result.appendSystemContext, /explicit user instructions/);
    assert.deepEqual(hooks.get('before_prompt_build')({ prompt: 'Another request.' }, {}), result);
  });

  it('should deliver the same project and template guidance on each prompt in both hosts', () => {
    assert.equal(manifest.activation.onStartup, true);
    const root = fileURLToPath(new URL('..', import.meta.url));
    const [group] = config.hooks.UserPromptSubmit;
    const [hook] = group.hooks;
    assert.equal(hook.type, 'command');
    assert.match(hook.statusMessage, /^CANON: .*model template/);
    assert.equal(hook.command, 'node "${PLUGIN_ROOT}/hooks/model-template.js"');
    const handler = register().get('before_prompt_build');
    for (const prompt of ['Use the project guide.', 'Now update that file.']) {
      const result = spawnSync(hook.command, {
        shell: true,
        encoding: 'utf8',
        env: { ...process.env, PLUGIN_ROOT: root },
        input: JSON.stringify({ prompt }),
      });
      assert.equal(result.status, 0, result.stderr);
      const { hookEventName, additionalContext } = JSON.parse(result.stdout).hookSpecificOutput;
      assert.equal(hookEventName, 'UserPromptSubmit');
      assert.match(additionalContext, /[.]mtpl[.]txt/);
      assert.match(additionalContext, /tanaab-render-model-template/);
      assert.match(additionalContext, /root AGENTS[.]md.*Upstream forks skip/);
      for (const [policy, names] of Object.entries(owners)) {
        assert.ok(additionalContext.includes(`${policy} for ${names.join(' and ')}`));
      }
      assert.match(additionalContext, /skip elsewhere/);
      assert.match(additionalContext, /contributing\/.*docs\/.*Making changes/);
      assert.equal(handler({ prompt }).appendSystemContext, additionalContext);
    }
  });

  it('should leave skills available without registering a hook when guidance is disabled', () => {
    assert.equal(register({ guidance: false }).size, 0);
    assert.equal(register({ guidance: true }).size, 1);
  });
});
