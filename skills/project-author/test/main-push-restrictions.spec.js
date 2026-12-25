import assert from 'node:assert/strict';

import { RepositoryPolicyClient } from '../lib/repository-policy-client.js';
import {
  CREATION_PLAN,
  TARGET,
  canonicalRepository,
  createRemote,
  mutatingCommands,
} from './fake-github.js';

const ALLOWLIST = { apps: [], teams: [], users: ['pirog', 'tanaabot'] };
const PROTECTION_ENDPOINT = `/repos/${TARGET}/branches/main/protection`;

function clientFor(remote) {
  return new RepositoryPolicyClient({ runner: remote.runner, sleep: () => {} });
}

describe('project-author main push restrictions', () => {
  it('should apply and verify the allowlist during organization repository creation', () => {
    const remote = createRemote({ exists: false });
    const report = clientFor(remote).create(TARGET, CREATION_PLAN);
    assert.equal(report.status, 'aligned');
    assert.deepEqual(report.current.branches.main.protection.restrictions, ALLOWLIST);
  });

  it('should enforce admin protection and correct PR bypasses independently of push access', () => {
    const remote = createRemote();
    remote.protection.enforce_admins.enabled = false;
    remote.protection.required_pull_request_reviews.bypass_pull_request_allowances.users = [
      { login: 'emoriwan' },
    ];
    const client = clientFor(remote);
    const before = client.inspect(TARGET);
    assert.deepEqual(
      before.changes.map(({ path }) => path),
      [
        'branches.main.protection.enforce_admins',
        'branches.main.protection.required_pull_request_reviews.bypass_pull_request_allowances.users',
      ],
    );
    assert.deepEqual(mutatingCommands(remote), []);
    const { protection } = client.apply(TARGET).current.branches.main;
    assert.equal(protection.enforce_admins, true);
    assert.deepEqual(protection.restrictions, ALLOWLIST);
    assert.deepEqual(
      protection.required_pull_request_reviews.bypass_pull_request_allowances,
      ALLOWLIST,
    );
    assert.deepEqual(client.apply(TARGET).applied, []);
  });

  for (const restrictions of [
    null,
    {
      users: [{ login: 'pirog' }, { login: 'tanaabot' }, { login: 'smutlord' }],
      teams: [{ slug: 'agents' }],
      apps: [{ slug: 'merge-bot' }],
    },
  ]) {
    it('should report exact actor drift and normalize only the allowlist', () => {
      const remote = createRemote();
      const expectedProtection = structuredClone(remote.protection);
      remote.protection.restrictions = restrictions;
      const client = clientFor(remote);
      const before = client.inspect(TARGET);
      assert.deepEqual(
        before.changes.map(({ path, desired }) => ({ path, desired })),
        [
          { path: 'branches.main.protection.restrictions.apps', desired: [] },
          { path: 'branches.main.protection.restrictions.teams', desired: [] },
          { path: 'branches.main.protection.restrictions.users', desired: ['pirog', 'tanaabot'] },
        ],
      );
      assert.deepEqual(mutatingCommands(remote), []);
      assert.equal(client.apply(TARGET).status, 'aligned');
      assert.deepEqual(remote.protection, expectedProtection);
      assert.deepEqual(
        mutatingCommands(remote).map(({ args }) => args[1]),
        [PROTECTION_ENDPOINT],
      );
      assert.deepEqual(client.apply(TARGET).applied, []);
    });
  }

  it('should reject readback that still allows extra actors after a successful write', () => {
    const remote = createRemote();
    remote.protection.restrictions.users.push({ login: 'emoriwan' });
    const retained = structuredClone(remote.protection.restrictions);
    const client = new RepositoryPolicyClient({
      runner: (args, options) => {
        const result = remote.runner(args, options);
        if (args[1] === PROTECTION_ENDPOINT && args.includes('PUT'))
          remote.protection.restrictions = retained;
        return result;
      },
    });
    assert.throws(
      () => client.apply(TARGET),
      (error) => error.step === 'verify-policy' && error.report.status === 'drifted',
    );
  });

  for (const ownerType of ['User', undefined]) {
    for (const exists of [true, false]) {
      it(`should block ${exists ? 'apply' : 'creation'} for owner type ${ownerType} before writes`, () => {
        const remote = createRemote({
          exists,
          ownerType,
          branches: [],
          protection: null,
          repository: canonicalRepository({ owner: { type: ownerType }, has_wiki: true }),
        });
        const client = clientFor(remote);
        const report = client.inspect(TARGET);
        assert.equal(report.status, exists ? 'drifted' : 'missing');
        assert.equal(report.owner_type, ownerType ?? null);
        assert.ok(report.changes.length > 0);
        assert.match(report.warnings[0], /organization owner/);
        assert.throws(
          () =>
            exists
              ? client.apply(TARGET, { initialize: true })
              : client.create(TARGET, CREATION_PLAN),
          (error) => error.step === 'check-owner-support',
        );
        assert.deepEqual(mutatingCommands(remote), []);
      });
    }
  }
});
