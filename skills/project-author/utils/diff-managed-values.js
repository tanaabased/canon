function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function equalValues(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function comparable(value) {
  return value === undefined ? null : value;
}

/**
 * returns stable field-level drift for managed desired-state keys.
 * current-only keys are ignored so unmanaged remote state is preserved.
 *
 * @param {unknown} current normalized current state.
 * @param {unknown} desired normalized desired state.
 * @param {string} [pathPrefix] dot path used for recursive calls.
 * @returns {Array<{current: unknown, desired: unknown, path: string}>} sorted managed changes.
 */
export default function diffManagedValues(current, desired, pathPrefix = '') {
  if (equalValues(current, desired)) {
    return [];
  }

  const canCompareObject =
    isPlainObject(desired) && (isPlainObject(current) || current === null || current === undefined);
  if (canCompareObject) {
    return Object.keys(desired)
      .sort((left, right) => left.localeCompare(right))
      .flatMap((key) => {
        const nextPath = pathPrefix ? `${pathPrefix}.${key}` : key;
        return diffManagedValues(current?.[key], desired[key], nextPath);
      });
  }

  return [
    {
      current: comparable(current),
      desired: comparable(desired),
      path: pathPrefix || '<root>',
    },
  ];
}
