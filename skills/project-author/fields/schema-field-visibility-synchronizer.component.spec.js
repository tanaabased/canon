import assert from 'node:assert/strict';

import { synchronizeGitHubIssueFieldVisibility } from './schema-field-visibility-synchronizer.js';
import { fakeFieldVisibilityClient } from '../test/fake-issue-field-client.js';

function approve(preview) {
  return {
    approvedOrganization: preview.authorization.organization,
    expected: preview.plannedMutation,
  };
}

describe('PROJECT AUTHOR visibility synchronization', () => {
  for (const conflict of [{ dataType: 'text', options: [] }, { options: [{ name: 'Private' }] }]) {
    it(`should keep a conflicting Work size ${conflict.dataType ?? 'option list'} restricted`, () => {
      const client = fakeFieldVisibilityClient();
      const size = client.state.fields.find(({ name }) => name === 'Work size');
      Object.assign(size, conflict);
      const preview = synchronizeGitHubIssueFieldVisibility('tanaabased', { client });
      const report = synchronizeGitHubIssueFieldVisibility('tanaabased', {
        client,
        authorization: approve(preview),
      });
      assert.equal(report.status, 'blocked');
      assert.match(report.blockers.join(' '), /Work size/);
      assert.deepEqual(report.writes, []);
      assert.equal(size.visibility, 'restricted');
    });
  }

  it('should separately authorize and verify visibility-only changes', () => {
    const preview = synchronizeGitHubIssueFieldVisibility('tanaabased/canon', {
      client: fakeFieldVisibilityClient(),
    });
    assert.equal(preview.status, 'approval_required');
    assert.deepEqual(
      preview.plannedMutation.operations.map(({ field, body }) => [field.name, body]),
      [
        ['Work size', { visibility: 'all' }],
        ['Complexity', { visibility: 'all' }],
        ['Impact', { visibility: 'restricted' }],
      ],
    );

    const client = fakeFieldVisibilityClient();
    const report = synchronizeGitHubIssueFieldVisibility('tanaabased/canon', {
      client,
      authorization: approve(preview),
    });
    assert.equal(report.status, 'updated');
    assert.equal(report.verification.status, 'verified');
    assert.ok(
      report.verification.checks.some(
        ({ key, status }) => key === 'preserved-field:Effort' && status === 'verified',
      ),
    );
    assert.deepEqual(
      client.state.fields.filter(({ visibility }) => visibility === 'all').map(({ name }) => name),
      ['Work size', 'Complexity'],
    );

    const aligned = synchronizeGitHubIssueFieldVisibility('tanaabased/canon', { client });
    assert.equal(aligned.status, 'aligned');
  });

  it('should stop after the first failed visibility write', () => {
    const preview = synchronizeGitHubIssueFieldVisibility('tanaabased/canon', {
      client: fakeFieldVisibilityClient(),
    });
    const report = synchronizeGitHubIssueFieldVisibility('tanaabased/canon', {
      client: fakeFieldVisibilityClient({ failAt: 2 }),
      authorization: approve(preview),
    });
    assert.equal(report.status, 'partial');
    assert.equal(report.writes.length, 2);
  });
});
