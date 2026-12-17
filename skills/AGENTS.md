# Canon skill contributions

Use [Choose a skill type](../guides/skill-authoring.md) and the [Skills standard](../standards/skills.md) for new and migrated skills. Keep the [previous format](../old/standards/skill-standard.md) for skills awaiting migration.

- Canon uses publisher and namespace `tanaab` in a `codex-plugin` layout. Follow [Write a guided template](../guides/docs-template-authoring.md) for template sources and the [Skills standard](../standards/skills.md#guided-template-processing) to decide when a skill needs the [shared processing procedure](../templates/template-processing.md.txt).
- Follow [Packaging](../guides/skill-packaging.md) to mirror guide resources and commands, configure `build.config.js` and generate portable copies. Keep Leia scenarios under the repository's `examples/`.
- Check a migrated skill that bundles guides with `bun run check:guides skills/<folder>` in a trusted Canon checkout. This repository check loads the skill's build configuration.
- Validate from the root with `bun run check:skills --skill-dir skills/<folder>`. Track new files and links before pushing. Check the [PR release rehearsal](../CONTRIBUTING.md#validation) for broken links, missing assets and packaged command failures.
