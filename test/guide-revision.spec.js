import assert from 'node:assert/strict';

import guideRevision from '../utils/guide-revision.js';

describe('guide link revision', () => {
  const sha = 'a'.repeat(40);
  const git =
    (tags, dirty = false) =>
    (_, args) => {
      if (args[0] === 'rev-parse') return sha;
      if (args[0] === 'tag' && args.includes('--points-at') && args.includes(sha)) return tags;
      if (args[0] === 'status') return dirty ? ' M guides/skill-authoring.md' : '';
      throw new Error('unexpected git request ' + args);
    };

  it('should use exact release tags locally and full hashes between tags or with edits', () => {
    for (const tag of ['v1.2.3', 'v1.2.3-beta.2']) {
      assert.equal(guideRevision('.', {}, git(tag)), tag);
      assert.equal(guideRevision('.', {}, git(tag, true)), sha);
    }
    assert.equal(guideRevision('.', {}, git('')), sha);
    assert.equal(guideRevision('.', {}, git('v1')), sha);
  });

  it('should use the published tag even after manifest stamping and reject an unrelated tag', () => {
    const env = { GITHUB_EVENT_NAME: 'release', GITHUB_REF_NAME: 'v1.2.3-beta.1' };
    assert.equal(guideRevision('.', env, git('v1.2.3\nv1.2.3-beta.1', true)), env.GITHUB_REF_NAME);
    assert.throws(() => guideRevision('.', env, git('v1.2.3')), /release tag/);
  });
});
