# Canon Skill Contributions

Follow the [Skill Standard](../old/standards/skill-standard.md) when creating or editing a skill.

- Link directly to files using skill-relative paths. When a skill directly references a shared file or directory, track a relative symlink at the path the skill uses. Use catalog names when handing off to another skill.
- Expose the advisor’s root guide at its existing skill-relative `references/<subject>.md` path. Mirror `guides/`, `old/guides/`, and `old/standards/` so links in bundled documents resolve. Link shared definitions, standards, and values at their matching paths under `definitions/`, `standards/`, and `values/`. Put reader-facing references and annotated starters in `references/`, exact inputs for commands and builds in `templates/`, and catalog icons in `assets/`. Keep runnable Leia scenarios in the repo’s `examples/` directory.
- When editing a skill starter, follow [Canon’s template placeholder style](../references/template-placeholders.md).
- In `build.config.js`, use `copy: []` when tracked skill-local files and symlinks supply every resource. For skills that need the full shared tree, declare `copy: ['definitions/**', 'guides/**', 'old/guides/**', 'references/**', 'standards/**', 'old/standards/**', 'templates/**', 'values/**']`. Add skill-relative `entrypoints` globs for commands under `scripts/`. For packaged command instructions, put `<!-- packaged-execution -->` in `SKILL.md`.
- Keep every resource the skill needs inside its directory in the extracted package. Check links inside bundled references and include assets required by commands.

Track new inputs with Git before pushing and check the [PR release rehearsal](../DEVELOPMENT.md#validation) for packaging errors.
