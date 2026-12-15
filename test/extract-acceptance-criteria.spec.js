import assert from 'node:assert/strict';

import extractAcceptanceCriteria from '../utils/extract-acceptance-criteria.js';
import { renderTaskBody } from '../utils/render-task-body.js';
import fixtures from './task-management-fixtures.js';

describe('utils/extract-acceptance-criteria', () => {
  it('should extract the original criteria from a compact feature', () => {
    const fixture = fixtures.find(({ id }) => id === 'T06');
    const { body } = renderTaskBody('feature', fixture.input.sections);
    const criteria = extractAcceptanceCriteria(body);
    assert.deepEqual(
      criteria.map(({ text }) => text),
      fixture.input.sections.acceptanceCriteria,
    );
    assert.doesNotMatch(body, /## Scope|## Delivery and verification/);
  });

  it('should extract ordered Markdown task-list criteria', () => {
    const body = [
      '## Acceptance',
      '- [x] tests pass',
      '  - [ ] docs match behavior',
      '1. [X] release is drafted',
      '[ ] not a list item',
    ].join('\n');

    assert.deepEqual(extractAcceptanceCriteria(body), [
      { complete: true, text: 'tests pass' },
      { complete: false, text: 'docs match behavior' },
      { complete: true, text: 'release is drafted' },
    ]);
  });

  it('should return an empty list when no structured criteria exist', () => {
    assert.deepEqual(extractAcceptanceCriteria('Ship when it looks good.'), []);
  });
});
