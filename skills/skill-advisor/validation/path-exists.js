import { stat } from 'node:fs/promises';

/**
 * checks whether a filesystem path can be statted.
 *
 * @param {string} targetPath path to inspect.
 * @returns {Promise<boolean>} whether the path exists.
 */
export default async function pathExists(targetPath) {
  try {
    await stat(targetPath);
    return true;
  } catch {
    return false;
  }
}
