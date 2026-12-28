import repositoryPolicy from '../utils/repository-policy.js';

export const TARGET = 'tanaabased/widget';
const canonicalPolicy = repositoryPolicy(TARGET);
export const METADATA = {
  description: 'Tanaab-based widget tooling',
  topics: ['automation', 'developer-tools', 'javascript'],
};
export const CREATION_PLAN = { target: TARGET, current: null, desired: METADATA };

function success(data = null) {
  return {
    error: null,
    status: 0,
    stderr: '',
    stdout: data === null ? '' : JSON.stringify(data),
  };
}

function failure(status, message) {
  return {
    error: null,
    status: 1,
    stderr: `gh: ${message} (HTTP ${status})`,
    stdout: '',
  };
}

function collectionSuccess(values, args) {
  const pages = [];
  for (let index = 0; index < values.length; index += 100)
    pages.push(values.slice(index, index + 100));
  if (pages.length === 0) pages.push([]);
  return success(args.includes('--paginate') && args.includes('--slurp') ? pages : pages[0]);
}

export function protectionResponse(
  payload = canonicalPolicy.branches.main.protection,
  signatures = false,
) {
  const reviews = payload.required_pull_request_reviews;
  const responseActors = (values, key) => values.map((value) => ({ [key]: value }));

  return {
    allow_deletions: { enabled: payload.allow_deletions },
    allow_force_pushes: { enabled: payload.allow_force_pushes },
    allow_fork_syncing: { enabled: payload.allow_fork_syncing },
    block_creations: { enabled: payload.block_creations },
    enforce_admins: { enabled: payload.enforce_admins },
    lock_branch: { enabled: payload.lock_branch },
    required_conversation_resolution: { enabled: payload.required_conversation_resolution },
    required_linear_history: { enabled: payload.required_linear_history },
    required_pull_request_reviews: {
      bypass_pull_request_allowances: {
        apps: responseActors(reviews.bypass_pull_request_allowances.apps, 'slug'),
        teams: responseActors(reviews.bypass_pull_request_allowances.teams, 'slug'),
        users: responseActors(reviews.bypass_pull_request_allowances.users, 'login'),
      },
      dismissal_restrictions: {
        apps: responseActors(reviews.dismissal_restrictions.apps, 'slug'),
        teams: responseActors(reviews.dismissal_restrictions.teams, 'slug'),
        users: responseActors(reviews.dismissal_restrictions.users, 'login'),
      },
      dismiss_stale_reviews: reviews.dismiss_stale_reviews,
      require_code_owner_reviews: reviews.require_code_owner_reviews,
      require_last_push_approval: reviews.require_last_push_approval,
      required_approving_review_count: reviews.required_approving_review_count,
    },
    required_signatures: { enabled: signatures },
    required_status_checks: {
      checks: payload.required_status_checks.checks,
      strict: payload.required_status_checks.strict,
    },
    restrictions: payload.restrictions
      ? {
          apps: responseActors(payload.restrictions.apps, 'slug'),
          teams: responseActors(payload.restrictions.teams, 'slug'),
          users: responseActors(payload.restrictions.users, 'login'),
        }
      : null,
  };
}

export function canonicalRepository(overrides = {}) {
  return {
    ...canonicalPolicy.repository,
    archived: true,
    description: 'Unmanaged description',
    owner: { login: 'tanaabased', type: 'Organization' },
    private: true,
    visibility: 'private',
    ...overrides,
  };
}

export function createRemote(overrides = {}) {
  const target = overrides.target ?? TARGET;
  const login = target.split('/')[0];
  const remote = {
    acceptInvitations: true,
    branches: [{ name: 'main' }],
    commands: [],
    creationDefaultBranch: 'main',
    directCollaborators: [{ login: 'tanaabot', permission: 'write', role_name: 'write' }],
    emptyInitializationBranch: 'main',
    exists: true,
    failAuth: false,
    failProtection: false,
    failTopics: false,
    ignoreTopics: false,
    invitations: [],
    ownerType: 'Organization',
    permission: { permission: 'write', role_name: 'write' },
    ownerPermission: { permission: 'admin', role_name: 'admin' },
    protection: protectionResponse(),
    repository: canonicalRepository({ owner: { login, type: 'Organization' } }),
    topics: [],
    ...overrides,
  };

  remote.repository.full_name = target;
  remote.runner = (args, options = {}) => {
    const body = options.input ? JSON.parse(options.input) : null;
    remote.commands.push({ args: [...args], body });

    if (args[0] === '--version') {
      return success({ version: 'test' });
    }
    if (args[0] === 'auth') {
      return remote.failAuth ? failure(401, 'authentication failed') : success();
    }
    if (args[0] === 'repo' && args[1] === 'create') {
      const defaultBranch = remote.creationDefaultBranch;
      remote.exists = true;
      remote.branches = [{ name: defaultBranch }];
      remote.repository = canonicalRepository({
        full_name: target,
        default_branch: defaultBranch,
        description: args[args.indexOf('--description') + 1],
        has_wiki: true,
        owner: { login, type: remote.ownerType },
        private: false,
        visibility: 'public',
      });
      remote.topics = [];
      remote.permission = null;
      remote.directCollaborators = [];
      remote.protection = null;
      return success({ nameWithOwner: target });
    }

    const endpoint = args[1];
    const methodIndex = args.indexOf('--method');
    const method = methodIndex === -1 ? 'GET' : args[methodIndex + 1];

    if (endpoint === `/users/${login}`) {
      return success({ login, type: remote.ownerType });
    }

    if (endpoint === `/repos/${target}`) {
      if (!remote.exists) {
        return failure(404, 'Not Found');
      }
      if (method === 'PATCH') {
        Object.assign(remote.repository, body);
        return success(remote.repository);
      }
      return success(remote.repository);
    }
    if (!remote.exists) {
      return failure(404, 'Not Found');
    }
    if (endpoint === `/repos/${target}/topics`) {
      if (method === 'PUT') {
        if (remote.failTopics) return failure(403, 'Topic update forbidden');
        if (!remote.ignoreTopics) remote.topics = [...body.names];
      }
      return success({ names: remote.topics });
    }
    const branchPath = `/repos/${target}/branches/${encodeURIComponent(remote.repository.default_branch)}`;
    const branch = remote.branches.find(
      ({ name }) => endpoint === `/repos/${target}/branches/${encodeURIComponent(name)}`,
    );
    if (branch) return success(branch);
    if (endpoint === branchPath || endpoint === `/repos/${target}/branches/main`) {
      return failure(404, 'Not Found');
    }
    if (endpoint === `/repos/${target}/branches?per_page=100`) {
      return success(remote.branches);
    }
    if (endpoint === `/repos/${target}/invitations?per_page=100`) {
      return collectionSuccess(remote.invitations, args);
    }
    if (endpoint === `/repos/${target}/collaborators?affiliation=direct&per_page=100`) {
      return collectionSuccess(remote.directCollaborators, args);
    }
    if (endpoint === `/repos/${target}/collaborators/pirog/permission`) {
      return remote.ownerPermission ? success(remote.ownerPermission) : failure(404, 'Not Found');
    }
    if (endpoint === `/repos/${target}/collaborators/pirog` && method === 'PUT') {
      remote.ownerPermission = { permission: 'write', role_name: 'write' };
      remote.directCollaborators.push({ login: 'pirog', ...remote.ownerPermission });
      return success({ permission: body.permission });
    }
    if (
      endpoint === `/repos/${target}/collaborators/tanaabot/permission` ||
      endpoint === `/repos/${target}/collaborators/rtfm-47/permission`
    ) {
      return remote.permission ? success(remote.permission) : failure(404, 'Not Found');
    }
    if (endpoint === `/repos/${target}/collaborators/tanaabot` && method === 'PUT') {
      if (remote.acceptInvitations) {
        remote.permission = { permission: 'write', role_name: 'write' };
        remote.directCollaborators = remote.directCollaborators.filter(
          ({ login }) => login !== 'tanaabot',
        );
        remote.directCollaborators.push({ login: 'tanaabot', ...remote.permission });
        remote.invitations = [];
      } else {
        remote.permission = null;
        remote.invitations = [{ invitee: { login: 'tanaabot' } }];
      }
      return success({ permission: body.permission });
    }
    if (endpoint === `${branchPath}/protection`) {
      if (method === 'GET') {
        return remote.protection ? success(remote.protection) : failure(404, 'Not Found');
      }
      if (remote.failProtection) {
        return failure(403, 'Forbidden');
      }
      remote.protection = protectionResponse(
        body,
        remote.protection?.required_signatures?.enabled ?? false,
      );
      return success(remote.protection);
    }
    if (endpoint === `${branchPath}/protection/required_signatures` && method === 'DELETE') {
      remote.protection.required_signatures = { enabled: false };
      return success();
    }
    if (endpoint === `/repos/${target}/contents/README.md` && method === 'PUT') {
      const defaultBranch = remote.emptyInitializationBranch;
      remote.branches = [{ name: defaultBranch }];
      remote.repository.default_branch = defaultBranch;
      return success({ content: { path: 'README.md' } });
    }
    if (endpoint === `${branchPath}/rename` && method === 'POST') {
      remote.branches = [{ name: 'main' }];
      remote.repository.default_branch = 'main';
      return success({ name: 'main' });
    }

    throw new Error(`Unexpected fake gh command: ${args.join(' ')}`);
  };

  return remote;
}

export function mutatingCommands(remote) {
  return remote.commands.filter(({ args }) => args[0] === 'repo' || args.includes('--method'));
}

export { canonicalPolicy };
