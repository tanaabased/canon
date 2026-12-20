import taskManagementSchema from '../../../references/work-task-management-schema.json' with { type: 'json' };
import { classifySchemaLabels } from '../utils/classify-schema-labels.js';
import { compareIssueFields } from '../utils/compare-issue-fields.js';
import { compareIssueTypes } from '../utils/compare-issue-types.js';
import { isOrganizationLogin, normalizeSchemaTarget } from '../utils/normalize-schema-target.js';
import { highestSchemaStatus, summarizeSchemaStatuses } from '../utils/schema-status.js';
import { GitHubSchemaClient } from './github-schema-client.js';

function normalizePinningSurface(surface) {
  if (surface.status !== 'ok') {
    return { status: surface.status, values: [], reason: surface.reason ?? null };
  }
  return {
    status: 'ok',
    values: surface.values.map(({ id, name, enabled, pinnedFields = [] }) => ({
      id: id ?? null,
      name,
      enabled,
      pinnedFields: pinnedFields.map(({ id: fieldId, name: fieldName }) => ({
        id: fieldId ?? null,
        name: fieldName,
      })),
    })),
  };
}

/** Inspect an organization or one explicit repository without creating or changing GitHub state. */
export function inspectGitHubIssueSchema(
  input,
  { client = new GitHubSchemaClient(), policy = taskManagementSchema } = {},
) {
  const target = isOrganizationLogin(input)
    ? { slug: input, owner: input }
    : normalizeSchemaTarget(input);
  const warnings = client.ensureAvailable();
  const observed = client.inspect(target);
  const issueTypes = compareIssueTypes(
    policy.issueTypes,
    observed.organizationIssueTypes,
    observed.repositoryIssueTypes,
  );
  issueTypes.repository.values = observed.repositoryIssueTypes.values;
  const issueFields = compareIssueFields(
    policy.issueFields,
    observed.issueFields,
    target.repo ? observed.repositoryPinning : observed.organizationPinning,
    policy.preservedUnmanagedFields,
  );
  const repositoryLabels = classifySchemaLabels(policy, observed.repositoryLabels);
  const fields = observed.repositoryIssueFields;
  const missing =
    target.repo && observed.repository.ownerType === 'Organization' && fields.complete
      ? policy.issueFields
          .filter(
            (field) =>
              !fields.values.some((value) => value.name.toLowerCase() === field.name.toLowerCase()),
          )
          .map((field) => field.name)
      : [];
  const surfaceStatuses = [
    issueTypes.organization.status,
    issueTypes.repository.status,
    issueFields.status,
    !target.repo
      ? 'not_applicable'
      : fields.status !== 'ok' || !fields.complete
        ? 'unresolved'
        : missing.length
          ? 'missing'
          : 'aligned',
    repositoryLabels.status,
  ];

  return {
    mode: 'inspect',
    mutatesGitHub: false,
    policyVersion: policy.schemaVersion,
    target,
    status: highestSchemaStatus(surfaceStatuses),
    summary: summarizeSchemaStatuses(surfaceStatuses),
    repository: observed.repository,
    issueTypes,
    pinning: {
      organization: normalizePinningSurface(observed.organizationPinning),
      repository: normalizePinningSurface(observed.repositoryPinning),
    },
    issueFields,
    repositoryIssueFields: { ...fields, missing },
    labels: {
      repository: repositoryLabels,
      organizationDefaults: observed.organizationDefaultLabels,
    },
    warnings: [
      ...warnings,
      ...observed.warnings,
      ...(target.repo && observed.repositoryIssueFields.complete === false
        ? ['Only visible issue fields were inspected.']
        : []),
    ],
    operations: [],
  };
}
