# Project Migrator cards

These reports use a fictional library. Each example is a separate chat response. Use the same check IDs from preview through verification. Count checks separately from the edits that satisfy them.

## Preview

> ## 🧭 MIGRATION PREVIEW
>
> **acme/paths** · `8c1de45` · Testing only · No changes made
>
> - **Changes** · 2
> - **Verification checks** · 5
> - **Decisions required** · 1
>
> Move the spec and update its runner together. The current glob would silently skip the moved test.
>
> | Group              | Proposed | To verify |   N/A |
> | ------------------ | -------: | --------: | ----: |
> | Testing            |        2 |         1 |     3 |
> | Final verification |        0 |         4 |     0 |
> | **Total**          |    **2** |     **5** | **3** |
>
> CI configuration and hosted settings are outside scope.

> ## 🧪 05 · TESTING
>
> | Check              | Applies | Status       | Plan or evidence                                                              |
> | ------------------ | ------- | ------------ | ----------------------------------------------------------------------------- |
> | E1 Unit tests      | Yes     | 🔧 Proposed  | Move `test/parse.spec.ts` beside `parse.ts` and update its import.            |
> | E2 Component tests | No      | ➖ N/A       | One pure function with no integration boundary.                               |
> | E3 Shared support  | No      | ➖ N/A       | No shared fixtures or harnesses.                                              |
> | E4 Discovery       | Yes     | 🔧 Proposed  | Change the Mocha glob in `package.json` from `test/*.spec.ts` to `*.spec.ts`. |
> | E5 Examples        | No      | ➖ N/A       | No example suite or worked examples.                                          |
> | E6 Full run        | Yes     | 🔎 To verify | Rerun `bun run test`. All 12 cases passed at `8c1de45`.                       |
>
> **Project and naming checks**
>
> | Inventory                                 |  Checked | Result                                      |
> | ----------------------------------------- | -------: | ------------------------------------------- |
> | Organization · Keep related work together |   1 spec | Move the detached spec with E1.             |
> | Styles · Unit test                        |   1 name | `parse.spec.ts` matches `parse.ts`.         |
> | Styles · Package script                   |   1 name | Keep `test` and change only its glob.       |
> | Styles · Test description                 | 12 cases | All 12 descriptions follow the casing rule. |

> ## 🧹 10 · FINAL VERIFICATION
>
> | Check              | Applies | Status       | Plan or evidence                                      |
> | ------------------ | ------- | ------------ | ----------------------------------------------------- |
> | F1 Legacy material | Yes     | 🔎 To verify | Search for stale references to the old path and glob. |
> | F2 Preservation    | Yes     | 🔎 To verify | Compare the same 12 case names after the move.        |
> | F3 Review          | Yes     | 🔎 To verify | Recheck placement and discovery together.             |
> | F4 Repeat preview  | Yes     | 🔎 To verify | Confirm no required changes remain.                   |

> ## 📋 NEXT STEPS
>
> Approve the spec move and runner edit together. No dependency or guide setup is needed.

## Results

> ## 🧭 MIGRATION RESULTS
>
> **acme/paths** · `8c1de45` plus local edits · Testing only · ✅ Complete
>
> Moved `test/parse.spec.ts` to `parse.spec.ts` and updated the runner. All 12 original cases passed before and after. The fast unit suite still runs together.
>
> | Group              | Verified |   N/A |
> | ------------------ | -------: | ----: |
> | Testing            |        3 |     3 |
> | Final verification |        4 |     0 |
> | **Total**          |    **7** | **3** |
>
> Verification was local. CI configuration and hosted settings were outside scope.

> ## 🧪 05 · TESTING
>
> | Check              | Applies | Status      | Evidence                                            |
> | ------------------ | ------- | ----------- | --------------------------------------------------- |
> | E1 Unit tests      | Yes     | ✅ Verified | `parse.spec.ts` imports its neighbor `./parse.ts`.  |
> | E2 Component tests | No      | ➖ N/A      | No integration boundary.                            |
> | E3 Shared support  | No      | ➖ N/A      | No shared support to retain.                        |
> | E4 Discovery       | Yes     | ✅ Verified | The new `*.spec.ts` glob found the moved spec once. |
> | E5 Examples        | No      | ➖ N/A      | No examples to migrate.                             |
> | E6 Full run        | Yes     | ✅ Verified | `bun run test` passed all 12 cases.                 |

> ## 🧹 10 · FINAL VERIFICATION
>
> | Check              | Applies | Status      | Evidence                                                           |
> | ------------------ | ------- | ----------- | ------------------------------------------------------------------ |
> | F1 Legacy material | Yes     | ✅ Verified | No references to `test/parse.spec.ts` or the old glob remain.      |
> | F2 Preservation    | Yes     | ✅ Verified | All case names match the baseline. The public export is unchanged. |
> | F3 Review          | Yes     | ✅ Verified | Project Review found no remaining placement or discovery gaps.     |
> | F4 Repeat preview  | Yes     | ✅ Verified | No further testing changes proposed.                               |

## Compact verification

> ## 🔎 MIGRATION VERIFICATION
>
> **acme/paths** · `b123fed` · Testing only · Read-only
>
> Seven checks verified and three inapplicable. The committed runner discovered the same 12 cases. No outstanding work in scope.

## Partial result

When the caller requests a compact report, keep unresolved items and their owners visible.

> ## 🧭 MIGRATION RESULTS
>
> **acme/paths** · `8c1de45` plus local edits · Testing only
>
> The spec moved before a concurrent edit interrupted the runner update. One check verified, three inapplicable, four need work and two are blocked.

> ## ⚠️ MIGRATION INCOMPLETE
>
> | Check              | Status        | Evidence and next step                                                                       |
> | ------------------ | ------------- | -------------------------------------------------------------------------------------------- |
> | E4 Discovery       | 🔧 Needs work | `package.json` still selects `test/*.spec.ts`. Ask the maintainer to include the moved spec. |
> | E6 Full run        | ⚠️ Blocked    | The runner found no tests. Rerun after correcting the glob.                                  |
> | F1 Legacy material | 🔧 Needs work | The old glob still targets the retired directory.                                            |
> | F2 Preservation    | ⚠️ Blocked    | Compare discovered cases with the 12 original names.                                         |
> | F3 Review          | 🔧 Needs work | Project Review confirmed the discovery gap. Recheck after the runner edit.                   |
> | F4 Repeat preview  | 🔧 Needs work | The preview still proposes the runner edit. Leave the completed move alone.                  |

## Failure

> ## ❌ MIGRATION FAILED
>
> **acme/paths** · `8c1de45` · Testing only
>
> - **What happened** · The checkout rejected the first move. Readback found `test/parse.spec.ts` unchanged and no destination file.
> - **Effect** · The runner is unchanged. No migration checks passed on a new layout.
> - **Next step** · Confirm a writable checkout and refresh the preview before retrying.
