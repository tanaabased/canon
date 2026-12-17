# Task Author

Draft, open or normalize one GitHub issue using the repository's own form. Give the agent the repository or issue URL and the evidence you have. It needs read access to inspect the form and separate permission for each change. To file an issue yourself, follow [Create a GitHub issue](./guides/work-task-authoring.md).

## Usage

In Codex or OpenClaw, try a preview first.

```text
Use $tanaab-task-author to preview a bug in example/reports. Exporting three selected rows saves only two. All three should appear. This happens every time in version 2.1.
```

Expect a card with the proposed title, body and metadata. A preview leaves GitHub and the checkout unchanged. Ask to open the issue or supply an existing issue URL to normalize it.

The installed skill can also seed missing forms or offer to replace unmarked forms with managed copies. Decline to keep using your existing form. Refreshes of managed copies happen only on request. The chooser starter disables blank issues. Once copied, it belongs to the repository.

See [supported modes](./SKILL.md#modes).

## From GitHub

For a draft, the agent needs to read the skill, its linked resources and the repository's issue forms. If the repository is private, provide the form or grant read access.

```text
Read https://github.com/tanaabased/canon/blob/main/skills/task-author/SKILL.md and the linked files needed for this request.
If you can't read them, tell me what's missing.
Preview a request to export selected rows as CSV in example/reports. Today I have to delete the other rows by hand. Leave GitHub unchanged.
```
