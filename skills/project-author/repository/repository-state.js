import diffManagedValues from './diff-managed-values.js';
import normalizeBranchProtection from './normalize-branch-protection.js';

export const MAIN_BRANCH = 'main';

export function makeDesiredState(policy, ownerType, defaultBranch = MAIN_BRANCH) {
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

export function normalizeRepositorySettings(repository, policy) {
  return Object.fromEntries(
    Object.keys(policy.repository).map((key) => [key, repository?.[key] ?? null]),
  );
}

export function normalizeCollaborator(role, directCollaborator, pendingInvitation) {
  return {
    direct_role: directCollaborator?.role_name ?? directCollaborator?.permission ?? 'none',
    effective_role: role ?? 'none',
    pending_invitation: Boolean(pendingInvitation),
  };
}

export function makeMissingReport(slug, policy, ownerType) {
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
