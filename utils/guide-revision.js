import { execFileSync } from 'node:child_process';

export const releaseTag = /^v\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?(?:\+[a-zA-Z0-9.-]+)?$/;

// Capture this in the source checkout before creating the development snapshot.
export default function guideRevision(root, env = process.env, run = execFileSync) {
  const git = (...args) => run('git', args, { cwd: root, encoding: 'utf8' }).trim();
  const sha = git('rev-parse', 'HEAD');
  const tags = git('tag', '--points-at', sha, '--sort=-version:refname', '--list', 'v[0-9]*')
    .split('\n')
    .filter((tag) => releaseTag.test(tag));

  // Release preparation intentionally changes the manifests before packaging.
  if (env.GITHUB_EVENT_NAME === 'release') {
    if (!tags.includes(env.GITHUB_REF_NAME))
      throw new Error('The published release tag must point to the source commit.');
    return env.GITHUB_REF_NAME;
  }
  if (!tags.length || git('status', '--porcelain', '--untracked-files=no')) return sha;
  return tags.find((tag) => !tag.includes('-')) ?? tags[0];
}
