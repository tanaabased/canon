import assert from 'node:assert/strict';
import { describe, it } from 'mocha';
import policy from '../../../references/work-task-management-schema.json' with { type: 'json' };
import { compareIssueTypes } from './compare-issue-types.js';

describe('skills/project-author/schema/compare-issue-types', () => {
  it('should compare organization and repository-effective issue types separately', () => {
    const organization = {
      status: 'ok',
      values: [
        { id: 'task', name: 'Task', enabled: true },
        { id: 'bug', name: 'Bug', enabled: true },
        { id: 'feature', name: 'Feature', enabled: false },
      ],
    };
    const repository = {
      status: 'ok',
      values: [
        { id: 'task', name: 'Task', enabled: true },
        { id: 'bug', name: 'Bug', enabled: true },
      ],
    };

    const comparison = compareIssueTypes(policy.issueTypes, organization, repository);

    assert.equal(comparison.organization.status, 'drifted');
    assert.equal(comparison.repository.status, 'missing');
    assert.equal(comparison.organization.drifted[0].path, 'issueTypes.Feature.enabled');
    assert.equal(comparison.repository.missing[0].path, 'issueTypes.Feature');
  });
});
