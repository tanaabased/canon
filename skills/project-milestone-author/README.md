# Project Milestone Author

Inspect one GitHub milestone or preview and apply changes to its details or selected issues. The installed skill needs Bun, an authenticated GitHub CLI and access to the target repository. Writing requires permission to change the milestone or issue assignments.

## Usage

In Codex or OpenClaw, give the repository and milestone number or URL. For a new milestone, give the repository and describe the intended outcome.

```text
Use $tanaab-project-milestone-author to preview adding issues 8 and 12 to milestone 4 in acme/widgets.
```

Expect the current assignments and proposed changes, including any move that needs approval. A preview leaves GitHub unchanged. Changes to milestone details and issue assignments are handled separately.

See [supported modes](./SKILL.md#modes).
