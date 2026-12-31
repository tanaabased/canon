import assert from 'node:assert/strict';

import parseSkillFrontmatter from './parse-skill-frontmatter.js';

describe('skill-validation/parse-skill-frontmatter', () => {
  it('should return null for missing or non-mapping front matter', () => {
    assert.equal(parseSkillFrontmatter('# Example'), null);
    assert.equal(parseSkillFrontmatter('---\n- example\n---\n'), null);
    assert.equal(parseSkillFrontmatter('---\nexample\n---\n'), null);
  });

  it('should reject an unquoted second mapping colon', () => {
    assert.equal(
      parseSkillFrontmatter('---\ndescription: Compare fields: show changes.\n---\n'),
      null,
    );
  });

  it('should parse nested metadata and lists without the body', () => {
    const content = `---
name: tanaab-example
metadata:
  type: generic
  tags:
    - tanaab
    - generic
  openclaw:
    emoji: '🧩'
    homepage: https://example.com/skill
    requires:
      anyBins:
        - bun
        - node
---
# Example
`;

    assert.deepEqual(parseSkillFrontmatter(content), {
      metadata: {
        openclaw: {
          emoji: '🧩',
          homepage: 'https://example.com/skill',
          requires: { anyBins: ['bun', 'node'] },
        },
        tags: ['tanaab', 'generic'],
        type: 'generic',
      },
      name: 'tanaab-example',
    });
  });
});
