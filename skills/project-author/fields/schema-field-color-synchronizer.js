import taskManagementSchema from '../../../references/work-task-management-schema.json' with { type: 'json' };
import { buildFieldColorPlan, evaluateFieldColorAuthorization } from './build-field-color-plan.js';
import { verifyFieldColors } from './verify-field-colors.js';
import { GitHubIssueFieldClient } from './github-issue-field-client.js';
import { inspectGitHubIssueSchema } from '../schema/schema-inspector.js';

import { finishFieldMutation, unavailableFieldListReport } from './field-mutation.js';

/** preview or apply only canonical colors while retaining every existing select option. */
export function synchronizeGitHubIssueFieldColors(
  input,
  { authorization = {}, client = new GitHubIssueFieldClient(), policy = taskManagementSchema } = {},
) {
  const inspection = inspectGitHubIssueSchema(input, { client, policy });
  const current = client.listIssueFields(inspection.repository.ownerLogin);
  if (!current.ok) {
    return {
      mode: 'synchronize_field_colors',
      ...unavailableFieldListReport(inspection, current.error, {
        includeOperations: true,
        policyVersion: true,
      }),
    };
  }
  const { blockers, plan } = buildFieldColorPlan(inspection, current.value, policy);
  const approval = evaluateFieldColorAuthorization(plan, authorization);
  return finishFieldMutation({
    approval,
    blockers,
    client,
    plan,
    includeOperations: true,
    successStatus: 'updated',
    base: {
      mode: 'synchronize_field_colors',
      target: inspection.target,
      organization: plan.organization,
      policyVersion: inspection.policyVersion,
      inspection,
      plannedMutation: plan,
      authorization: approval,
    },
    apply: (fieldClient, fieldPlan, operation) => ({
      result: fieldClient.recolorIssueField(
        fieldPlan.organization,
        operation.field.id,
        operation.body.options,
      ),
      summary: `recolor ${operation.field.name}`,
    }),
    verify: (fieldClient, fieldPlan) =>
      verifyFieldColors(fieldPlan, fieldClient.listIssueFields(fieldPlan.organization)),
  });
}
