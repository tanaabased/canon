import assert from 'node:assert/strict';

import isKebabCaseId from './is-kebab-case-id.js';

describe('skills/skill-advisor/validation/is-kebab-case-id', () => {
  it('should accept canonical ids and reject malformed ids', () => {
    assert.equal(isKebabCaseId('github-checks'), true);
    assert.equal(isKebabCaseId('GitHub--checks'), false);
  });
});
