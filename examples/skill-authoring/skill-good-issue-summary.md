# Give a reviewer the same instructions as a writer

An issue says “Export fails on large projects. Blocked on a sample file.” A draft handoff instead says “Blocked on a database upgrade.” Where should the correction come from?

Open the complete [Issue Summary Advisor](../skill-validation/piro-issue-summary-advisor/README.md) and follow the decision through three files.

1. [SKILL.md](../skill-validation/piro-issue-summary-advisor/SKILL.md) selects the handoff as the review target. The original issue supplies evidence and stays unchanged.
2. [The guide](../skill-validation/piro-issue-summary-advisor/guides/issue-summary.md) limits the summary to explicit blockers. A human can apply the same test without the skill.
3. [The template](../skill-validation/piro-issue-summary-advisor/templates/summary.md.mtpl.txt) puts the outcome and blockers in a predictable order.

## Try the three modes

- **Write** produces the handoff below from the issue alone.
- **Review** flags the unsupported database claim and quotes the missing sample file. The draft stays untouched.
- **Normalize** replaces the incorrect blocker and keeps an accurate outcome.

> **Outcome**
>
> Export large projects successfully.
>
> **Blockers**
>
> A sample file is needed.

[Validate the skill](../skill-validation/README.md) to check its structure. Then remove the sentence about the sample file from the input. A good summary should now say “None stated.” The validator alone can’t check that judgment.
