import { readFile, realpath, writeFile } from 'node:fs/promises';
import path from 'node:path';

export default async function stampDevelopmentVersion(snapshot, description) {
  const manifests = ['package.json', '.codex-plugin/plugin.json', 'openclaw.plugin.json'];
  const version = description.startsWith('v') ? description.slice(1) : `0.0.0-dev.g${description}`;
  for (const name of manifests) {
    const file = path.join(snapshot, name);
    if ((await realpath(file)) !== file)
      throw new Error(`Expected a regular snapshot manifest: ${name}`);
    const manifest = JSON.parse(await readFile(file, 'utf8'));
    await writeFile(file, JSON.stringify({ ...manifest, version }, null, 2) + '\n');
  }
}
