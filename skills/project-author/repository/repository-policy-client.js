import { isDeepStrictEqual } from 'node:util';
import runGitHubCli, { flattenGitHubPages } from '../../../github/run-github-cli.js';
import repositoryPolicy from './repository-policy.js';
import diffManagedValues from './diff-managed-values.js';
import { inspectMetadata, applyMetadata } from './repository-metadata.js';
import { RepositoryPolicyError } from './repository-policy-error.js';
import {
  verifyOwner,
  verifyRepository,
  withOwnerSupport,
  requireSupportedOwner,
  inspectAccess,
  applyBranchProtection,
} from './repository-access.js';
import normalizeRepositoryMetadataPlan from './normalize-repository-metadata-plan.js';
import normalizeRepositorySlug from './normalize-repository-slug.js';

import {
  MAIN_BRANCH,
  makeDesiredState,
  normalizeRepositorySettings,
  makeMissingReport,
} from './repository-state.js';

export { RepositoryPolicyError };

const DEFAULT_MAIN_WAIT_ATTEMPTS = 5;
const NOT_FOUND_STATUS = 404;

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

function requiredChecks(report) {
  const branch = report.desired.repository.default_branch;
  return report.desired.branches[branch].protection?.required_status_checks.checks;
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
    return inspectAccess(this, slug, branchPath, defaultBranch, current, desired);
  }

  inspectMetadata(slugValue, proposal = null) {
    return inspectMetadata(this, slugValue, proposal);
  }

  applyMetadata(slugValue, proposal) {
    return applyMetadata(this, slugValue, proposal);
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
    applyBranchProtection(this, {
      slug,
      defaultBranch,
      branchPolicy: policy.branches[MAIN_BRANCH],
      changes: report.changes,
      checks,
      applied,
    });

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
