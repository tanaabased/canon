# Project migration checklist

Use the [project review checklist](./project-review.md) for groups 01–09. Translate the current findings and evidence into migration actions. A single correction can satisfy several checks.

Use one row per check and target. In **Applies**, use Yes, No or Unknown. A missing file alone never answers this question. Record the best available proof, such as a file and heading, discovered case names, the installed artifact or a run at the target revision.

| Status        | When to use it                                                                                  |
| ------------- | ----------------------------------------------------------------------------------------------- |
| ✅ Verified   | Evidence satisfies the criterion. Say what was already correct or changed.                      |
| 🔧 Proposed   | Preview only. Name the gap, exact change and expected proof.                                    |
| 🔎 To verify  | Preview only. Name the check to run after the proposed changes and what would count as success. |
| 🔧 Needs work | A confirmed gap remains after migration or during verification.                                 |
| ➖ N/A        | The project lacks the relevant capability. Explain why.                                         |
| 🟦 Exception  | An accepted local decision applies. Cite its source and scope.                                  |
| ⚠️ Blocked    | Applicability, permission, an owner or required evidence is missing. Say what would resolve it. |

List out-of-scope work separately. Optional setup is a choice. A declined optional offer does not fail the migration. A required but declined change remains visible. Count each row once. Unknown applicability always blocks a claim of completion.

**Applying corrections**

- **O3.** For layout-only work, report extractions separately. When authorized, extract one decision at a time, keep its export internal and move its focused tests with it. Run unit and affected integration checks. Recheck the wrapper, ownership and naming before another extraction.
- **O5–O8.** Resolve collisions before moving files. After each batch, rebuild affected naming rows from the current tree. Match old locations to new ones, explain additions, splits and removals, then check callers and old paths. Equal totals can hide a lost item and a duplicate. Carry unresolved items forward even when their paths change.
- **D2.** Preview each companion’s old and new paths, including component companions. Move existing companions with their links and package references. Check for collisions first, preserve required public paths and verify links and anchors under D8.
- **D3 and G1–G6.** Offer the security starter once when missing. Follow each owner's guide adoption and refresh rules. Preserve reporting instructions and local edits. Verify replacements before removing duplicates.
- **T2–T5 · `lintkit`.** Adopt both presets for every project, including projects without existing checks. Configure them once at the owning root or inherit them from the workspace. Use `$tanaab-typescript-module-advisor` for compatible versions, scripts and starters. Update development dependencies and the lockfile. If a toolchain is incompatible, keep it working and report the upgrade needed to finish T4.
  - Replace copied defaults. Preserve local rules, ignores, custom scripts and separate type checks. Remove dependencies only after checking other callers.
  - Compare file coverage and effective settings before and after the switch. Run lint, formatting and applicable type checks.
- **T4 and E1–E4.** Compare effective rules for a moved spec and its production neighbor. Check that local test instructions still reach the spec. Preserve production restrictions. Compare case identities and multiplicity per runner, including platform variants.
- **T6 · `clikit`.** Decide per entrypoint. Record the owner and proposed scope in the preview.
  - Migrate standalone JavaScript and TypeScript commands with hand-written option handling to `@tanaab/clikit`, including small scripts. Adapt the native starters for equivalent Bash or PowerShell commands. Preserve required runtimes.
  - Keep existing frameworks in charge of registration, parsing, help and execution. Use `clikit` only for human output the project controls, where useful. For example, migrate Agent System’s standalone Codex CLI fully. Keep its OpenClaw subcommands registered with OpenClaw.
  - If ownership is mixed or unclear, show the boundary and ask the operator which parts to migrate. Pause just that entrypoint and continue the others.
  - Test existing callers, flags, environment overrides, forwarded arguments, output streams and exit codes. Verify that help skips the handler. Test write controls with a fake target. Newly accepted inputs such as `--no-check` must never turn a rejected invocation into a write.
  - Treat full help as the reference. For published manuals of commands defined with `clikit`, use `renderMarkdown` from `@tanaab/clikit/docs` with the same command definitions. Check the result against installed help and update affected examples and links. Keep host documentation on its existing generation path.
- **E5.** Map each original scenario to its reader task and resulting paths. For each distinct failure, identify the surviving check, record an explicitly approved retirement and its reason, or flag an open gap. Recheck scope and readability separately for every resulting README. Compare the hardest original block with its replacement. If readers still have to decipher the harness, return it to Leia Advisor. Show representative before and after commands. Unread scenarios, open gaps and unverified replacements leave E5 open.
- **E6 and C3–C5.** Run discovery against the resulting layout. Check label collisions across directories and workflows. Compare the combined selection with the full suite by behavior, file and platform. Keep full runs until hosted results confirm coverage. Run mutating scenarios only in authorized isolation.
- **P1–P5 and R3.** Rebuild affected artifacts, exercise them as an isolated consumer and run applicable release rehearsals when authorized. Never publish to verify a migration.

## 🧹 10 · Final verification

Use the latest scoped Project Review results for F3. Recheck only where the evidence changed or is incomplete.

| Check              | Where it applies and what to verify                                                                                                    |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| F1 Legacy material | Search old paths, references and callers again. Account for remaining duplicates, compatibility paths and project-specific exceptions. |
| F2 Preservation    | Compare the baseline with the actual result. Verify useful local edits, public behavior, coverage and ownership survived.              |
| F3 Review          | Reconcile applicable findings and gaps across groups. Recheck dependent files and missing targets. Identify any unverified outcomes.   |
| F4 Repeat preview  | Recompute required changes from the current state. Completion requires no remaining required changes or unverified criteria.           |
