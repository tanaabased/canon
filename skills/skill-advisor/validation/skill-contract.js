import { partialBlocks, templateSelections } from '../../../template-validation/template-format.js';
import standard from '../standards/skills.md' with { type: 'text' };
import advisor from '../templates/skill-advisor.md.mtpl.txt' with { type: 'text' };
import generic from '../templates/skill-generic.md.mtpl.txt' with { type: 'text' };
import operation from '../templates/skill-operation.md.mtpl.txt' with { type: 'text' };
import review from '../templates/skill-review.md.mtpl.txt' with { type: 'text' };
import extractTopLevelSkillHeadings from '../../../skill-validation/extract-top-level-skill-headings.js';
import parseSkillFrontmatter from '../../../skill-validation/parse-skill-frontmatter.js';

function section(text, heading) {
  return (
    text
      .split('\n## ' + heading + '\n')[1]
      ?.split(/^## /m)[0]
      .trim() ?? ''
  );
}

function modeNames(text) {
  return Array.from(
    section(text, 'Modes').matchAll(/^\|\s*`([a-z0-9-]+)`\s*\|/gm),
    (row) => row[1],
  );
}

// a heading is optional when it disappears with its conditional block.
function sectionContract(text) {
  const skeleton = text.replace(/\{%\s*fill\s+[\s\S]*?%\}/g, 'placeholder');
  const fixed = skeleton.replace(/\{%\s*if\s+[\s\S]*?\{%\s*endif\s*%\}/g, '');
  const { type, openclaw } = parseSkillFrontmatter(fixed).metadata;
  const row = standard.split('\n').find((line) => line.startsWith('| `' + type + '`'));
  const order = extractTopLevelSkillHeadings(skeleton);
  const required = extractTopLevelSkillHeadings(fixed);
  const modes = modeNames(fixed);
  const procedures = [];
  // only check a mode's procedure when its entire section comes from one include.
  for (const title of required) {
    const heading = title.slice(3);
    if (!modes.includes(heading.toLowerCase())) continue;
    const include = section(fixed, heading).match(/^\{% include (\S+) %\}$/);
    if (include) procedures.push({ heading, name: include[1] });
  }
  return [
    type,
    {
      color: row?.match(/`(#[a-f0-9]{6})`/i)?.[1].toLowerCase(),
      emoji: openclaw.emoji,
      parent: fixed.match(/^model-template: (\S+)/m)[1],
      modes,
      procedures,
      order,
      optional: order.filter((heading) => !required.includes(heading)),
    },
  ];
}

export function checkSkillSections(content, contract, errors) {
  const body = content
    .replaceAll('\r\n', '\n')
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '');
  const modes = modeNames(body);
  for (const mode of contract.modes) {
    if (!modes.includes(mode)) errors.push('Missing required mode in Modes: ' + mode);
  }
  if (!contract.procedures.length) return;
  const marker = templateSelections(content);
  if (marker?.parent !== contract.parent)
    errors.push('Expected model-template: ' + contract.parent);
  for (const { heading, name } of contract.procedures) {
    if (!marker?.names.includes(name))
      errors.push('Missing required model-template-partials entry: ' + name);
    const procedure = section(body, heading);
    const blocks = partialBlocks(procedure);
    if (
      blocks.length !== 1 ||
      blocks[0].name !== name ||
      blocks[0].text !== procedure ||
      !procedure.split('\n').slice(1, -1).join('').trim()
    )
      errors.push('Expected ' + name + ' in ' + heading + '.');
  }
}

export const skillTypes = new Map([advisor, operation, review, generic].map(sectionContract));
