import { YAML } from 'bun';

/**
 * Parses YAML frontmatter used by canon skills.
 *
 * @param {string} content SKILL.md content.
 * @returns {object | null} Parsed frontmatter or null when absent or malformed.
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
