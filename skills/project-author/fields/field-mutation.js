const EMPTY_VERIFICATION = Object.freeze({
  status: 'verified',
  checks: [],
  mismatches: [],
  errors: [],
});

function withOperations(report, operations, includeOperations) {
  return includeOperations ? { ...report, operations } : report;
}

export function finishFieldMutation({
  approval,
  apply,
  base,
  blockers,
  client,
  includeOperations,
  plan,
  successStatus,
  verify,
  verifyAligned = false,
}) {
  if (blockers.length > 0) {
    return withOperations(
      {
        ...base,
        status: 'blocked',
        mutatesGitHub: false,
        blockers,
        writes: [],
        verification: null,
      },
      [],
      includeOperations,
    );
  }
  if (plan.operations.length === 0) {
    const verification = verifyAligned ? verify(client, plan) : EMPTY_VERIFICATION;
    const aligned = verification.status === 'verified';
    return withOperations(
      {
        ...base,
        status: aligned ? 'aligned' : 'blocked',
        mutatesGitHub: false,
        blockers: aligned
          ? []
          : [`Field verification is ${verification.status} for ${plan.target}.`],
        writes: [],
        verification,
      },
      [],
      includeOperations,
    );
  }
  if (!approval.approved) {
    return withOperations(
      {
        ...base,
        status: 'approval_required',
        mutatesGitHub: false,
        blockers: [],
        writes: [],
        verification: null,
      },
      [],
      includeOperations,
    );
  }

  const writes = [];
  for (const operation of plan.operations) {
    const { result, summary, success = {} } = apply(client, plan, operation);
    writes.push(
      result.ok
        ? { operation: summary, status: 'succeeded', ...success }
        : { operation: summary, status: 'failed', error: result.error },
    );
    if (!result.ok) break;
  }

  const mutated = writes.some(({ status }) => status === 'succeeded');
  const verification = verify(client, plan);
  const complete =
    writes.length === plan.operations.length &&
    writes.every(({ status }) => status === 'succeeded') &&
    verification.status === 'verified';
  return withOperations(
    {
      ...base,
      status: complete ? successStatus : mutated ? 'partial' : 'failed',
      mutatesGitHub: mutated,
      blockers: [],
      writes,
      verification,
    },
    writes.map(({ operation }) => operation),
    includeOperations,
  );
}

export function unavailableFieldListReport(
  inspection,
  error,
  { includeOperations, policyVersion },
) {
  const plan = {
    target: inspection.target.slug,
    organization: inspection.repository.ownerLogin,
    ...(policyVersion ? { policyVersion: inspection.policyVersion } : {}),
    operations: [],
    creates: [],
    updates: [],
    deletions: [],
  };
  return withOperations(
    {
      target: inspection.target,
      organization: inspection.repository.ownerLogin,
      ...(policyVersion ? { policyVersion: inspection.policyVersion } : {}),
      inspection,
      status: 'blocked',
      mutatesGitHub: false,
      blockers: [error],
      writes: [],
      plannedMutation: plan,
      authorization: { approved: false, organization: null, reasons: [] },
      verification: null,
    },
    [],
    includeOperations,
  );
}
