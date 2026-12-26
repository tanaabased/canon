import valueEnabled from './value-enabled.js';

/**
 * reads one environment key without treating an inherited property as present.
 * missing keys use the fallback; present empty values delegate fallback handling
 * to the shared value parser.
 *
 * @param {object | null | undefined} env environment-like object to read from.
 * @param {string} key own-property key to inspect.
 * @param {boolean} [fallback=false] value used when the key is absent or present but blank.
 * @returns {boolean} parsed enablement state.
 */
export default function booleanFromEnv(env, key, fallback = false) {
  if (!env || !Object.hasOwn(env, key)) {
    return Boolean(fallback);
  }

  return valueEnabled(env[key], fallback);
}
