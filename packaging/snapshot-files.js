import { copyFile, lstat, mkdir, readlink, realpath, symlink } from 'node:fs/promises';
import path from 'node:path';

export async function statIfPresent(file) {
  try {
    return await lstat(file);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return undefined;
  }
}

export async function snapshotFiles(root, snapshot, tracked) {
  for (const file of tracked) {
    const source = path.join(root, file);
    const parent = path.dirname(source);
    const resolvedParent = await realpath(parent).catch((error) => {
      if (error.code !== 'ENOENT') throw error;
      return undefined;
    });
    if (!resolvedParent) continue;
    if (resolvedParent !== parent) throw new Error(`Expected a regular tracked parent: ${file}`);
    const stat = await statIfPresent(source);
    if (!stat) continue;
    if (!stat.isFile() && !stat.isSymbolicLink()) {
      throw new Error(`Expected a tracked file or link: ${file}`);
    }
    const target = path.join(snapshot, file);
    await mkdir(path.dirname(target), { recursive: true });
    if (stat.isSymbolicLink()) await symlink(await readlink(source), target);
    else await copyFile(source, target);
  }
}
