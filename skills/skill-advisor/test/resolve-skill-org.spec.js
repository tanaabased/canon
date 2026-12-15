import assert from 'node:assert/strict';

import resolveSkillOrg from '../utils/resolve-skill-org.js';

describe('skills/skill-advisor/utils/resolve-skill-org', () => {
  it('should default omitted publisher and accept supported explicit publishers', () => {
    assert.equal(resolveSkillOrg(), 'tanaab');
    assert.equal(resolveSkillOrg('tanaab'), 'tanaab');
    assert.equal(resolveSkillOrg('pirog'), 'pirog');
  });

  it('should reject malformed and unsupported explicit publisher', () => {
    for (const value of [null, false, 0, [], {}, '', 'PIROG', ' pirog ', 'piro', 'other-org']) {
      assert.throws(() => resolveSkillOrg(value), /Skill org must be one of: tanaab, pirog/);
    }
  });
});
