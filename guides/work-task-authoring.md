---
standard: work
owner: work
tags: [work, issues]
status: needs-review
version: null
---

# Create a GitHub issue

**STANDARD:** [Work](https://github.com/tanaabased/canon/blob/main/standards/work.md)

## Why

A clear issue gives the next person enough information to understand the problem and recognize a successful result.

## Rules

Open the issue in the GitHub repository that owns the work. Keep it focused on one outcome. Use the project's private reporting channel for security vulnerabilities. Remove secrets and personal information from screenshots and logs.

## Steps

1. Search the repository's **Issues** for the same request. If one exists, add any new evidence there.
2. Select **New issue** and choose the closest form. Use **Bug report** for unexpected behavior, **Feature request** for a capability you'd like, or **Task** for other work. Follow any more specific choices the repository offers.
3. Give the issue a short title and follow the prompts. If there's no form, describe the problem, the result you want, and any evidence or constraints.
4. If you see **Suggested work size** or **Suggested complexity**, share your estimate or leave it blank. These answers help maintainers assess the work. They don't set the issue's tracking fields.
5. Review the text and submit the issue.

## Applies to

Use this guide when opening an issue on GitHub. You don't need Canon installed.

## Examples

**CSV export skips the last selected row**

- **What happened?** Selecting three rows exports only the first two.
- **What did you expect?** The CSV should contain all three selected rows.
- **How can we reproduce or investigate it?** In version 2.1, select rows 1–3 and choose **Export selected**. The same selection worked in 2.0.

## Verification

Open the submitted issue and check that the repository, title, and answers are correct. If you missed a detail, edit the issue or add a comment.
