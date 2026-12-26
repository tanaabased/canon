import assert from 'node:assert/strict';

import parseValidateSkillArgs from '../utils/parse-validate-skill-args.js';

describe('skills/skill-advisor/utils/parse-validate-skill-args', () => {
  it('should reject unknown options including the retired publisher flag', () => {
    assert.deepEqual(parseValidateSkillArgs(['--org', 'pirog']), { org: 'pirog' });
    assert.throws(() => parseValidateSkillArgs(['--owner', 'pirog']), /Unknown option/);
    assert.throws(() => parseValidateSkillArgs(['--organisation', 'pirog']), /Unknown option/);
  });

  it('should parse validator values and help without exiting', () => {
    assert.deepEqual(
      parseValidateSkillArgs([
        '--skill-dir',
        '/skill',
        '--org',
        'pirog',
        '--namespace',
        'agent-system',
        '--container',
        'openclaw-plugin',
        '--help',
      ]),
      {
        container: 'openclaw-plugin',
        help: true,
        namespace: 'agent-system',
        org: 'pirog',
        skillDir: '/skill',
      },
    );
  });
});
