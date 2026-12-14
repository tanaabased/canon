import bug from '../templates/bug.yml';
import feature from '../templates/feature.yml';
import task from '../templates/task.yml';
import taskManagementSchema from '../../../references/work-task-management-schema.json' with { type: 'json' };

export const REPOSITORY_MODES = Object.freeze(['organization', 'personal']);

export const TASK_KINDS = Object.freeze(
  Object.fromEntries(taskManagementSchema.issueTypes.map(({ key, name }) => [key, { key, name }])),
);

export const ISSUE_FORMS = Object.freeze({ task, bug, feature });

export function issueFormName(kind) {
  if (!Object.hasOwn(ISSUE_FORMS, kind)) throw new Error(`Unsupported task kind: ${kind}`);
  return ISSUE_FORMS[kind].name;
}
