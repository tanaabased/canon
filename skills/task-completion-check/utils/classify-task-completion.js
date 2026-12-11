/**
 * Classifies task completion from acceptance, query, and pull request evidence.
 *
 * @param {object} evidence Normalized task evidence.
 * @returns {{reason: string, status: 'blocked'|'complete'|'not_completed'|'pending'|'ready'|'uncertain'}} Result.
 */
export default function classifyTaskCompletion({ criteria, errors, pullRequests, task }) {
  const deliveryLanded =
    pullRequests.some((pr) => pr.outcome === 'landed') &&
    pullRequests.every((pr) => ['landed', 'discarded'].includes(pr.outcome));
  if (String(task?.state ?? '').toUpperCase() === 'CLOSED') {
    if (['NOT_PLANNED', 'DUPLICATE'].includes(task.stateReason)) {
      return {
        reason: `Issue closed as ${task.stateReason.toLowerCase().replace('_', ' ')}.`,
        status: 'not_completed',
      };
    }
    if (task.stateReason !== 'COMPLETED' || errors.length > 0) {
      return {
        reason: 'Could not verify the closure reason or linked delivery.',
        status: 'uncertain',
      };
    }
    if (pullRequests.length === 0) {
      return {
        reason: 'Issue closed as completed without a linked pull request.',
        status: 'complete',
      };
    }
    if (deliveryLanded) {
      return {
        reason: 'Issue closed as completed and linked delivery merged into the default branch.',
        status: 'complete',
      };
    }
    return {
      reason:
        'Issue closed as completed, but linked delivery into the default branch is unresolved.',
      status: 'uncertain',
    };
  }
  if (deliveryLanded && errors.length === 0) {
    return {
      reason: 'Linked delivery merged into the default branch. The issue is still open.',
      status: 'ready',
    };
  }
  if (criteria.length === 0) {
    return {
      reason: 'The task has no structured acceptance-criteria checkboxes.',
      status: 'uncertain',
    };
  }

  const incompleteCount = criteria.filter((criterion) => !criterion.complete).length;
  if (incompleteCount > 0) {
    return {
      reason: `${incompleteCount} acceptance criteria remain incomplete.`,
      status: 'blocked',
    };
  }
  if (errors.length > 0) {
    return { reason: 'Some required GitHub evidence could not be inspected.', status: 'uncertain' };
  }
  if (pullRequests.length === 0) {
    return {
      reason:
        'The issue is open. Link the delivery PR for repository work or close as completed when the non-repository work is done.',
      status: 'pending',
    };
  }

  const blocked = pullRequests.filter((pullRequest) => pullRequest.outcome === 'blocked');
  if (blocked.length > 0) {
    return { reason: `${blocked.length} pull request paths are blocked.`, status: 'blocked' };
  }

  const pending = pullRequests.filter((pullRequest) => pullRequest.outcome === 'pending');
  if (pending.length > 0) {
    return { reason: `${pending.length} pull request paths remain pending.`, status: 'pending' };
  }

  const uncertain = pullRequests.filter((pullRequest) => pullRequest.outcome === 'uncertain');
  if (uncertain.length > 0) {
    return { reason: 'Some pull request evidence is ambiguous.', status: 'uncertain' };
  }

  return {
    reason: 'Linked pull requests were closed without delivering the task.',
    status: 'blocked',
  };
}
