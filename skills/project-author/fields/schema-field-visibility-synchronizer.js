import taskManagementSchema from '../../../references/work-task-management-schema.json' with { type: 'json' };
import {
  buildFieldVisibilityPlan,
  evaluateFieldVisibilityAuthorization,
} from './build-field-visibility-plan.js';
import { verifyFieldVisibility } from './verify-field-visibility.js';
import { GitHubIssueFieldClient } from './github-issue-field-client.js';
import { inspectGitHubIssueSchema } from '../schema/schema-inspector.js';

import { finishFieldMutation, unavailableFieldListReport } from './field-mutation.js';

/** preview or apply the separately authorized canonical visibility projection. */
export function synchronizeGitHubIssueFieldVisibility(
  input,
  { authorization = {}, client = new GitHubIssueFieldClient(), policy = taskManagementSchema } = {},
) {
  const inspection = inspectGitHubIssueSchema(input, { client, policy });
  const current = client.listIssueFields(inspection.repository.ownerLogin);
  if (!current.ok) {
    return {
      mode: 'synchronize_field_visibility',
      ...unavailableFieldListReport(inspection, current.error, {
        includeOperations: false,
        policyVersion: false,
      }),
    };
  }
  const { blockers, plan } = buildFieldVisibilityPlan(inspection, current.value, policy);
  const approval = evaluateFieldVisibilityAuthorization(plan, authorization);
  return finishFieldMutation({
    approval,
    blockers,
    client,
    plan,
    includeOperations: false,
    successStatus: 'updated',
    base: {
      mode: 'synchronize_field_visibility',
      target: inspection.target,
      organization: plan.organization,
      inspection,
      plannedMutation: plan,
      authorization: approval,
    },
    apply: (fieldClient, fieldPlan, operation) => ({
      result: fieldClient.updateIssueFieldVisibility(
        fieldPlan.organization,
        operation.field.id,
        operation.body.visibility,
      ),
      summary: `make ${operation.field.name} ${operation.body.visibility}`,
    }),
    verify: (fieldClient, fieldPlan) =>
      verifyFieldVisibility(fieldPlan, fieldClient.listIssueFields(fieldPlan.organization)),
  });
}
