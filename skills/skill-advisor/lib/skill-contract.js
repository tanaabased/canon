import { templateBody } from '../../../utils/template-format.js';
import standard from '../standards/skills.md' with { type: 'text' };
import advisor from '../templates/skill-advisor.md.mtpl.txt' with { type: 'text' };
import generic from '../templates/skill-generic.md.mtpl.txt' with { type: 'text' };
import operation from '../templates/skill-operation.md.mtpl.txt' with { type: 'text' };
import review from '../templates/skill-review.md.mtpl.txt' with { type: 'text' };
import extractTopLevelSkillHeadings from '../../../utils/extract-top-level-skill-headings.js';
import parseSkillFrontmatter from '../../../utils/parse-skill-frontmatter.js';

// A heading is optional when it disappears with its conditional block.
function sectionContract(text) {
  const skeleton = templateBody(text).replace(/\{%\s*fill\s+[\s\S]*?%\}/g, 'placeholder');
  const fixed = skeleton.replace(/\{%\s*if\s+[\s\S]*?\{%\s*endif\s*%\}/g, '');
  const { type, openclaw } = parseSkillFrontmatter(fixed).metadata;
  const row = standard.split('\n').find((line) => line.startsWith('| `' + type + '`'));
  const order = extractTopLevelSkillHeadings(skeleton);
  const required = extractTopLevelSkillHeadings(fixed);
  return [
    type,
    {
      color: row?.match(/`(#[a-f0-9]{6})`/i)?.[1].toLowerCase(),
      emoji: openclaw.emoji,
      order,
      optional: order.filter((heading) => !required.includes(heading)),
    },
  ];
}

export const skillTypes = new Map([advisor, operation, review, generic].map(sectionContract));
