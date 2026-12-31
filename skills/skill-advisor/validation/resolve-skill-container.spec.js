import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import resolveSkillContainer from './resolve-skill-container.js';

describe('skills/skill-advisor/validation/resolve-skill-container', () => {
  it('should prefer overrides, then plugin manifests, then the enclosing agent workspace', async () => {
    const rootDir = await mkdtemp(path.join(os.tmpdir(), 'canon-skill-container-'));
    const skillDir = path.join(rootDir, 'skills', 'github-cli');

    try {
      await mkdir(skillDir, { recursive: true });
      assert.equal(await resolveSkillContainer(skillDir), 'standalone');
      await mkdir(path.join(rootDir, '.agent-system'));
      await writeFile(path.join(rootDir, '.agent-system', 'agent.yaml'), 'agent: {}\n');
      assert.equal(await resolveSkillContainer(skillDir), 'agent-workspace');
      await writeFile(path.join(rootDir, 'openclaw.plugin.json'), '{}\n');

      assert.equal(await resolveSkillContainer(skillDir), 'openclaw-plugin');
      assert.equal(await resolveSkillContainer(skillDir, 'standalone'), 'standalone');
      assert.equal(await resolveSkillContainer(skillDir, 'agent-workspace'), 'agent-workspace');
      await mkdir(path.join(rootDir, '.codex-plugin'));
      await writeFile(path.join(rootDir, '.codex-plugin', 'plugin.json'), '{}\n');
      assert.equal(await resolveSkillContainer(skillDir), 'codex-plugin');
      await assert.rejects(
        resolveSkillContainer(skillDir, 'unknown'),
        /Skill container must be one of/,
      );
    } finally {
      await rm(rootDir, { force: true, recursive: true });
    }
  });
});
