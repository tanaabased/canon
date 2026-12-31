import { YAML } from 'bun';

/**
 * parses YAML frontmatter used by CANON skills.
 *
 * @param {string} content SKILL.md content.
 * @returns {object | null} parsed frontmatter or null when absent or malformed.
 */
export default function parseSkillFrontmatter(content) {
  const match = String(content ?? '').match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;
  try {
    const value = YAML.parse(match[1]);
    return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}
