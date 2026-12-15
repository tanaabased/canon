import path from 'node:path';

import extractRelativeMarkdownLinks from './extract-relative-markdown-links.js';
import extractHeadings from './extract-top-level-skill-headings.js';

// Both skill validation and the Canon build need to identify the same guide.
export default function advisorGuide(content) {
  const workflow = content.split(/^## Workflow\s*$/m)[1]?.split(/^## /m)[0] ?? '';
  const guides = extractRelativeMarkdownLinks(workflow).filter((link) =>
    /^\.\/guides\/[a-z0-9-]+\.md$/.test(link),
  );
  if (guides.length !== 1)
    throw new Error('Workflow must link one bundled guide at ./guides/<subject>.md.');
  const file = guides[0].slice(2);
  const sections = extractHeadings(content);
  const adoption = sections.includes('## Adopt the guide');
  const update = sections.includes('## Update the guide');
  const local = workflow.match(/`contributors\/([a-z0-9-]+\.md)`/)?.[1];
  if (
    adoption !== update ||
    adoption !== Boolean(local) ||
    (local && local !== path.basename(file))
  ) {
    throw new Error(
      'Keep Adopt the guide and Update the guide together with a matching contributors/<subject>.md path, or omit all three.',
    );
  }
  if (adoption) {
    const artifact = 'portable/' + path.basename(file);
    const instructions = content.split(/^## Adopt the guide\s*$/m)[1]?.split(/^## /m)[0] ?? '';
    if (!instructions.includes('`' + artifact + '`'))
      throw new Error('Adopt the guide must use ' + artifact + '.');
  }
  return { file, adoption };
}
