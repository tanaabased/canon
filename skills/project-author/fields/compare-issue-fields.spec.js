import assert from 'node:assert/strict';
import { describe, it } from 'mocha';
import policy from '../../../references/work-task-management-schema.json' with { type: 'json' };
import { compareIssueFields } from './compare-issue-fields.js';

function observedField(name, options = [], dataType = 'single_select') {
  return {
    id: `field-${name}`,
    name,
    dataType,
    options: options.map((option) => (typeof option === 'string' ? { name: option } : option)),
    visibility: 'organization_members_only',
  };
}

describe('skills/project-author/fields/compare-issue-fields', () => {
  it('should preserve Effort and leave unrelated fields unmanaged', () => {
    const types = {
      status: 'ok',
      values: ['Task', 'Bug', 'Feature'].map((name) => ({
        id: `type-${name}`,
        name,
        enabled: true,
        pinnedFields: [{ name: 'Priority' }, { name: 'Effort' }],
      })),
    };
    const fields = {
      status: 'ok',
      values: [
        observedField('Priority', ['Urgent', 'High', 'Medium', 'Low']),
        observedField('Effort', ['High', 'Medium', 'Low']),
        observedField('External metric', [], 'number'),
        observedField('Start date', [], 'date'),
        observedField('Target date', [], 'date'),
      ],
    };

    const comparison = compareIssueFields(
      policy.issueFields,
      fields,
      types,
      policy.preservedUnmanagedFields,
    );

    assert.equal(comparison.status, 'drifted');
    assert.ok(comparison.missing.some(({ desired }) => desired.name === 'Work size'));
    assert.equal(comparison.migrationRequired.length, 0);
    assert.equal(
      comparison.unmanaged.find(({ name }) => name === 'Effort').classification,
      'preserved_unmanaged',
    );
    assert.equal(
      comparison.unmanaged.find(({ name }) => name === 'External metric').classification,
      'unmanaged',
    );
  });

  it('should report canonical option-color drift without requiring option migration', () => {
    const desired = policy.issueFields.find(({ name }) => name === 'Work size');
    const types = {
      status: 'ok',
      values: ['Task', 'Bug', 'Feature'].map((name) => ({
        id: `type-${name}`,
        name,
        enabled: true,
        pinnedFields: [{ name: 'Work size' }],
      })),
    };
    const workSize = observedField(
      'Work size',
      desired.options.map((name) => ({ name, color: 'gray' })),
    );
    workSize.visibility = 'all';

    const comparison = compareIssueFields(
      policy.issueFields,
      { status: 'ok', values: [workSize] },
      types,
      policy.preservedUnmanagedFields,
    );

    const drift = comparison.drifted.find(({ current }) => current.name === 'Work size');
    assert.ok(drift.differences.some(({ property }) => property === 'optionColors'));
    assert.equal(
      comparison.migrationRequired.some(({ current }) => current.name === 'Work size'),
      false,
    );
  });
});
