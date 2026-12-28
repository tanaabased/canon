import { isDeepStrictEqual } from 'node:util';
import runGitHubCli, { flattenGitHubPages } from '../../../lib/run-github-cli.js';
import repositoryPolicy, { ownerSettings } from '../utils/repository-policy.js';
import diffManagedValues from '../utils/diff-managed-values.js';
import normalizeBranchProtection from '../utils/normalize-branch-protection.js';
import normalizeRepositoryMetadataPlan from '../utils/normalize-repository-metadata-plan.js';
import normalizeRepositorySlug from '../utils/normalize-repository-slug.js';

const MAIN_BRANCH = 'main';
const DEFAULT_MAIN_WAIT_ATTEMPTS = 5;
const NOT_FOUND_STATUS = 404;

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value));
}

/** error carrying a recoverable repository-policy report. */
export class RepositoryPolicyError extends Error {
  constructor(message, options = {}) {
    super(message);
    this.name = 'RepositoryPolicyError';
    this.report = options.report ?? null;
    this.step = options.step ?? null;
  }
}

function parseHttpStatus(result) {
  const text = `${result.stderr ?? ''}\n${result.stdout ?? ''}`;
  const match = text.match(/HTTP\s+(\d{3})/i);
  return match ? Number(match[1]) : null;
}

function commandFailureMessage(result, fallback) {
  return String(result.stderr || result.stdout || result.error?.message || fallback).trim();
}

function responseJson(result, fallback) {
  const content = String(result.stdout ?? '').trim();
  if (!content) {
    return null;
  }

  try {
    return JSON.parse(content);
  } catch (error) {
    throw new RepositoryPolicyError(`${fallback}: ${error.message}`);
  }
}

function makeDesiredState(policy, ownerType, defaultBranch = MAIN_BRANCH) {
  const repository = { ...policy.repository, default_branch: defaultBranch };
  if (ownerType !== 'Organization') {
    return { branches: { [defaultBranch]: { exists: true } }, collaborators: {}, repository };
  }
  const collaborators = Object.fromEntries(
    policy.collaborators.map((entry) => [
      entry.username,
      {
        effective_role: entry.expected_role,
        pending_invitation: false,
      },
    ]),
  );
  // main supplies the policy even when the repository uses another default branch
  const branch = policy.branches[MAIN_BRANCH];

  return {
    branches: {
      [defaultBranch]: {
        exists: true,
        protection: normalizeBranchProtection(branch.protection),
        required_signatures: Boolean(branch.required_signatures),
      },
    },
    collaborators,
    repository,
  };
}

function normalizeRepositorySettings(repository, policy) {
  return Object.fromEntries(
    Object.keys(policy.repository).map((key) => [key, repository?.[key] ?? null]),
  );
}

function normalizeCollaborator(role, directCollaborator, pendingInvitation) {
  return {
    direct_role: directCollaborator?.role_name ?? directCollaborator?.permission ?? 'none',
    effective_role: role ?? 'none',
    pending_invitation: Boolean(pendingInvitation),
  };
}

function makeMissingReport(slug, policy, ownerType) {
  const desired = {
    creation: {
      visibility: policy.creation.visibility,
      initialize_with_readme: policy.creation['initialize-with-readme'],
    },
    ...makeDesiredState(policy, ownerType),
  };

  return {
    branch_action: null,
    changes: diffManagedValues(null, desired),
    current: null,
    desired,
    status: 'missing',
    target: slug,
  };
}

function verifyOwner(slug, owner) {
  const login = slug.split('/')[0].toLowerCase();
  if (owner?.login?.toLowerCase() !== login) {
    throw new RepositoryPolicyError('GitHub returned a different or unverified repository owner.');
  }
  const profile = ownerSettings(login);
  if (
    profile.type &&
    ['Organization', 'User'].includes(owner.type) &&
    profile.type !== owner.type
  ) {
    throw new RepositoryPolicyError('Repository owner type differs from its configured policy.');
  }
  return profile;
}

function verifyRepository(slug, repository) {
  if (repository?.full_name?.toLowerCase() !== slug.toLowerCase()) {
    throw new RepositoryPolicyError('GitHub returned a different or unverified repository name.');
  }
  return verifyOwner(slug, repository.owner);
}

function requiredChecks(report) {
  const branch = report.desired.repository.default_branch;
  return report.desired.branches[branch].protection?.required_status_checks.checks;
}

function withOwnerSupport(report, ownerType) {
  const owner = ownerSettings(report.target.split('/')[0]);
  const warnings = report.warnings ?? [];
  if (!['Organization', 'User'].includes(ownerType)) {
    warnings.push('Unknown owner type. Creation and settings apply are blocked.');
  } else if (owner.mode !== 'manage') {
    warnings.push(
      owner.type
        ? 'Preview only. Preserve existing exceptions and check rulesets separately before adopting this policy.'
        : 'Preview only. No owner policy is configured. Comparing shared repository settings only.',
    );
  } else if (ownerType === 'User') {
    warnings.push(
      'Personal repository: skipping collaborator grants and branch protection. Push restrictions require an organization owner. Review access manually.',
    );
  }
  const mode = owner.type && owner.type === ownerType ? owner.mode : 'preview';
  return { ...report, owner_type: ownerType ?? null, policy_mode: mode, warnings };
}

function requireSupportedOwner(report) {
  if (report.policy_mode !== 'manage') {
    throw new RepositoryPolicyError(report.warnings.at(-1), {
      report,
      step: 'check-owner-support',
    });
  }
}

function defaultSleep(milliseconds) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, milliseconds);
}

/**
 * GITHUB repository-policy boundary with an injectable `gh` command runner.
 * public mutation methods are non-interactive; callers own user authorization.
 */
export class RepositoryPolicyClient {
  constructor(options = {}) {
    this.runner = options.runner ?? runGitHubCli;
    this.sleep = options.sleep ?? defaultSleep;
    this.waitAttempts = options.waitAttempts ?? DEFAULT_MAIN_WAIT_ATTEMPTS;
  }

  ensureReady() {
    const version = this.runner(['--version']);
    if (version.error || version.status !== 0) {
      throw new RepositoryPolicyError(
        commandFailureMessage(version, 'gh is not installed or available on PATH.'),
      );
    }
  }

  request(method, endpoint, body, options = {}) {
    const args = ['api', endpoint];
    if (method !== 'GET') {
      args.push('--method', method);
    }
    if (options.paginate) args.push('--paginate', '--slurp');

    const commandOptions = {};
    if (body !== undefined) {
      args.push('--input', '-');
      commandOptions.input = `${JSON.stringify(body)}\n`;
    }

    const result = this.runner(args, commandOptions);
    if (!result.error && result.status === 0) {
      const data = responseJson(result, `Invalid JSON from ${endpoint}`);
      if (options.paginate && (!Array.isArray(data) || !data.every(Array.isArray))) {
        throw new RepositoryPolicyError(`Invalid collection pages from ${endpoint}.`, {
          step: options.step ?? endpoint,
        });
      }
      return {
        data: options.paginate ? flattenGitHubPages(data) : data,
        missing: false,
      };
    }

    const httpStatus = parseHttpStatus(result);
    if (options.allowNotFound && httpStatus === NOT_FOUND_STATUS) {
      return { data: null, missing: true };
    }

    throw new RepositoryPolicyError(
      commandFailureMessage(result, `${method} ${endpoint} failed.`),
      {
        step: options.step ?? endpoint,
      },
    );
  }

  inspect(slugValue) {
    const slug = normalizeRepositorySlug(slugValue);
    this.ensureReady();

    const policy = repositoryPolicy(slug);
    const repositoryResponse = this.request('GET', `/repos/${slug}`, undefined, {
      allowNotFound: true,
      step: 'inspect-repository',
    });
    if (repositoryResponse.missing) {
      const owner = this.request('GET', `/users/${slug.split('/')[0]}`, undefined, {
        step: 'inspect-owner',
      }).data;
      const profile = verifyOwner(slug, owner);
      return withOwnerSupport(makeMissingReport(slug, policy, profile.type), owner.type);
    }

    const repository = repositoryResponse.data;
    const profile = verifyRepository(slug, repository);
    const defaultBranch = repository.default_branch;
    if (!defaultBranch) {
      throw new RepositoryPolicyError('GitHub did not report a default branch.');
    }
    const branchPath = `/repos/${slug}/branches/${encodeURIComponent(defaultBranch)}`;
    const branch = this.request('GET', branchPath, undefined, {
      allowNotFound: true,
      step: 'inspect-default-branch',
    });
    if (branch.missing) {
      const { data } = this.request('GET', `/repos/${slug}/branches?per_page=100`, undefined, {
        step: 'inspect-branches',
      });
      if (!Array.isArray(data) || data.length) {
        throw new RepositoryPolicyError(`Cannot verify default branch ${defaultBranch}.`);
      }
    }
    const ownerType = profile.type;
    const desired = makeDesiredState(policy, ownerType, defaultBranch);
    const current = {
      branches: { [defaultBranch]: { exists: !branch.missing } },
      collaborators: {},
      repository: normalizeRepositorySettings(repository, policy),
    };
    if (ownerType === 'Organization') {
      this.inspectAccess(slug, branchPath, defaultBranch, current, desired);
    }
    const changes = diffManagedValues(current, desired);
    const action = branch.missing ? { type: 'initialize' } : null;

    return withOwnerSupport(
      {
        branch_action: action,
        changes,
        current,
        desired,
        status: changes.length === 0 && !action ? 'aligned' : 'drifted',
        target: slug,
      },
      repository.owner.type,
    );
  }

  inspectAccess(slug, branchPath, defaultBranch, current, desired) {
    const invitations =
      this.request('GET', `/repos/${slug}/invitations?per_page=100`, undefined, {
        paginate: true,
        step: 'inspect-invitations',
      }).data ?? [];
    const directCollaborators =
      this.request(
        'GET',
        `/repos/${slug}/collaborators?affiliation=direct&per_page=100`,
        undefined,
        { paginate: true, step: 'inspect-direct-collaborators' },
      ).data ?? [];
    const { collaborators } = current;

    for (const username of Object.keys(desired.collaborators)) {
      const permissionResponse = this.request(
        'GET',
        `/repos/${slug}/collaborators/${username}/permission`,
        undefined,
        {
          allowNotFound: true,
          step: `inspect-collaborator-${username}`,
        },
      );
      const pendingInvitation = invitations.some(
        (invitation) => invitation?.invitee?.login?.toLowerCase() === username.toLowerCase(),
      );
      const directCollaborator = directCollaborators.find(
        (entry) => entry?.login?.toLowerCase() === username.toLowerCase(),
      );
      const permission = permissionResponse.data;
      const role = permission?.permission ?? permission?.role_name;
      if (
        !permissionResponse.missing &&
        !['none', 'read', 'triage', 'write', 'maintain', 'admin'].includes(role)
      ) {
        throw new RepositoryPolicyError('Cannot verify collaborator access.');
      }
      collaborators[username] = normalizeCollaborator(role, directCollaborator, pendingInvitation);
    }

    const branch = current.branches[defaultBranch];
    const protection = branch.exists
      ? this.request('GET', `${branchPath}/protection`, undefined, {
          allowNotFound: true,
          step: 'inspect-default-protection',
        }).data
      : null;
    branch.protection = normalizeBranchProtection(protection);
    branch.required_signatures = Boolean(
      protection?.required_signatures?.enabled ?? protection?.required_signatures,
    );
    // inherited write access and stronger roles already meet the minimum
    for (const [login, target] of Object.entries(desired.collaborators)) {
      const { effective_role: role } = collaborators[login];
      if (target.effective_role === 'write' && ['maintain', 'admin'].includes(role)) {
        target.effective_role = role;
      }
    }
    const checks = branch.protection?.required_status_checks?.checks;
    if (checks) {
      desired.branches[defaultBranch].protection.required_status_checks.checks = cloneJson(checks);
    }
  }

  inspectMetadata(slugValue, proposal = null) {
    const slug = normalizeRepositorySlug(slugValue);
    const plan = proposal ? normalizeRepositoryMetadataPlan(proposal, slug) : null;
    this.ensureReady();
    const { data: repository, missing } = this.request('GET', `/repos/${slug}`, undefined, {
      allowNotFound: true,
      step: 'inspect-metadata',
    });
    if (!missing) verifyRepository(slug, repository);
    const topics = missing
      ? []
      : this.request('GET', `/repos/${slug}/topics`, undefined, { step: 'inspect-topics' }).data
          ?.names;
    if (!Array.isArray(topics) || topics.some((topic) => typeof topic !== 'string')) {
      throw new RepositoryPolicyError('GitHub returned invalid repository topics.', {
        step: 'inspect-topics',
      });
    }
    const current = missing
      ? null
      : {
          description: repository.description ?? null,
          topics: [...topics].sort(),
        };
    const desired = plan?.desired ?? null;
    const changes = desired ? diffManagedValues(current, desired) : [];
    const report = {
      changes,
      current,
      desired,
      operation: 'inspect-metadata',
      status: missing ? 'missing' : desired ? (changes.length ? 'drifted' : 'aligned') : 'present',
      target: slug,
      warnings: repository?.private
        ? ['GitHub topic names are public, including topics on private repositories.']
        : [],
    };
    return missing ? report : withOwnerSupport(report, repository.owner.type);
  }

  applyMetadata(slugValue, proposal) {
    const slug = normalizeRepositorySlug(slugValue);
    const plan = normalizeRepositoryMetadataPlan(proposal, slug);
    const report = this.inspectMetadata(slug, plan);
    if (!report.current || !plan.current) {
      throw new RepositoryPolicyError(
        'Existing metadata is required; use create for a missing repository.',
        { report, step: 'apply-metadata' },
      );
    }
    requireSupportedOwner(report);
    if (diffManagedValues(report.current, plan.current).length) {
      throw new RepositoryPolicyError(
        'Repository metadata changed since the preview; inspect and review a fresh plan.',
        { report, step: 'check-metadata-plan' },
      );
    }
    const applied = [];
    try {
      if (report.changes.some((change) => change.path === 'description')) {
        this.request(
          'PATCH',
          `/repos/${slug}`,
          { description: plan.desired.description },
          { step: 'update-description' },
        );
        applied.push('update-description');
      }
      if (report.changes.some((change) => change.path === 'topics')) {
        this.request(
          'PUT',
          `/repos/${slug}/topics`,
          { names: plan.desired.topics },
          { step: 'replace-topics' },
        );
        applied.push('replace-topics');
      }
      const verified = applied.length ? this.inspectMetadata(slug, plan) : report;
      if (verified.status !== 'aligned') {
        throw new RepositoryPolicyError('Metadata update completed with remaining drift.', {
          report: verified,
          step: 'verify-metadata',
        });
      }
      return { ...verified, applied, operation: 'apply-metadata' };
    } catch (error) {
      throw new RepositoryPolicyError(error.message, {
        report: { ...(error.report ?? report), applied },
        step: error.step ?? 'apply-metadata',
      });
    }
  }

  waitForMain(slug) {
    for (let attempt = 0; attempt < this.waitAttempts; attempt += 1) {
      const response = this.request('GET', `/repos/${slug}/branches/${MAIN_BRANCH}`, undefined, {
        allowNotFound: true,
        step: 'wait-for-main',
      });
      if (!response.missing) {
        return response.data;
      }

      if (attempt < this.waitAttempts - 1) {
        this.sleep(250 * (attempt + 1));
      }
    }

    throw new RepositoryPolicyError(
      `Repository ${slug} did not expose main after initialization.`,
      {
        step: 'wait-for-main',
      },
    );
  }

  waitForRepository(slug) {
    for (let attempt = 0; attempt < this.waitAttempts; attempt += 1) {
      const report = this.inspect(slug);
      if (report.status !== 'missing') {
        return report;
      }

      if (attempt < this.waitAttempts - 1) {
        this.sleep(250 * (attempt + 1));
      }
    }

    throw new RepositoryPolicyError(`Repository ${slug} was created but did not become readable.`, {
      step: 'wait-for-repository',
    });
  }

  renameDefaultBranch(slug, from, applied) {
    const main = this.request('GET', `/repos/${slug}/branches/${MAIN_BRANCH}`, undefined, {
      allowNotFound: true,
      step: 'check-rename-target',
    });
    if (!main.missing) {
      throw new RepositoryPolicyError(`Cannot rename ${from}: main already exists.`, {
        step: 'rename-default',
      });
    }
    this.request(
      'POST',
      `/repos/${slug}/branches/${encodeURIComponent(from)}/rename`,
      { new_name: MAIN_BRANCH },
      { step: 'rename-default' },
    );
    applied.push(`rename-default:${from}->${MAIN_BRANCH}`);
    this.waitForMain(slug);
  }

  apply(slugValue, options = {}) {
    const slug = normalizeRepositorySlug(slugValue);
    let report = this.inspect(slug);
    requireSupportedOwner(report);
    if (report.status === 'missing') {
      throw new RepositoryPolicyError('Repository is missing; use create instead of apply.', {
        report,
        step: 'apply',
      });
    }

    const applied = [];
    const checks = requiredChecks(report);
    const recheck = () => {
      const fresh = this.inspect(slug);
      if (!isDeepStrictEqual(requiredChecks(fresh), checks)) {
        throw new RepositoryPolicyError('Required checks changed during normalization.', {
          report: { ...fresh, applied },
          step: 'verify-required-checks',
        });
      }
      return fresh;
    };
    if (report.branch_action?.type === 'initialize') {
      const step = `initialize-${report.current.repository.default_branch}`;
      if (!options.initialize) {
        throw new RepositoryPolicyError(
          'Existing empty repository requires --initialize after approval.',
          { report, step },
        );
      }

      const repoName = slug.split('/')[1];
      this.request(
        'PUT',
        `/repos/${slug}/contents/README.md`,
        {
          content: Buffer.from(`# ${repoName}\n`, 'utf8').toString('base64'),
          message: 'initial payload delivery',
        },
        { step },
      );
      applied.push(step);
      report = recheck();
      if (report.branch_action) {
        throw new RepositoryPolicyError(
          'README initialization did not establish a usable default branch.',
          { report, step },
        );
      }
    }

    if (options.renameDefault && report.current.repository.default_branch !== MAIN_BRANCH) {
      this.renameDefaultBranch(slug, report.current.repository.default_branch, applied);
      report = recheck();
      if (report.current.repository.default_branch !== MAIN_BRANCH || report.branch_action) {
        throw new RepositoryPolicyError(
          'Unable to verify main as the default branch after rename.',
          {
            report,
            step: 'rename-default',
          },
        );
      }
    }

    if (report.status === 'aligned') {
      return { ...report, applied, operation: 'apply' };
    }

    const policy = repositoryPolicy(slug);
    const defaultBranch = report.current.repository.default_branch;
    if (report.changes.some((change) => change.path.startsWith('repository.'))) {
      const settings = { ...policy.repository };
      delete settings.default_branch;
      this.request('PATCH', `/repos/${slug}`, settings, {
        step: 'update-repository-settings',
      });
      applied.push('update-repository-settings');
      report = recheck();
    }

    for (const collaborator of policy.collaborators) {
      const pathPrefix = `collaborators.${collaborator.username}.`;
      if (!report.changes.some((change) => change.path.startsWith(pathPrefix))) {
        continue;
      }

      if (report.current.collaborators[collaborator.username].pending_invitation) {
        throw new RepositoryPolicyError(
          `${collaborator.username} has a pending invitation. Verify access before continuing.`,
          { report: { ...report, applied }, step: `verify-${collaborator.username}` },
        );
      }
      this.request(
        'PUT',
        `/repos/${slug}/collaborators/${collaborator.username}`,
        { permission: collaborator.permission },
        { step: `grant-${collaborator.username}` },
      );
      applied.push(`grant-${collaborator.username}-${collaborator.expected_role}`);

      const collaboratorReport = recheck();
      const collaboratorDrift = collaboratorReport.changes.some((change) =>
        change.path.startsWith(pathPrefix),
      );
      if (collaboratorDrift) {
        throw new RepositoryPolicyError(
          `${collaborator.username} does not yet have effective ` +
            `${collaborator.expected_role} access; an invitation may be pending.`,
          {
            report: { ...collaboratorReport, applied },
            step: `verify-${collaborator.username}`,
          },
        );
      }

      report = collaboratorReport;
    }

    if (report.current.repository.default_branch !== defaultBranch || report.branch_action) {
      throw new RepositoryPolicyError('Default branch changed during normalization.', { report });
    }
    const branchPath = `/repos/${slug}/branches/${encodeURIComponent(defaultBranch)}`;
    const branchPolicy = policy.branches[MAIN_BRANCH];
    const protectionPath = `branches.${defaultBranch}.protection`;
    if (report.changes.some((change) => change.path.startsWith(protectionPath))) {
      const step = `update-${defaultBranch}-protection`;
      const protection = cloneJson(branchPolicy.protection);
      // GITHUB can bind an omitted app ID to a recent provider. -1 keeps any provider valid.
      protection.required_status_checks.checks = checks.map(({ context, app_id }) => ({
        context,
        app_id: app_id ?? -1,
      }));
      this.request('PUT', `${branchPath}/protection`, protection, { step });
      applied.push(step);
    }

    const signaturePath = `branches.${defaultBranch}.required_signatures`;
    if (report.changes.some((change) => change.path === signaturePath)) {
      const method = branchPolicy.required_signatures ? 'POST' : 'DELETE';
      const step = `update-${defaultBranch}-signatures`;
      this.request(method, `${branchPath}/protection/required_signatures`, undefined, { step });
      applied.push(step);
    }

    const verified = this.inspect(slug);
    // compare against the original target so a fresh inspection can't hide lost checks
    const changes = diffManagedValues(verified.current, report.desired);
    if (changes.length) {
      throw new RepositoryPolicyError('Repository policy apply completed with remaining drift.', {
        report: { ...verified, applied, changes, desired: report.desired, status: 'drifted' },
        step: 'verify-policy',
      });
    }
    return {
      ...verified,
      applied,
      operation: 'apply',
    };
  }

  create(slugValue, proposal) {
    const slug = normalizeRepositorySlug(slugValue);
    const plan = normalizeRepositoryMetadataPlan(proposal, slug);
    if (plan.current !== null) {
      throw new RepositoryPolicyError('Creation requires a metadata plan with current: null.');
    }
    const report = this.inspect(slug);
    requireSupportedOwner(report);
    if (report.status !== 'missing') {
      throw new RepositoryPolicyError(
        'Repository already exists; use inspect or apply instead of create.',
        {
          report,
          step: 'create',
        },
      );
    }

    const visibility = report.desired.creation.visibility;
    const args = [
      'repo',
      'create',
      slug,
      `--${visibility}`,
      '--description',
      plan.desired.description,
    ];
    const result = this.runner(args);
    if (result.error || result.status !== 0) {
      throw new RepositoryPolicyError(commandFailureMessage(result, `Unable to create ${slug}.`), {
        report,
        step: 'create-repository',
      });
    }

    try {
      this.waitForRepository(slug);
      const applied = this.apply(slug, {
        initialize: report.desired.creation.initialize_with_readme,
        renameDefault: true,
      });
      const metadata = this.applyMetadata(slug, {
        ...plan,
        current: { description: plan.desired.description, topics: [] },
      });
      return {
        ...applied,
        applied: ['create-repository', ...applied.applied, ...metadata.applied],
        metadata,
        operation: 'create',
      };
    } catch (error) {
      if (error instanceof RepositoryPolicyError) {
        throw new RepositoryPolicyError(
          `Repository ${slug} was created, but configuration is incomplete: ${error.message}`,
          {
            report: error.report,
            step: error.step,
          },
        );
      }

      throw error;
    }
  }
}
