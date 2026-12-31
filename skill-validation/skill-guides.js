import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';

export function hasManagementMetadata(fields) {
  return ['managed-by', 'source', 'version'].some((key) => Object.hasOwn(fields, key));
}

export function bundledGuides(skill) {
  const folder = path.join(skill, 'guides');
  if (!existsSync(folder)) return [];
  return readdirSync(folder)
    .filter((name) => name.endsWith('.md'))
    .sort()
    .map((name) => 'guides/' + name);
}
