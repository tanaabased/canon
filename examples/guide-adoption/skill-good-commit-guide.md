# Adopt a commit guide once

A small project keeps contributor docs under `docs/`. Its first shared procedure is [Write a commit subject](../../guides/work-commit-subject.md). A human preparing a commit and an agent preparing the same commit should find the same file.

## Before

`CONTRIBUTING.md` has a **Guides** heading followed by “Follow the instructions in this document and the examples in similar files nearby.” In `AGENTS.md`, **Making changes** contains only the fallback below. Both documents already describe how to run tests.

## After

With approval, install the portable `commit-message.md` from Commit Message Advisor at `docs/contributing/commit-message.md`. Keep its management header. Change only the two inventories.

### CONTRIBUTING.md

```md
## Guides

Find your task or files below and follow the linked guide. Paths are relative to this document.

| Concern         | Category | Applies to      | Guide                                                                                                                                                                                                 |
| --------------- | -------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Commit subjects | Work     | Commit messages | [docs/contributing/commit-message.md](./docs/contributing/commit-message.md) <!-- https://github.com/tanaabased/canon/blob/b3b6d829613c22d893111dbf06f4aa33053e03e9/guides/work-commit-subject.md --> |

If there’s no guide for your change, check the repository’s instructions and follow the examples in similar files nearby.
```

### AGENTS.md

```md
## Making changes

Contributor guides live in `docs/contributing/`.

- Before writing a commit subject, read [Write a commit subject](./docs/contributing/commit-message.md).

If no guide covers the change, follow the repository's written instructions. Where they leave a choice open, match the conventions in nearby files that serve the same purpose.
```

Follow both links. They should open the same local guide. Use the revision that supplied your copy in the source comment. On refresh, update that comment in place and keep one entry per inventory.
