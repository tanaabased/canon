import assert from 'node:assert/strict';

import extractTopLevelSkillHeadings from './extract-top-level-skill-headings.js';

describe('skill-validation/extract-top-level-skill-headings', () => {
  it('should normalize the title and ignore headings inside fenced examples', () => {
    const content = `# Example
## Overview
\`\`\`markdown
## Ignored
\`\`\`
### Detail
## Validation`;

    assert.deepEqual(extractTopLevelSkillHeadings(content), ['# ', '## Overview', '## Validation']);
  });
});
