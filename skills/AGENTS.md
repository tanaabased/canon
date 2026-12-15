# Canon skill contributions

Use [Write a skill](../guides/skill-authoring.md) and the [Skills standard](../standards/skills.md) for new and migrated skills. Keep the [previous format](../old/standards/skill-standard.md) for skills awaiting migration.

- Canon uses publisher and namespace `tanaab` in a `codex-plugin` layout. Follow [Write a guided template](../guides/docs-template-authoring.md) for template sources and the [Skills standard](../standards/skills.md#guided-template-processing) for their use.
- Track relative symlinks at the paths the skill uses. Link the reviewed guide from root `guides/` as `guides/<subject>.md`. Put lookup material in `references/` and supplementary examples in `examples/`. Link type artwork from root `assets/` as `assets/icon-small.svg` and the shared PNG as `assets/icon-large.png`. Keep Leia scenarios under the repository's `examples/`.
- Mirror the relative paths a guide uses inside its skill. Explicitly symlink the resources it needs. Follow [Packaging](../guides/skill-authoring.md#packaging) for `build.config.js` and generated portable copies. Check a migrated advisor with `bun run check:guides skills/<folder>`.
- Validate from the root with `bun skills/skill-advisor/scripts/validate-skill.js --skill-dir skills/<folder> --container codex-plugin`. Track new files and links before pushing. Check the [PR release rehearsal](../DEVELOPMENT.md#validation) for broken links, missing assets and packaged command failures.
