import { RepositoryPolicyError } from './repository-policy-error.js';
import { ownerSettings } from './repository-policy.js';
import { normalizeCollaborator } from './repository-state.js';
import normalizeBranchProtection from './normalize-branch-protection.js';

export function verifyOwner(slug, owner) {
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

export function verifyRepository(slug, repository) {
  if (repository?.full_name?.toLowerCase() !== slug.toLowerCase()) {
    throw new RepositoryPolicyError('GitHub returned a different or unverified repository name.');
  }
  return verifyOwner(slug, repository.owner);
}

export function withOwnerSupport(report, ownerType) {
  const owner = ownerSettings(report.target.split('/')[0]);
  const warnings = [...(report.warnings ?? [])];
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

export function requireSupportedOwner(report) {
  if (report.policy_mode !== 'manage') {
    throw new RepositoryPolicyError(report.warnings.at(-1), {
      report,
      step: 'check-owner-support',
    });
  }
}

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value));
}

export function inspectAccess(client, slug, branchPath, defaultBranch, current, desired) {
  const invitations =
    client.request('GET', `/repos/${slug}/invitations?per_page=100`, undefined, {
      paginate: true,
      step: 'inspect-invitations',
    }).data ?? [];
  const directCollaborators =
    client.request(
      'GET',
      `/repos/${slug}/collaborators?affiliation=direct&per_page=100`,
      undefined,
      { paginate: true, step: 'inspect-direct-collaborators' },
    ).data ?? [];
  const { collaborators } = current;

  for (const username of Object.keys(desired.collaborators)) {
    const permissionResponse = client.request(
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
    ? client.request('GET', `${branchPath}/protection`, undefined, {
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

export function applyBranchProtection(
  client,
  { slug, defaultBranch, branchPolicy, changes, checks, applied },
) {
  const branchPath = `/repos/${slug}/branches/${encodeURIComponent(defaultBranch)}`;

  const protectionPath = `branches.${defaultBranch}.protection`;
  if (changes.some((change) => change.path.startsWith(protectionPath))) {
    const step = `update-${defaultBranch}-protection`;
    const protection = cloneJson(branchPolicy.protection);
    // GITHUB can bind an omitted app ID to a recent provider. -1 keeps any provider valid.
    protection.required_status_checks.checks = checks.map(({ context, app_id }) => ({
      context,
      app_id: app_id ?? -1,
    }));
    client.request('PUT', `${branchPath}/protection`, protection, { step });
    applied.push(step);
  }

  const signaturePath = `branches.${defaultBranch}.required_signatures`;
  if (changes.some((change) => change.path === signaturePath)) {
    const method = branchPolicy.required_signatures ? 'POST' : 'DELETE';
    const step = `update-${defaultBranch}-signatures`;
    client.request(method, `${branchPath}/protection/required_signatures`, undefined, { step });
    applied.push(step);
  }
}
