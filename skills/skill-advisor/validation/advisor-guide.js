import path from 'node:path';

import extractRelativeMarkdownLinks from '../../../skill-validation/extract-relative-markdown-links.js';
import extractHeadings from '../../../skill-validation/extract-top-level-skill-headings.js';

function section(content, title) {
  return content.split(new RegExp('^## ' + title + '\\s*$', 'm'))[1]?.split(/^## /m)[0] ?? '';
}

function guideLinks(markdown) {
  return extractRelativeMarkdownLinks(markdown)
    .filter((link) => /^\.\/guides\/[a-z0-9-]+\.md$/.test(link))
    .map((link) => link.slice(2));
}

function typeGuides(table) {
  const [header, separator, ...rows] = table.trim().split('\n');
  if (
    !/^\|\s*Type\s*\|\s*Choose for\s*\|\s*Primary guide\s*\|$/.test(header) ||
    !/^\|(?:\s*:?-{3,}:?\s*\|){3}$/.test(separator)
  )
    throw new Error('Use the Types table from the advisor template.');
  const ids = new Set();
  const files = new Set();
  for (const row of rows) {
    const cells = row
      .trim()
      .split('|')
      .map((cell) => cell.trim());
    const id = cells[1]?.match(/^`([a-z0-9]+(?:-[a-z0-9]+)*)`$/)?.[1];
    const links = guideLinks(cells[3] ?? '');
    if (
      cells.length !== 5 ||
      !id ||
      ids.has(id) ||
      !cells[2] ||
      links.length !== 1 ||
      files.has(links[0])
    )
      throw new Error(
        'Each Types row needs a unique type ID, a selection rule and a distinct primary guide link.',
      );
    ids.add(id);
    files.add(links[0]);
  }
  if (files.size < 2) throw new Error('Types must link at least two primary guides.');
  return [...files];
}

// check advisor routing and adoption independently of the build configuration.
export default function advisorGuide(content, skillId) {
  const workflow = section(content, 'Workflow');
  const files = guideLinks(workflow);
  const sections = extractHeadings(content);
  const adoption = sections.includes('## Adopt the guide');
  const update = sections.includes('## Update the guide');
  const local = workflow.match(/`contributing\/([a-z0-9-]+\.md)`/)?.[1];
  if (sections.includes('## Types')) {
    if (files.length || adoption || update || local)
      throw new Error('Use Types without a single Workflow guide or contributor guide adoption.');
    if (!workflow.includes('](#types)'))
      throw new Error('Workflow must direct readers to the Types table.');
    return { files: typeGuides(section(content, 'Types')), adoption: false };
  }
  const file = 'guides/' + skillId.replace(/-advisor$/, '') + '.md';
  if (files.length !== 1 || files[0] !== file)
    throw new Error('Workflow must link one bundled guide at ./' + file + '.');
  if (
    adoption !== update ||
    adoption !== Boolean(local) ||
    (local && local !== path.basename(file))
  ) {
    throw new Error(
      'Keep Adopt the guide and Update the guide together with a matching contributing/<subject>.md path, or omit all three.',
    );
  }
  if (adoption) {
    const filename = path.basename(file);
    const artifact = 'portable/' + filename;
    const instructions = section(content, 'Adopt the guide');
    if (!instructions.includes('`' + artifact + '`'))
      throw new Error('Adopt the guide must use ' + artifact + '.');
    // a single-guide advisor must load the same guide it offers to seed and refresh.
    for (const text of [workflow, instructions, section(content, 'Update the guide')]) {
      for (const [, folder, name] of text.matchAll(/`(contributing|portable)\/([^`\n]+\.md)`/g)) {
        if (name !== filename)
          throw new Error(
            'Expected ' + folder + '/' + filename + ', found ' + folder + '/' + name + '.',
          );
      }
    }
  }
  return { files, adoption };
}
