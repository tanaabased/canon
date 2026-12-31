import settings from '../../../references/work-repository-settings.json' with { type: 'json' };

/** only a configured owner can opt into writes or organization-specific access. */
export function ownerSettings(login) {
  const key = login.toLowerCase();
  return Object.hasOwn(settings.owners, key) ? settings.owners[key] : { mode: 'preview' };
}

/** expand the selected owner's access lists into the GITHUB protection payload. */
export default function repositoryPolicy(slug) {
  const owner = ownerSettings(slug.split('/')[0]);
  const policy = structuredClone(settings.defaults);
  policy.collaborators = (owner.collaborators ?? []).map((username) => ({
    username,
    permission: 'push',
    expected_role: 'write',
  }));
  if (owner.type !== 'Organization') return policy;

  const actors = (users) => ({ users, teams: [], apps: [] });
  const { protection } = policy.branches.main;
  protection.enforce_admins = owner.enforce_admins;
  protection.restrictions =
    owner['restricted-pushes'] === null ? null : actors(owner['restricted-pushes']);
  const reviews = protection.required_pull_request_reviews;
  reviews.required_approving_review_count = owner['required-approvals'];
  reviews.bypass_pull_request_allowances = actors(owner['pr-bypass']);
  return policy;
}
