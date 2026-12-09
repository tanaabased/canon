import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import extractTopLevelSkillHeadings from '../utils/extract-top-level-skill-headings.js';
import hasOrderedSkillSections from '../utils/has-ordered-skill-sections.js';
import { splitLeadingSkillFrontmatter } from '../../../utils/parse-skill-frontmatter.js';

const TEST_DIR = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATE_DIR = path.resolve(TEST_DIR, '..', 'templates');

describe('skills/skill-author/templates', () => {
  it('should allow Required Reading after Overview or omit it, but reject late reading sections', async () => {
    const templateNames = (await readdir(TEMPLATE_DIR)).filter(
      (name) => name.endsWith('.md') && name !== 'advisor.md',
    );

    for (const templateName of templateNames) {
      const { body, frontmatter } = splitLeadingSkillFrontmatter(
        await readFile(path.join(TEMPLATE_DIR, templateName), 'utf8'),
      );
      const headings = extractTopLevelSkillHeadings(body);
      const optional = frontmatter.optional_top_level_headings;
      const withoutReading = body.replace(/## Required Reading\n[\s\S]*?(?=## When to Use\n)/, '');
      const lateReading = withoutReading.replace(
        '## Bundled Resources',
        '## Required Reading\n\n## Bundled Resources',
      );

      assert.ok(optional.includes('## Required Reading'), templateName);
      assert.equal(
        headings.indexOf('## Required Reading'),
        headings.indexOf('## Overview') + 1,
        templateName,
      );
      assert.equal(hasOrderedSkillSections(body, headings, optional), true, templateName);
      assert.equal(hasOrderedSkillSections(withoutReading, headings, optional), true, templateName);
      assert.equal(hasOrderedSkillSections(lateReading, headings, optional), false, templateName);
    }
  });

  it('should allow Preferred Tools to be present or absent before Workflow in overview-led templates', async () => {
    const templateNames = (await readdir(TEMPLATE_DIR)).filter(
      (name) => name.endsWith('.md') && name !== 'advisor.md',
    );

    for (const templateName of templateNames) {
      const { body, frontmatter } = splitLeadingSkillFrontmatter(
        await readFile(path.join(TEMPLATE_DIR, templateName), 'utf8'),
      );
      const headings = extractTopLevelSkillHeadings(body);
      const optional = frontmatter.optional_top_level_headings;
      const toolsIndex = headings.indexOf('## Preferred Tools');
      const withoutTools = body.replace(/## Preferred Tools\n[\s\S]*?(?=## Workflow\n)/, '');
      const misplacedTools = withoutTools.replace(
        '## Workflow',
        '## Workflow\n\n## Preferred Tools',
      );

      assert.ok(optional.includes('## Preferred Tools'), templateName);
      assert.ok(toolsIndex >= 0, templateName);
      assert.equal(toolsIndex + 1, headings.indexOf('## Workflow'), templateName);
      assert.equal(hasOrderedSkillSections(body, headings, optional), true, templateName);
      assert.equal(hasOrderedSkillSections(withoutTools, headings, optional), true, templateName);
      assert.equal(
        hasOrderedSkillSections(misplacedTools, headings, optional),
        false,
        templateName,
      );
    }
  });

  it('should put advisor guide selection first and allow optional review and handoff sections', async () => {
    const { body, frontmatter } = splitLeadingSkillFrontmatter(
      await readFile(path.join(TEMPLATE_DIR, 'advisor.md'), 'utf8'),
    );
    const headings = extractTopLevelSkillHeadings(body);
    assert.deepEqual(headings.slice(1, 4), [
      '## Workflow',
      '## Adopt the guide',
      '## Update the guide',
    ]);
    assert.equal(
      hasOrderedSkillSections(
        body.split('## Related skills')[0],
        headings,
        frontmatter.optional_top_level_headings,
      ),
      true,
    );
  });

  it('should expose Deployment as an optional coding facet before GitHub Actions', async () => {
    const templateContent = await readFile(path.join(TEMPLATE_DIR, 'coding.md'), 'utf8');
    const { body, frontmatter } = splitLeadingSkillFrontmatter(templateContent);
    const sectionOrder = extractTopLevelSkillHeadings(body);
    const deploymentIndex = sectionOrder.indexOf('## Deployment');
    const githubActionsIndex = sectionOrder.indexOf('## GitHub Actions');

    assert.ok(frontmatter.optional_top_level_headings.includes('## Deployment'));
    assert.ok(deploymentIndex >= 0);
    assert.equal(deploymentIndex + 1, githubActionsIndex);
  });

  it('should expose Review Criteria as an optional facet before bundled resources', async () => {
    const templateNames = (await readdir(TEMPLATE_DIR)).filter(
      (name) => name.endsWith('.md') && name !== 'advisor.md',
    );

    for (const templateName of templateNames) {
      const templateContent = await readFile(path.join(TEMPLATE_DIR, templateName), 'utf8');
      const { body, frontmatter } = splitLeadingSkillFrontmatter(templateContent);
      const sectionOrder = extractTopLevelSkillHeadings(body);
      const reviewCriteriaIndex = sectionOrder.indexOf('## Review Criteria');
      const resourcesIndex = sectionOrder.indexOf('## Bundled Resources');
      const optional = frontmatter.optional_top_level_headings;
      const withoutCriteria = body.replace(
        /## Review Criteria\n[\s\S]*?(?=## Bundled Resources\n)/,
        '',
      );
      const legacyCriteria = body.replace('## Review Criteria', '## Optimization');
      const misplacedCriteria = withoutCriteria.replace(
        '## Overview',
        '## Review Criteria\n\n## Overview',
      );

      assert.ok(optional.includes('## Review Criteria'), templateName);
      assert.ok(reviewCriteriaIndex >= 0, templateName);
      assert.equal(reviewCriteriaIndex + 1, resourcesIndex, templateName);
      assert.equal(hasOrderedSkillSections(body, sectionOrder, optional), true, templateName);
      assert.equal(
        hasOrderedSkillSections(withoutCriteria, sectionOrder, optional),
        true,
        templateName,
      );
      assert.equal(
        hasOrderedSkillSections(legacyCriteria, sectionOrder, optional),
        false,
        templateName,
      );
      assert.equal(
        hasOrderedSkillSections(misplacedCriteria, sectionOrder, optional),
        false,
        templateName,
      );
    }
  });
});
