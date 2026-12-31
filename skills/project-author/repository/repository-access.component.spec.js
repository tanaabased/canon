import assert from 'node:assert/strict';

import { withOwnerSupport, requireSupportedOwner } from './repository-access.js';
import { RepositoryPolicyClient } from './repository-policy-client.js';
import {
  CREATION_PLAN,
  TARGET,
  canonicalRepository,
  createRemote,
  mutatingCommands,
} from '../test/fake-github.js';

const ALLOWLIST = { apps: [], teams: [], users: ['pirog', 'tanaabot'] };
const PROTECTION_ENDPOINT = `/repos/${TARGET}/branches/main/protection`;

function clientFor(remote) {
  return new RepositoryPolicyClient({ runner: remote.runner, sleep: () => {} });
}

describe('skills/project-author/repository/repository-access', () => {
  it('should keep an existing warning intact when checking the same preview twice', () => {
    const report = { target: 'lando/widget', warnings: ['existing warning'] };
    const first = withOwnerSupport(report, 'Organization');
    const second = withOwnerSupport(report, 'Organization');

    assert.deepEqual(report.warnings, ['existing warning']);
    assert.deepEqual(first, second);
    assert.equal(first.warnings.length, 2);
    assert.throws(() => requireSupportedOwner(first), /Preview only/);
  });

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
    const drift = restrictions ? 'extra actors' : 'missing restrictions';
    it(`should report ${drift} and normalize only the allowlist`, () => {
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

  it('should preview LANDO access without importing TANAAB accounts or changing exceptions', () => {
    const target = 'Lando/widget';
    const remote = createRemote({ target, protection: null, directCollaborators: [] });
    const client = clientFor(remote);
    const report = client.inspect(target);
    assert.equal(report.policy_mode, 'preview');
    assert.deepEqual(Object.keys(report.desired.collaborators), ['rtfm-47']);
    const { protection } = report.desired.branches.main;
    assert.equal(protection.enforce_admins, false);
    assert.equal(protection.restrictions, null);
    const reviews = protection.required_pull_request_reviews;
    assert.equal(reviews.required_approving_review_count, 2);
    assert.deepEqual(reviews.bypass_pull_request_allowances.users, ['rtfm-47']);
    assert.equal(protection.required_linear_history, true);
    assert.throws(() => client.apply(target), /Preview only/);
    assert.deepEqual(mutatingCommands(remote), []);
  });

  for (const target of ['lando/widget', 'other/widget']) {
    it(`should keep ${target} read-only for settings, metadata and creation`, () => {
      const remote = createRemote({ target });
      const client = clientFor(remote);
      const report = client.inspect(target);
      if (target.startsWith('other/')) {
        assert.deepEqual(report.desired.collaborators, {});
        assert.deepEqual(report.desired.branches.main, { exists: true });
      }
      const { current } = client.inspectMetadata(target);
      const desired = { description: 'Widget tooling', topics: [] };
      assert.throws(
        () => client.applyMetadata(target, { target, current, desired }),
        /Preview only/,
      );
      assert.throws(() => client.apply(target), /Preview only/);
      remote.exists = false;
      assert.throws(
        () => client.create(target, { target, current: null, desired }),
        /Preview only/,
      );
      assert.deepEqual(mutatingCommands(remote), []);
    });
  }

  it('should stop before writes when the live owner differs from the selected policy', () => {
    for (const owner of [
      { login: 'lando', type: 'Organization' },
      { login: 'tanaabased', type: 'User' },
    ]) {
      const remote = createRemote({ repository: canonicalRepository({ owner, has_wiki: true }) });
      assert.throws(() => clientFor(remote).apply(TARGET), /owner/);
      assert.deepEqual(mutatingCommands(remote), []);
    }
  });

  for (const exists of [true, false]) {
    it(`should ${exists ? 'normalize' : 'create'} a personal repository without changing access`, () => {
      const target = 'pirog/widget';
      const remote = createRemote({
        target,
        exists,
        ownerType: 'User',
        repository: canonicalRepository({
          owner: { login: 'pirog', type: 'User' },
          has_wiki: true,
        }),
      });
      const client = clientFor(remote);
      const preview = client.inspect(target);
      assert.match(preview.warnings[0], /skipping collaborator grants and branch protection/);
      assert.ok(
        preview.changes.every(({ path }) => !/collaborators|protection|signatures/.test(path)),
      );
      assert.deepEqual(mutatingCommands(remote), []);
      const result = exists
        ? client.apply(target)
        : client.create(target, {
            ...CREATION_PLAN,
            target,
            desired: { description: 'Widget tooling', topics: [] },
          });
      assert.equal(result.status, 'aligned');
      assert.equal(remote.repository.has_wiki, false);
      assert.deepEqual(result.warnings, preview.warnings);
      assert.deepEqual(client.apply(target).applied, []);
      assert.ok(
        !remote.commands.some(({ args }) => /collaborators|invitations|protection/.test(args[1])),
      );
    });
  }

  for (const ownerType of ['Bot', undefined]) {
    for (const exists of [true, false]) {
      it(`should block ${exists ? 'apply' : 'creation'} for owner type ${ownerType} before writes`, () => {
        const remote = createRemote({
          exists,
          ownerType,
          branches: [],
          protection: null,
          repository: canonicalRepository({
            owner: { login: 'tanaabased', type: ownerType },
            has_wiki: true,
          }),
        });
        const client = clientFor(remote);
        const report = client.inspect(TARGET);
        assert.equal(report.status, exists ? 'drifted' : 'missing');
        assert.equal(report.owner_type, ownerType ?? null);
        assert.ok(report.changes.length > 0);
        assert.match(report.warnings[0], /Unknown owner type/);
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
