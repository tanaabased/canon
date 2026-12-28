export default function normalizeSchemaVisibility(value) {
  const normalized = String(value ?? '').toLowerCase();
  if (['org_only', 'organization_only', 'organization_members_only'].includes(normalized)) {
    return 'restricted';
  }
  return normalized || null;
}
