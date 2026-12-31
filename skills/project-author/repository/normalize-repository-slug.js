/**
 * validates and normalizes one explicit GITHUB repository slug.
 *
 * @param {string} value raw `OWNER/REPO` slug.
 * @returns {string} trimmed explicit slug.
 * @throws {Error} when the slug is missing or has an unsupported shape.
 */
export default function normalizeRepositorySlug(value) {
  const slug = String(value ?? '').trim();
  if (
    slug.split('/').some((part) => ['.', '..'].includes(part)) ||
    !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(slug)
  ) {
    throw new Error('Repository must use explicit OWNER/REPO form.');
  }

  return slug;
}
