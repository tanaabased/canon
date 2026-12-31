import { lstat, readdir } from 'node:fs/promises';
import { join } from 'node:path';

import { buildTestCatalog } from '@tanaab/actions/test-discovery';

const fold = (label) => label.toLowerCase();

async function verifyWorkflowPaths(root) {
  const github = join(root, '.github');
  const directory = join(github, 'workflows');
  for (const path of [github, directory]) {
    const info = await lstat(path).catch((error) => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (!info) return;
    if (!info.isDirectory()) throw new Error('Workflow path is not a regular directory');
  }
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (/\.ya?ml$/i.test(entry.name) && !entry.isFile()) {
      throw new Error(`Non-regular workflow: ${entry.name}`);
    }
  }
}

export async function inspectInventory(root) {
  await verifyWorkflowPaths(root);
  const catalog = await buildTestCatalog({ root });
  const issues = catalog.diagnostics.map(
    ({ workflow, job, reason, uses }) =>
      `${workflow}/${job}: ${reason === 'reusable-workflow' ? 'reusable workflow' : reason} not expanded${uses ? ` (${uses})` : ''}`,
  );
  for (const { workflow, steps } of catalog.workflows) {
    for (const { job, index, unresolved } of steps) {
      if (unresolved.length) {
        issues.push(`${workflow}/${job}/${index + 1}: dynamic ${unresolved.join(', ')}`);
      }
    }
  }
  return { ...catalog, issues };
}

// map the reviewer's choices to the groups each workflow actually runs.
export function previewTests(
  catalog,
  { target, labels, repositoryLabels, evidenceComplete, skipReason },
) {
  const issues = [...catalog.issues];
  if (
    !target?.repository ||
    !Number.isSafeInteger(target.number) ||
    target.number < 1 ||
    ![target.base, target.head].every((sha) => /^[a-f0-9]{40}$/i.test(sha))
  ) {
    issues.push('Missing PR or exact base and head commits');
  }
  if (!catalog.complete || evidenceComplete !== true)
    issues.push('Incomplete diff or discovery evidence');
  const selected = new Set(labels.map(fold));
  const known = new Set(catalog.labels.map(fold));
  for (const label of selected) {
    if (!known.has(label)) issues.push('Unknown test group: ' + label);
  }
  if (selected.size && skipReason) throw new Error('A skip cannot select groups');
  if (!selected.size && !skipReason?.trim()) issues.push('Missing reason for an empty selection');
  if (!catalog.workflows.length) issues.push('No discovery workflow');
  const markers = new Set();
  const workflows = catalog.workflows.map(({ workflow, steps, rerunsOnPush }) => ({
    workflow,
    rerunsOnPush,
    selection: steps.map(({ job, index, inventory, prefix }) => {
      const groups = (inventory ?? []).filter(({ label }) => selected.has(fold(label)));
      if (groups.length) markers.add(prefix + 'discovery-done');
      return { job, step: index + 1, prefix, groups };
    }),
  }));
  const groups = catalog.labels.filter((label) => selected.has(fold(label)));
  const existing = new Set(repositoryLabels.map(fold));
  const missing = [...groups, ...markers].filter((label) => !existing.has(fold(label)));
  return {
    target,
    labels: groups,
    markers: [...markers],
    missing,
    workflows,
    skipReason,
    issues,
    ready: issues.length === 0,
  };
}
