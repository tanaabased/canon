import advisor from '../templates/skill-advisor.md' with { type: 'text' };
import generic from '../templates/skill-generic.md' with { type: 'text' };
import operation from '../templates/skill-operation.md' with { type: 'text' };
import review from '../templates/skill-review.md' with { type: 'text' };
import extractTopLevelSkillHeadings from '../utils/extract-top-level-skill-headings.js';
import parseSkillFrontmatter from '../../../utils/parse-skill-frontmatter.js';

// Read the same annotated templates as the author. Optional sections identify
// themselves in the first comment following their heading.
function sectionContract(text) {
  const { type, openclaw } = parseSkillFrontmatter(text).metadata;
  const optional = [...text.matchAll(/^(## [^\n]+)\n\s*<!-- optional:/gm)];
  return [
    type,
    {
      emoji: openclaw.emoji,
      order: extractTopLevelSkillHeadings(text),
      optional: optional.map((match) => match[1]),
    },
  ];
}

export const skillTypes = new Map([advisor, operation, review, generic].map(sectionContract));
