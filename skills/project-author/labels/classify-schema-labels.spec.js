import assert from 'node:assert/strict';
import { describe, it } from 'mocha';
import policy from '../../../references/work-task-management-schema.json' with { type: 'json' };
import { classifySchemaLabels } from './classify-schema-labels.js';

describe('skills/project-author/labels/classify-schema-labels', () => {
  it('should classify canonical, automation, legacy, and project-specific labels without deletion', () => {
    const labels = {
      status: 'ok',
      values: [
        {
          name: 'documentation',
          color: '0075ca',
          description: 'Improvements or additions to documentation',
          issueCount: 2,
          pullRequestCount: 1,
        },
        { name: 'dependencies', color: '0366d6', description: '', issueCount: 0 },
        { name: 'enhancement', color: 'a2eeef', description: '', issueCount: 4 },
        { name: 'release', color: 'ffffff', description: '', issueCount: 3 },
      ],
    };

    const comparison = classifySchemaLabels(policy, labels);

    assert.equal(comparison.status, 'drifted');
    assert.equal(comparison.drifted[0].path, 'labels.documentation');
    assert.equal(comparison.drifted[0].current.associationCount, 3);
    assert.equal(comparison.automationOwned[0].name, 'dependencies');
    assert.equal(comparison.legacyUnmanaged[0].name, 'enhancement');
    assert.equal(comparison.projectSpecificCandidates[0].name, 'release');
    assert.deepEqual(comparison.deletionPlan, []);
  });
});
