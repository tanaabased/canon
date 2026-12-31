import diffManagedValues from './diff-managed-values.js';
import normalizeRepositoryMetadataPlan from './normalize-repository-metadata-plan.js';
import normalizeRepositorySlug from './normalize-repository-slug.js';
import { RepositoryPolicyError } from './repository-policy-error.js';
import { verifyRepository, withOwnerSupport, requireSupportedOwner } from './repository-access.js';

export function inspectMetadata(client, slugValue, proposal = null) {
  const slug = normalizeRepositorySlug(slugValue);
  const plan = proposal ? normalizeRepositoryMetadataPlan(proposal, slug) : null;
  client.ensureReady();
  const { data: repository, missing } = client.request('GET', `/repos/${slug}`, undefined, {
    allowNotFound: true,
    step: 'inspect-metadata',
  });
  if (!missing) verifyRepository(slug, repository);
  const topics = missing
    ? []
    : client.request('GET', `/repos/${slug}/topics`, undefined, { step: 'inspect-topics' }).data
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

export function applyMetadata(client, slugValue, proposal) {
  const slug = normalizeRepositorySlug(slugValue);
  const plan = normalizeRepositoryMetadataPlan(proposal, slug);
  const report = client.inspectMetadata(slug, plan);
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
      client.request(
        'PATCH',
        `/repos/${slug}`,
        { description: plan.desired.description },
        { step: 'update-description' },
      );
      applied.push('update-description');
    }
    if (report.changes.some((change) => change.path === 'topics')) {
      client.request(
        'PUT',
        `/repos/${slug}/topics`,
        { names: plan.desired.topics },
        { step: 'replace-topics' },
      );
      applied.push('replace-topics');
    }
    const verified = applied.length ? client.inspectMetadata(slug, plan) : report;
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
