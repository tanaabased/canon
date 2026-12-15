# Skill files and host metadata

These fields document the legacy format. For new skills and migrations, use `tanaab-skill-advisor`. The current format uses type colors and action-led descriptions.

## Required Files

```text
skill-folder/
├── SKILL.md
├── agents/
│   └── openai.yaml
├── bin/           # optional, public human-facing commands
├── lib/           # optional, skill-specific libraries and orchestration
├── scripts/       # optional, internal agent- or machine-facing commands
├── utils/         # optional, independently testable units
├── test/          # optional, flat tests and test support owned by this skill
├── templates/     # optional, only when unique to this skill
├── assets/        # optional, only when unique to this skill
└── references/    # optional, only when unique to this skill
```

- In plugin-contained skill trees, `skill-folder/` is the unprefixed surface id while frontmatter `name` retains the configured public namespace.

- `[error]` `SKILL.md` must exist.
- `[error]` `agents/openai.yaml` must exist.
- `[warn]` Create optional resource directories only when the skill actually needs them.
- `[manual]` Write reader-facing documentation in `references/*.md`. For a starter the model adapts, use `<name>-example.<extension>.md`, as in `release-example.yml.md`. For Markdown or an extensionless dotfile, use a single `.md` suffix, as in `readme-example.md` or `prettierignore-example.md`. Give the destination path and fenced source. Explain when each consuming skill uses it, which behavior must survive adaptation, and which settings change. Use a longer outer fence for Markdown containing code blocks. Link to a concrete file. Reserve repository `examples/<scenario>/README.md` for runnable Leia scenarios.
- `[manual]` Keep exact-copy and machine-consumed inputs in `templates/` in their original format. Import runtime inputs into the consuming Bun command where practical. Keep catalog icons in `assets/`.
- `[manual]` When a skill reader needs the exact text of an unsupported file, append `.txt` to the skill-local symlink name. For example, `skills/task-author/templates/bug.yml.txt` points to `../../../templates/bug.yml`. Track both paths, link to the alias from `SKILL.md`, and tell the reader to drop the final `.txt` when copying the file. Check that the packaged alias is a regular file with the original bytes.
- `[manual]` Choose formats by consumer. Consult the [skill reader format findings](./skill-reader-formats.md) and probe unverified extensions in the intended reader before linking them as instructions.
- `[warn]` Do not add auxiliary repo-style docs inside a skill such as `README.md`, `CHANGELOG.md`, or installation guides unless a runtime requires them.

## Required OpenClaw Metadata

- `[error]` `metadata.openclaw` must be a mapping.
- `[error]` `metadata.openclaw.emoji` must be a nonempty skill-specific string.
- `[error]` `metadata.openclaw.homepage` must be a nonempty HTTPS URL.
- `[error]` Optional `metadata.openclaw.os` must be a list containing only `darwin`, `linux`, or `win32`.
- `[error]` Known lists beneath optional `metadata.openclaw.requires` must contain nonempty strings.
- `[manual]` Add OpenClaw dependency gates only for hard load-time requirements. Do not require Bun universally for prose-only skills.
- `[manual]` Preserve supported or custom OpenClaw fields that the canonical validator does not own.
- `[manual]` Keep OpenClaw skill metadata in `SKILL.md`, not `agents/openai.yaml`. Add a native OpenClaw plugin manifest only when the package also owns a native OpenClaw code-plugin surface.

## Required OpenAI Metadata

- `[error]` `agents/openai.yaml` must contain `interface.display_name`, `interface.short_description`, `interface.default_prompt`, and `interface.brand_color`.
- `[error]` `agents/openai.yaml` must contain `interface.icon_small` and `interface.icon_large`.
- `[error]` Under the default `tanaab` namespace, `interface.short_description` must start with `Tanaab-based`.
- `[error]` Under a custom public namespace, preserve product-oriented short-description prose without injecting the Tanaab description prefix.
- `[error]` `interface.icon_small` and `interface.icon_large` must point to existing relative skill asset paths.
- `[error]` `interface.default_prompt` should explicitly mention the skill by `$<machine-id>`.
- `[error]` Under the default `tanaab` namespace, `interface.brand_color` must equal `#00c88a`; under a custom namespace it must be a six-digit hexadecimal product brand color.
- `[error]` Optional `policy.allow_implicit_invocation` must be a boolean when present.
- `[error]` Optional `dependencies.tools` entries must declare at least `type` and `value` when present.
- `[warn]` `display_name` should be unprefixed by default unless the user explicitly wants `Tanaab` in the human-facing title.
- `[manual]` `short_description` should describe the skill outcome after any namespace-required description prefix.
- `[manual]` Use `policy.allow_implicit_invocation: false` only when a skill should require explicit `$<machine-id>` invocation.
- `[manual]` Use `dependencies.tools` only for real tool dependencies that improve execution, such as an MCP server the skill directly needs.
