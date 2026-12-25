const KEBAB_CASE_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * checks the canonical lowercase kebab-case identifier shape.
 *
 * @param {string} value candidate identifier.
 * @returns {boolean} whether the value is valid.
 */
export default function isKebabCaseId(value) {
  return KEBAB_CASE_ID_PATTERN.test(String(value ?? '').trim());
}
