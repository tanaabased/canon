import taskManagementSchema from '../../../references/work-task-management-schema.json' with { type: 'json' };
import {
  buildFieldAdditionPlan,
  evaluateFieldAdditionAuthorization,
} from './build-field-addition-plan.js';
import { verifyAddedFields } from './verify-added-fields.js';
import { GitHubIssueFieldClient } from './github-issue-field-client.js';
import { inspectGitHubIssueSchema } from '../schema/schema-inspector.js';

import { finishFieldMutation } from './field-mutation.js';

function verifyPersonalFieldAdditions(client, target, owner, expected, inventory) {
  const accountFields = inventory ?? client.listPersonalIssueFields(owner);
  const account = verifyAddedFields(
    expected,
    accountFields.ok
      ? { status: 'ok', values: accountFields.value }
      : { status: 'unavailable', reason: accountFields.error },
  );
  let repository;
  try {
    const observed = client.inspect(target);
    repository =
      observed.repository.ownerType === 'User' &&
      observed.repository.ownerLogin.toLowerCase() === owner.login.toLowerCase()
        ? observed.repositoryIssueFields
        : {
            status: 'unavailable',
            reason: 'The repository no longer belongs to the planned account.',
          };
  } catch (error) {
    repository = { status: 'unavailable', reason: error.message };
  }
  const effective = verifyAddedFields(expected, repository);
  const status = [account.status, effective.status];
  return {
    status: status.includes('unavailable')
      ? 'unavailable'
      : status.includes('drifted')
        ? 'drifted'
        : 'verified',
    account,
    repository: effective,
  };
}

/** preview or apply only missing Work size, Complexity, and Impact fields. */
export function addMissingGitHubIssueFields(
  input,
  { authorization = {}, client = new GitHubIssueFieldClient(), policy = taskManagementSchema } = {},
) {
  const inspection = inspectGitHubIssueSchema(input, { client, policy });
  const personal = inspection.repository.ownerType === 'User';
  const ownerLogin = inspection.repository.ownerLogin;
  const personalInventory = personal
    ? client.listPersonalIssueFields({ login: ownerLogin })
    : undefined;
  const { blockers, expected, plan } = buildFieldAdditionPlan(inspection, {
    personalInventory,
    policy,
  });
  const approval = evaluateFieldAdditionAuthorization(plan, authorization);
  const account = personalInventory?.account;
  return finishFieldMutation({
    approval,
    blockers,
    client,
    plan,
    includeOperations: true,
    successStatus: 'added',
    base: {
      mode: 'add_missing_fields',
      target: inspection.target,
      ...(personal ? { account: plan.account } : { organization: plan.organization }),
      policyVersion: inspection.policyVersion,
      inspection,
      plannedMutation: plan,
      authorization: approval,
      warnings: inspection.warnings,
    },
    apply: (fieldClient, fieldPlan, operation) => {
      const result = personal
        ? fieldClient.createPersonalIssueField(account, operation.body)
        : fieldClient.createIssueField(fieldPlan.organization, operation.body);
      return {
        result,
        summary: `create ${operation.body.name}`,
        success: { fieldId: result.ok ? (result.value?.id ?? null) : null },
      };
    },
    verify: (fieldClient, fieldPlan) => {
      try {
        if (personal) {
          const inventory = fieldPlan.operations.length === 0 ? personalInventory : undefined;
          return verifyPersonalFieldAdditions(
            fieldClient,
            inspection.target,
            account,
            { operations: expected },
            inventory,
          );
        }
        return verifyAddedFields(fieldPlan, fieldClient.inspect(inspection.target).issueFields);
      } catch (error) {
        return { status: 'unavailable', checks: [], mismatches: [], errors: [error.message] };
      }
    },
    verifyAligned: personal,
  });
}
