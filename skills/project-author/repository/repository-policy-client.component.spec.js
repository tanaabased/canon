import assert from 'node:assert/strict';

import { RepositoryPolicyClient, RepositoryPolicyError } from './repository-policy-client.js';
import {
  CREATION_PLAN,
  TARGET,
  canonicalPolicy,
  canonicalRepository,
  createRemote,
  mutatingCommands,
  protectionResponse,
} from '../test/fake-github.js';

function clientFor(remote) {
  return new RepositoryPolicyClient({
    runner: remote.runner,
    sleep: () => {},
    waitAttempts: 2,
  });
}

describe('skills/project-author/repository/repository-policy-client', () => {
  it('should reject a different repository under the same owner for settings and About', () => {
    const remote = createRemote();
    const client = clientFor(remote);
    const { current } = client.inspectMetadata(TARGET);
    remote.repository.full_name = 'tanaabased/other';
    remote.repository.has_wiki = true;
    assert.throws(() => client.apply(TARGET), /repository name/);
    assert.throws(
      () => client.applyMetadata(TARGET, { ...CREATION_PLAN, current }),
      /repository name/,
    );
    assert.deepEqual(mutatingCommands(remote), []);
  });

  it('should stop before protection changes if a collaborator recheck loses a required check', () => {
    const remote = createRemote({ permission: null });
    remote.protection.required_status_checks.checks = [{ context: 'unit', app_id: 23 }];
    remote.protection.required_linear_history.enabled = false;
    const client = new RepositoryPolicyClient({
      runner(args, options) {
        const result = remote.runner(args, options);
        if (args[1]?.endsWith('/collaborators/tanaabot')) {
          remote.protection.required_status_checks.checks = [];
        }
        return result;
      },
    });
    assert.throws(() => client.apply(TARGET), /Required checks changed/);
    assert.deepEqual(
      mutatingCommands(remote).map(({ args }) => args[1]),
      [`/repos/${TARGET}/collaborators/tanaabot`],
    );
  });

  it('should leave an aligned collaborator on a later page unchanged', () => {
    const remote = createRemote({
      directCollaborators: [
        ...Array.from({ length: 100 }, (_, index) => ({
          login: `person-${index}`,
          role_name: 'read',
        })),
        { login: 'tanaabot', role_name: 'write' },
      ],
    });
    const report = clientFor(remote).apply(TARGET);
    assert.equal(report.status, 'aligned');
    assert.deepEqual(report.changes, []);
    assert.deepEqual(mutatingCommands(remote), []);
  });

  it('should retain a pending invitation found on a later page', () => {
    const remote = createRemote({
      invitations: [
        ...Array.from({ length: 100 }, (_, index) => ({ invitee: { login: `person-${index}` } })),
        { invitee: { login: 'tanaabot' } },
      ],
    });
    const report = clientFor(remote).inspect(TARGET);
    assert.equal(report.current.collaborators.tanaabot.pending_invitation, true);
    assert.deepEqual(mutatingCommands(remote), []);
  });

  for (const endpoint of [
    'invitations?per_page=100',
    'collaborators?affiliation=direct&per_page=100',
  ]) {
    for (const [name, result] of [
      ['failed pagination', { status: 1, stdout: '[[]]', stderr: 'later page unavailable' }],
      ['malformed pages', { status: 0, stdout: '[[],{}]', stderr: '' }],
      ['missing collection', { status: 0, stdout: 'null', stderr: '' }],
    ]) {
      it(`should stop policy writes on ${name} for ${endpoint}`, () => {
        const remote = createRemote();
        const runner = (args, options) =>
          args[1] === `/repos/${TARGET}/${endpoint}` ? result : remote.runner(args, options);
        const client = new RepositoryPolicyClient({ runner, sleep: () => {} });
        assert.throws(() => client.apply(TARGET), RepositoryPolicyError);
        assert.deepEqual(mutatingCommands(remote), []);
      });
    }
  }

  it('should report CANON-aligned managed state while preserving unmanaged settings', () => {
    const remote = createRemote();
    const report = clientFor(remote).inspect(TARGET);

    assert.equal(report.status, 'aligned');
    assert.deepEqual(report.changes, []);
    assert.equal(remote.repository.visibility, 'private');
    assert.equal(remote.repository.description, 'Unmanaged description');
    assert.deepEqual(mutatingCommands(remote), []);
  });

  it('should classify a missing repository without mutating GITHUB', () => {
    const remote = createRemote({ exists: false });
    const report = clientFor(remote).inspect(TARGET);

    assert.equal(report.status, 'missing');
    assert.equal(report.desired.creation.visibility, 'public');
    assert.equal(report.desired.creation.initialize_with_readme, true);
    assert.ok(
      report.changes.some((change) => change.path === 'collaborators.tanaabot.effective_role'),
    );
    assert.deepEqual(mutatingCommands(remote), []);
  });

  it('should leave project-selected checks alone when protection is aligned', () => {
    const remote = createRemote();
    remote.protection.required_status_checks.checks = [{ app_id: 123, context: 'ci' }];
    assert.equal(clientFor(remote).apply(TARGET).status, 'aligned');
    assert.deepEqual(mutatingCommands(remote), []);
  });

  it('should preserve required checks and their providers when updating protection', () => {
    const remote = createRemote();
    const release = { app_id: 123, context: 'release rehearsal' };
    remote.protection.required_status_checks = {
      checks: [release, { app_id: null, context: 'ci' }],
      contexts: ['ci', 'release rehearsal'],
      strict: false,
    };
    const client = clientFor(remote);
    const report = client.apply(TARGET);

    assert.deepEqual(mutatingCommands(remote)[0].body.required_status_checks, {
      checks: [{ app_id: -1, context: 'ci' }, release],
      strict: true,
    });
    assert.deepEqual(report.current.branches.main.protection.required_status_checks.checks, [
      { app_id: null, context: 'ci' },
      release,
    ]);
    assert.deepEqual(client.apply(TARGET).applied, []);
    assert.deepEqual(canonicalPolicy.branches.main.protection.required_status_checks.checks, []);
  });

  it('should retain legacy contexts without binding them to a provider', () => {
    const remote = createRemote();
    remote.protection.required_status_checks = { contexts: ['ci'], strict: false };
    clientFor(remote).apply(TARGET);
    assert.deepEqual(mutatingCommands(remote)[0].body.required_status_checks.checks, [
      { app_id: -1, context: 'ci' },
    ]);
  });

  it('should reject a successful protection write that lost a required check', () => {
    const remote = createRemote();
    remote.protection.required_status_checks = { contexts: ['ci'], strict: false };
    const client = new RepositoryPolicyClient({
      runner: (args, options) => {
        const result = remote.runner(args, options);
        if (args.includes('PUT')) remote.protection.required_status_checks.checks = [];
        return result;
      },
    });
    assert.throws(
      () => client.apply(TARGET),
      (error) =>
        error.step === 'verify-policy' &&
        error.report.changes[0].path === 'branches.main.protection.required_status_checks.checks',
    );
  });

  it('should report missing review and status-check requirements as drift', () => {
    const protection = protectionResponse();
    protection.required_pull_request_reviews = null;
    protection.required_status_checks = null;
    const report = clientFor(createRemote({ protection })).inspect(TARGET);

    assert.equal(report.status, 'drifted');
    assert.ok(
      report.changes.some(
        (change) =>
          change.path ===
          'branches.main.protection.required_pull_request_reviews.required_approving_review_count',
      ),
    );
    assert.ok(
      report.changes.some(
        (change) => change.path === 'branches.main.protection.required_status_checks.checks',
      ),
    );
  });

  it('should create with public README initialization and converge through apply', () => {
    const remote = createRemote({ exists: false });
    const report = clientFor(remote).create(TARGET, CREATION_PLAN);
    const createCommand = remote.commands.find(({ args }) => args[0] === 'repo');

    assert.deepEqual(createCommand.args, [
      'repo',
      'create',
      TARGET,
      '--public',
      '--description',
      CREATION_PLAN.desired.description,
    ]);
    const seeds = remote.commands.filter(
      ({ args }) => args[1] === `/repos/${TARGET}/contents/README.md`,
    );
    assert.equal(seeds.length, 1);
    assert.equal(seeds[0].body.message, 'initial payload delivery');
    assert.equal(Buffer.from(seeds[0].body.content, 'base64').toString(), '# widget\n');
    assert.deepEqual(report.metadata.current, CREATION_PLAN.desired);
    assert.equal(report.status, 'aligned');
    assert.deepEqual(remote.protection.required_status_checks.checks, []);
    assert.ok(report.applied.includes('create-repository'));
    assert.ok(report.applied.includes('update-repository-settings'));
    assert.ok(report.applied.includes('grant-tanaabot-write'));
    assert.ok(report.applied.includes('update-main-protection'));
  });

  it('should accept inherited write and admin access without adding direct grants', () => {
    const remote = createRemote({
      directCollaborators: [{ login: 'emoriwan', role_name: 'write' }],
    });
    const report = clientFor(remote).apply(TARGET);
    assert.equal(report.status, 'aligned');
    assert.equal(report.current.collaborators.tanaabot.direct_role, 'none');
    assert.equal(report.current.collaborators.pirog.effective_role, 'admin');
    assert.deepEqual(mutatingCommands(remote), []);
  });

  it('should leave stronger roles and custom roles with write access alone', () => {
    const remote = createRemote({
      permission: { permission: 'write', role_name: 'release-manager' },
      ownerPermission: { permission: 'maintain', role_name: 'maintain' },
    });
    assert.equal(clientFor(remote).apply(TARGET).status, 'aligned');
    assert.deepEqual(mutatingCommands(remote), []);
  });

  it('should grant missing write access only to the approved accounts', () => {
    const remote = createRemote({
      directCollaborators: [{ login: 'emoriwan', role_name: 'write' }],
      permission: null,
      ownerPermission: { permission: 'read', role_name: 'read' },
    });
    const client = clientFor(remote);
    const before = client.inspect(TARGET);
    assert.deepEqual(
      before.changes.map(({ path }) => path),
      ['collaborators.pirog.effective_role', 'collaborators.tanaabot.effective_role'],
    );
    assert.deepEqual(mutatingCommands(remote), []);
    assert.deepEqual(client.apply(TARGET).applied, ['grant-pirog-write', 'grant-tanaabot-write']);
    assert.equal(remote.directCollaborators[0].login, 'emoriwan');
    assert.deepEqual(client.apply(TARGET).applied, []);
    assert.equal(mutatingCommands(remote).length, 2);
  });

  it('should stop before changing access when the permission response is incomplete', () => {
    for (const permission of [{}, { role_name: 'unknown' }]) {
      const remote = createRemote({ permission });
      assert.throws(() => clientFor(remote).apply(TARGET), /Cannot verify collaborator access/);
      assert.deepEqual(mutatingCommands(remote), []);
    }
  });

  it('should establish main when the repository owner defaults new repositories to master', () => {
    const remote = createRemote({ creationDefaultBranch: 'master', exists: false });
    const report = clientFor(remote).create(TARGET, CREATION_PLAN);
    const renameCommand = remote.commands.find(
      ({ args }) => args[1] === `/repos/${TARGET}/branches/master/rename`,
    );

    assert.equal(report.status, 'aligned');
    assert.deepEqual(renameCommand.body, { new_name: 'main' });
    assert.ok(report.applied.includes('rename-default:master->main'));
  });

  it('should require and honor initialization approval for an existing empty repository', () => {
    const remote = createRemote({
      branches: [],
      protection: null,
    });
    const client = clientFor(remote);

    assert.throws(() => client.apply(TARGET), /--initialize/);

    const report = client.apply(TARGET, { initialize: true });
    const initializeCommand = remote.commands.find(
      ({ args }) => args[1] === `/repos/${TARGET}/contents/README.md`,
    );

    assert.equal(report.status, 'aligned');
    assert.equal(initializeCommand.body.message, 'initial payload delivery');
  });

  it('should preserve the existing default when initializing an empty repository', () => {
    const remote = createRemote({
      branches: [],
      repository: canonicalRepository({ default_branch: 'master' }),
      protection: null,
    });
    const report = clientFor(remote).apply(TARGET, { initialize: true });
    assert.equal(report.status, 'aligned');
    assert.equal(remote.repository.default_branch, 'master');
    assert.ok(report.applied.includes('update-master-protection'));
  });

  it('should leave an aligned alternative default alone unless a rename is requested', () => {
    const remote = createRemote({
      branches: [{ name: 'master' }],
      repository: canonicalRepository({ default_branch: 'master' }),
    });
    const client = clientFor(remote);
    assert.equal(client.apply(TARGET).status, 'aligned');
    assert.deepEqual(mutatingCommands(remote), []);

    const report = client.apply(TARGET, { renameDefault: true });
    assert.equal(report.status, 'aligned');
    assert.equal(report.current.repository.default_branch, 'main');
    assert.deepEqual(report.applied, ['rename-default:master->main']);
  });

  it('should protect the actual default even when main exists and other settings drift', () => {
    const remote = createRemote({
      branches: [{ name: 'main' }, { name: 'stable/v1.0' }],
      repository: canonicalRepository({ default_branch: 'stable/v1.0', has_wiki: true }),
      protection: protectionResponse(canonicalPolicy.branches.main.protection, true),
    });
    remote.protection.required_pull_request_reviews = null;
    const client = clientFor(remote);
    const plan = client.inspect(TARGET);
    assert.equal(plan.branch_action, null);
    assert.equal(plan.desired.repository.default_branch, 'stable/v1.0');
    assert.deepEqual(Object.keys(plan.desired.branches), ['stable/v1.0']);
    assert.equal(client.apply(TARGET).status, 'aligned');
    const writes = mutatingCommands(remote);
    assert.deepEqual(
      writes.map(({ args }) => args[1]),
      [
        `/repos/${TARGET}`,
        `/repos/${TARGET}/branches/stable%2Fv1.0/protection`,
        `/repos/${TARGET}/branches/stable%2Fv1.0/protection/required_signatures`,
      ],
    );
    assert.ok(!Object.hasOwn(writes[0].body, 'default_branch'));
    assert.equal(remote.repository.default_branch, 'stable/v1.0');
  });

  it('should refuse a rename when main already exists without switching branches', () => {
    const remote = createRemote({
      branches: [{ name: 'main' }, { name: 'stable' }],
      repository: canonicalRepository({ default_branch: 'stable' }),
    });
    assert.throws(
      () => clientFor(remote).apply(TARGET, { renameDefault: true }),
      /main already exists/,
    );
    assert.deepEqual(mutatingCommands(remote), []);
  });

  it('should stop if the reported default is missing from a populated repository', () => {
    const remote = createRemote({
      repository: canonicalRepository({ default_branch: 'gone', has_wiki: true }),
    });
    assert.throws(() => clientFor(remote).apply(TARGET), /default branch/);
    assert.deepEqual(mutatingCommands(remote), []);
  });

  it('should stop before protection when the bot invitation remains pending', () => {
    const remote = createRemote({
      acceptInvitations: false,
      directCollaborators: [],
      invitations: [{ invitee: { login: 'tanaabot' } }],
      permission: null,
      protection: null,
    });

    assert.throws(
      () => clientFor(remote).apply(TARGET),
      (error) => error instanceof RepositoryPolicyError && /pending invitation/.test(error.message),
    );
    assert.deepEqual(mutatingCommands(remote), []);
  });

  it('should stop policy writes on denied reads and surface partial protection failures', () => {
    const deniedRemote = createRemote();
    const client = new RepositoryPolicyClient({
      runner: (args, options) =>
        args[0] === 'api' && args[1] === `/repos/${TARGET}`
          ? { status: 1, stderr: 'denied by host policy' }
          : deniedRemote.runner(args, options),
    });
    assert.throws(() => client.apply(TARGET), /denied by host policy/);
    assert.deepEqual(mutatingCommands(deniedRemote), []);

    const protection = protectionResponse();
    protection.required_linear_history = { enabled: false };
    const partialRemote = createRemote({ failProtection: true, protection });
    assert.throws(
      () => clientFor(partialRemote).apply(TARGET),
      (error) => error instanceof RepositoryPolicyError && error.step === 'update-main-protection',
    );
  });

  it('should leave an aligned apply idempotent', () => {
    const remote = createRemote();
    const report = clientFor(remote).apply(TARGET);

    assert.equal(report.status, 'aligned');
    assert.deepEqual(report.applied, []);
    assert.deepEqual(mutatingCommands(remote), []);
  });
});
