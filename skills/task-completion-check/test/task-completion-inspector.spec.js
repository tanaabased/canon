import assert from 'node:assert/strict';

import { inspectTaskCompletion } from '../lib/task-completion-inspector.js';

function createClient(overrides = {}) {
  return {
    ensureAvailable: () => ({ ok: true }),
    fetchCheckLog: () => ({ error: '', status: 'ok', text: 'setup\nError: broken\ntail' }),
    fetchChecks: () => [],
    fetchDefaultBranch: () => 'main',
    fetchLinkedPullRequests: () => [],
    fetchPullRequest: (target) => ({
      baseRefName: 'main',
      isDraft: false,
      mergeable: 'MERGEABLE',
      mergeStateStatus: 'CLEAN',
      number: target.number,
      reviewDecision: 'APPROVED',
      state: 'MERGED',
      title: 'Implement Task',
      url: target.url,
    }),
    fetchRunMetadata: () => ({ conclusion: 'failure', workflowName: 'CI' }),
    fetchTask: () => ({
      body: '- [x] acceptance met',
      comments: [],
      state: 'OPEN',
      title: 'Task',
    }),
    ...overrides,
  };
}

const options = {
  context: 1,
  maxLines: 20,
  prs: [],
  task: 'tanaabased/canon#7',
};

describe('skills/task-completion-check/lib/task-completion-inspector', () => {
  const closedTask = (stateReason) => ({ state: 'CLOSED', stateReason, body: '' });

  it('should accept direct completion only after checking for linked delivery', () => {
    const client = createClient({ fetchTask: () => closedTask('COMPLETED') });
    assert.equal(inspectTaskCompletion(options, client).status, 'complete');
    client.fetchLinkedPullRequests = () => {
      throw new Error('links unavailable');
    };
    assert.equal(inspectTaskCompletion(options, client).status, 'uncertain');
  });

  it('should distinguish completion from other or unknown closure reasons', () => {
    for (const [reason, status] of [
      ['NOT_PLANNED', 'not_completed'],
      ['DUPLICATE', 'not_completed'],
      [null, 'uncertain'],
    ]) {
      const client = createClient({ fetchTask: () => closedTask(reason) });
      assert.equal(inspectTaskCompletion(options, client).status, status);
    }
  });

  it('should verify linked delivery into the default branch without reassessing closed work', () => {
    const client = createClient({
      fetchTask: () => closedTask('COMPLETED'),
      fetchChecks: () => {
        throw new Error('irrelevant after closure');
      },
    });
    const withPR = { ...options, prs: ['8'] };
    assert.equal(inspectTaskCompletion(withPR, client).status, 'complete');
    client.fetchDefaultBranch = () => 'trunk';
    assert.equal(inspectTaskCompletion(withPR, client).status, 'uncertain');
    client.fetchPullRequest = () => ({ state: 'OPEN', baseRefName: 'trunk' });
    assert.equal(inspectTaskCompletion(withPR, client).status, 'uncertain');
  });

  it('should keep an open task pending when there is no linked delivery', () => {
    const report = inspectTaskCompletion(options, createClient());

    assert.equal(report.status, 'pending');
    assert.equal(report.pullRequests.length, 0);
  });

  it('should classify absent and incomplete acceptance criteria conservatively', () => {
    const missing = createClient({
      fetchTask: () => ({ body: 'Do the work.', comments: [], state: 'OPEN', title: 'Task' }),
    });
    const incomplete = createClient({
      fetchTask: () => ({ body: '- [ ] finish work', comments: [], state: 'OPEN', title: 'Task' }),
    });

    assert.equal(inspectTaskCompletion(options, missing).status, 'uncertain');
    assert.equal(inspectTaskCompletion(options, incomplete).status, 'blocked');
  });

  it('should inspect failing checks and preserve the failure snippet', () => {
    const client = createClient({
      fetchChecks: () => [
        {
          conclusion: 'failure',
          detailsUrl: 'https://github.com/tanaabased/canon/actions/runs/123/job/456',
          name: 'unit tests',
        },
      ],
      fetchLinkedPullRequests: () => [
        {
          number: '8',
          slug: 'tanaabased/canon',
          url: 'https://github.com/tanaabased/canon/pull/8',
        },
      ],
      fetchPullRequest: (target) => ({
        baseRefName: 'main',
        isDraft: false,
        mergeable: 'MERGEABLE',
        mergeStateStatus: 'BLOCKED',
        number: target.number,
        reviewDecision: 'APPROVED',
        state: 'OPEN',
        title: 'Implement Task',
        url: target.url,
      }),
    });

    const report = inspectTaskCompletion(options, client);
    assert.equal(report.status, 'blocked');
    assert.match(report.pullRequests[0].failureDetails[0].logSnippet, /Error: broken/);
  });

  it('should keep an intentionally red draft pull request pending with failure evidence', () => {
    const client = createClient({
      fetchChecks: () => [
        {
          conclusion: 'failure',
          detailsUrl: 'https://github.com/tanaabased/canon/actions/runs/123/job/456',
          name: 'regression test',
        },
      ],
      fetchLinkedPullRequests: () => [
        {
          number: '9',
          slug: 'tanaabased/canon',
          url: 'https://github.com/tanaabased/canon/pull/9',
        },
      ],
      fetchPullRequest: (target) => ({
        baseRefName: 'main',
        isDraft: true,
        mergeable: 'MERGEABLE',
        mergeStateStatus: 'BLOCKED',
        number: target.number,
        reviewDecision: 'REVIEW_REQUIRED',
        state: 'OPEN',
        title: 'Reproduce Bug',
        url: target.url,
      }),
    });

    const report = inspectTaskCompletion(options, client);
    assert.equal(report.status, 'pending');
    assert.equal(report.pullRequests[0].outcome, 'pending');
    assert.match(report.pullRequests[0].failureDetails[0].logSnippet, /Error: broken/);
  });

  it('should merge explicit PR evidence without duplicates', () => {
    let fetchCount = 0;
    const client = createClient({
      fetchLinkedPullRequests: () => [
        {
          number: '8',
          slug: 'tanaabased/canon',
          url: 'https://github.com/tanaabased/canon/pull/8',
        },
      ],
      fetchPullRequest: (target) => {
        fetchCount += 1;
        return {
          baseRefName: 'main',
          mergedAt: '2026-07-27T00:00:00Z',
          number: target.number,
          state: 'MERGED',
          title: 'Implement Task',
          url: target.url,
        };
      },
    });

    const report = inspectTaskCompletion({ ...options, prs: ['8'] }, client);
    assert.equal(fetchCount, 1);
    assert.equal(report.status, 'ready');
  });

  it('should return uncertain when task or related evidence cannot be queried', () => {
    const taskFailure = createClient({
      fetchTask: () => {
        throw new Error('task unavailable');
      },
    });
    assert.equal(inspectTaskCompletion(options, taskFailure).status, 'uncertain');

    const linkFailure = createClient({
      fetchLinkedPullRequests: () => {
        throw new Error('Links unavailable');
      },
    });
    assert.equal(inspectTaskCompletion(options, linkFailure).status, 'uncertain');
  });
});
