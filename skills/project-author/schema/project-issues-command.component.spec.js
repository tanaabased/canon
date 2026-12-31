import assert from 'node:assert/strict';
import { runProjectIssues } from './project-issues-command.js';
import { GitHubSchemaClient } from './github-schema-client.js';
import { organizationPayload, result } from '../test/fake-schema-github.js';
import {
  fakeFieldAdditionClient,
  fakeFieldColorClient,
  fakeFieldPinningClient,
  fakeFieldVisibilityClient,
  fakeLabelClient,
} from '../test/fake-issue-field-client.js';

describe('PROJECT AUTHOR issue commands', () => {
  it('should check the organization before a repository exists and reject another owner', () => {
    const { organization } = organizationPayload().data;
    organization.login = 'acme';
    const client = new GitHubSchemaClient({
      runner(args) {
        if (args[0] === '--version') return result();
        assert.ok(args.includes('ownerOnly=true'));
        assert.ok(args.includes('owner=acme'));
        assert.match(
          args[3],
          /repository\(owner: \$owner, name: \$repo\) @skip\(if: \$ownerOnly\)/,
        );
        return result({ stdout: JSON.stringify({ data: { organization } }) });
      },
    });
    const report = runProjectIssues(['inspect', 'acme'], { client });
    assert.equal(report.issueFields.status, 'missing');
    assert.equal(report.issueTypes.repository.status, 'not_applicable');
    assert.equal(report.labels.repository.status, 'not_applicable');
    assert.equal(report.status, 'missing');
    organization.login = 'another-org';
    assert.throws(
      () => runProjectIssues(['inspect', 'acme'], { client }),
      /verify the organization/,
    );
  });

  it('should reject writes on read-only commands and reject ambiguous targets', () => {
    for (const args of [
      ['inspect', 'acme/widgets', '--apply'],
      ['pins', 'acme', '--apply'],
      ['labels', 'acme', '--apply'],
      ['labels', 'acme', 'acme/widgets'],
      ['colors', 'acme/widgets'],
      ['personal', 'acme'],
      ['add-fields', 'acme', 'other'],
      ['labels', 'acme/..'],
      ['inspect'],
      ['unknown', 'acme'],
      ['labels', '--apply', 'acme/widgets'],
    ]) {
      assert.throws(
        () => runProjectIssues(args, { client: {} }),
        /read-only|List each|organization login|require|Specify|OWNER\/REPO|Unknown/,
      );
    }
  });

  it('should reject excluded owners before writing any part of a batch', () => {
    for (const args of [
      ['labels', 'tanaabased/widgets', 'Lando/widgets'],
      ['labels', 'https://github.com/other/widgets'],
      ['personal', 'other/widgets'],
      ['add-fields', 'lando'],
      ['visibility', 'other'],
      ['colors', 'lando'],
    ]) {
      assert.throws(() => runProjectIssues([...args, '--apply'], { client: {} }), /preview only/);
    }
  });

  for (const [command, target, makeClient] of [
    ['add-fields', 'tanaabased', fakeFieldAdditionClient],
    ['colors', 'tanaabased', fakeFieldColorClient],
    ['visibility', 'tanaabased', fakeFieldVisibilityClient],
    ['personal', 'pirog/widgets', () => fakeFieldAdditionClient({ ownerType: 'User' })],
    ['labels', 'tanaabased/widgets', fakeLabelClient],
  ]) {
    it('should preview, verify and converge for ' + command, () => {
      const client = makeClient();
      const args = [command, target];
      const preview = runProjectIssues(args, { client });
      assert.equal(preview.mutatesGitHub, false);
      assert.equal(preview.status, 'approval_required');
      const applied = runProjectIssues([...args, '--apply'], { client });
      assert.equal(applied.mutatesGitHub, true);
      assert.ok(['added', 'updated'].includes(applied.status));
      const again = runProjectIssues([...args, '--apply'], { client });
      assert.equal(again.status, 'aligned');
      assert.equal(again.mutatesGitHub, false);
    });
  }

  it('should leave pins for Settings and never treat organization fields as personal', () => {
    const report = runProjectIssues(['pins', 'tanaabased'], { client: fakeFieldPinningClient() });
    assert.equal(report.status, 'manual');
    assert.equal(report.mutatesGitHub, false);
    assert.throws(
      () =>
        runProjectIssues(['personal', 'pirog/widgets', '--apply'], {
          client: fakeFieldAdditionClient(),
        }),
      /personal repository/,
    );
  });

  it('should stop at a denial and let a later inspection identify remaining changes', () => {
    const client = fakeFieldAdditionClient({ failAt: 2 });
    const report = runProjectIssues(['add-fields', 'tanaabased', '--apply'], { client });
    assert.equal(report.status, 'partial');
    assert.equal(report.writes.length, 2);
    const remaining = runProjectIssues(['add-fields', 'tanaabased'], { client });
    assert.equal(remaining.plannedMutation.operations.length, 2);
  });

  it('should stop before a write if the live plan changes during preflight', () => {
    const client = fakeFieldAdditionClient();
    const read = client.inspect;
    let reads = 0;
    client.inspect = (target) => {
      if (++reads === 2) client.state.fields.push({ name: 'Work size', options: [] });
      return read(target);
    };
    const report = runProjectIssues(['add-fields', 'tanaabased', '--apply'], { client });
    assert.equal(report.authorization.approved, false);
    assert.deepEqual(report.writes, []);
  });
});
