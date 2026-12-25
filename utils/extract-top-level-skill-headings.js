/**
 * read section order without treating author notes or examples as sections.
 *
 * @param {string} content skill MARKDOWN or template content.
 * @returns {string[]} normalized title and level-two headings.
 */
export default function extractTopLevelSkillHeadings(content) {
  const headings = [];
  let fence = '';
  let comment = false;
  const body = content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  for (const line of body.split('\n')) {
    const trimmed = line.trim();
    if (fence) {
      if (trimmed.startsWith(fence) && trimmed === fence[0].repeat(trimmed.length)) fence = '';
      continue;
    }
    if (comment || trimmed.startsWith('<!--')) {
      comment = !trimmed.includes('-->');
      continue;
    }
    fence = trimmed.match(/^`{3,}|^~{3,}/)?.[0] ?? '';
    if (/^#{1,2}\s+\S/.test(line)) headings.push(line.startsWith('# ') ? '# ' : trimmed);
  }
  return headings;
}
