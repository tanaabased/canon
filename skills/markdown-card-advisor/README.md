# Markdown Card Advisor

Give the advisor the facts and where the card will appear, or an existing card to check. It can draft a card, report problems or correct the presentation. To write one by hand, follow [Format a Markdown card](./guides/markdown-card.md).

## Usage

In Codex or OpenClaw, paste the card or point to a file in your project.

```text
Use $tanaab-markdown-card-advisor to review the status cards in reports.md for misleading outcomes and formatting problems.
```

Review leaves the file unchanged and explains which corrections the evidence supports.

See [supported modes](./SKILL.md#modes).

## From GitHub

Provide the cards and the facts behind them. The agent needs access to the guide and the source text to check the presentation.

```text
Read https://github.com/tanaabased/canon/blob/main/skills/markdown-card-advisor/SKILL.md and the linked files needed for this request.
If you can't read them, tell me what's missing.
Follow symlinks to their source files.
Review the attached cards against the supplied results. Report problems without changing the document.
```
