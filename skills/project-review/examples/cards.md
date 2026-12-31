# Project Review cards

Each report uses a fictional checkout. The Package advisor illustrates a project-specific check of archive contents against the declared file list. Each blockquote is a separate card.

## Full review

> ## 🔎 PROJECT REVIEW
>
> **acme/export** · Improvements recommended. The CSV can silently reorder selected rows.
>
> - **Scope** · `export/` · source inspection and one local reproduction
> - **Selection** · GitHub Action, README and Changelog requested by name
> - **Advisors** · 3 selected, 3 completed
> - **Coverage** · 6 distinct files inspected
> - **Collective review** · Completed
>
> | Severity       | Findings |
> | -------------- | -------: |
> | ❌ Critical    |        1 |
> | ⚠️ Improvement |        2 |
> | ℹ️ Minor fix   |        1 |
> | **Total**      |    **4** |

> ## 🔎 INDIVIDUAL REVIEWS
>
> | Advisor            | Files | Result          | Findings |
> | ------------------ | ----: | --------------- | -------: |
> | 01 · GitHub Action |     4 | ⚠️ Improvements |        1 |
> | 02 · README        |     3 | ⚠️ Improvements |        1 |
> | 03 · Changelog     |     1 | ℹ️ Minor fix    |        1 |
>
> Two files were inspected by multiple advisors. The collective review identified one additional finding.

> ## 🔎 01 · GITHUB ACTION
>
> **Reviewed** · `action.yml`, `export.js`, `export.spec.js`, `README.md`
>
> ### ⚠️ A1 · The ordering test cannot detect incorrect sorting
>
> The test supplies rows in alphabetical order and expects alphabetical output. An implementation that sorts every export would still pass.
>
> - **Evidence** · `export.spec.js:18` supplies `A, B` and expects `A, B`.
> - **Impact** · A regression in row ordering can reach production undetected.
> - **Recommendation** · Supply `B, A` and assert that the original sequence survives.
> - **Verification** · Confirm the revised test fails against the current implementation and passes after X1.
>
> **Otherwise** · Action metadata, input declarations and runtime configuration are consistent.

> ## 🔎 02 · README
>
> **Reviewed** · `README.md`, `docs/cli.md`, `action.yml`
>
> ### ⚠️ R1 · The configuration example links to a missing page
>
> - **Evidence** · `README.md:34` links to `docs/options.md`, which no longer exists.
> - **Impact** · Readers cannot reach the complete list of supported options from the example.
> - **Recommendation** · Change the destination to `docs/cli.md#options`.
> - **Verification** · Open the corrected link from the rendered README.
>
> **Otherwise** · The action layout, badges and input descriptions follow the applicable guidance.

> ## 🔎 03 · CHANGELOG
>
> **Reviewed** · `CHANGELOG.md`
>
> ### ℹ️ L1 · Command name needs inline code formatting
>
> - **Evidence** · `CHANGELOG.md:6` renders export-rows as ordinary prose.
> - **Impact** · Command formatting is inconsistent with surrounding entries.
> - **Recommendation** · Wrap `export-rows` in backticks.
> - **Verification** · Confirm the command renders as inline code.
>
> **Otherwise** · The entries match the supplied changes, preserve release placeholders and contain no duplicates.

> ## 🔎 COLLECTIVE REVIEW
>
> | Concern      | Result                                                   |
> | ------------ | -------------------------------------------------------- |
> | Ownership    | ✅ The exporter owns row order.                          |
> | Consistency  | ❌ X1 · Documented behavior differs from implementation  |
> | Completeness | ✅ All selected rows reached the CSV.                    |
> | Cohesion     | ✅ The wrapper delegates CSV generation to the exporter. |
> | Simplicity   | X1 · Removing the sort avoids a new ordering option.     |
> | Verification | ⚠️ A1 · The sorted fixture hides the defect.             |
>
> ### ❌ X1 · Export silently changes the order of selected rows
>
> The README promises selection order. The implementation sorts the rows alphabetically before writing the CSV.
>
> - **Evidence** · `README.md:12` and `export.js:7`
> - **Reproduction** · A local export of `B, A` produced `A, B`.
> - **Impact** · Users matching exported rows to their original selection can associate the wrong records.
> - **Owner** · GitHub Action
> - **Recommendation** · Remove the sort from the exporter. Preserve the documented behavior.
> - **Verification** · Run the corrected test from A1 and repeat the export with unsorted input.
>
> ### ✅ Retained decisions
>
> - Keep input validation separate from CSV generation. They have different failure modes.
> - Keep the standalone CLI reference. Its detailed option descriptions would overwhelm the README.
> - Preserve the output-path and row-ordering tests. They protect different behavior.

> ## 📋 RECOMMENDATIONS
>
> **4 findings · 3 implementation steps**
>
> ### 1. Strengthen the ordering test
>
> - ⚠️ **A1** · Replace the alphabetical fixture with unsorted input and confirm the test exposes the defect.
>
> ### 2. Correct the export behavior
>
> - ❌ **X1** · Remove the unintended sort. Run the updated test and verify a representative CSV export.
>
> ### 3. Clean up documentation
>
> - ⚠️ **R1** · Repair the configuration link.
> - ℹ️ **L1** · Correct the changelog command formatting.
> - Verify both changes in rendered Markdown.
>
> **Dependencies** · Step 2 depends on step 1. Step 3 can proceed independently.
>
> **Completion** · Rerun the affected reviews and confirm all four findings are resolved.
>
> No repository changes were made.

## Ordinary review of test placement

> ## 🔎 PROJECT REVIEW
>
> **acme/paths** · ✅ 0 findings · ℹ️ 1 optional update
>
> **Scope** · Unit test placement · TypeScript Unit Test Advisor · 1 selected, 1 completed · 4 files inspected · source only

> ## 🔎 01 · TYPESCRIPT UNIT TEST
>
> **Reviewed** · `AGENTS.md`, `parse.ts`, `test/parse.spec.ts`, `package.json`
>
> ✅ The spec follows the current layout and matches the runner’s glob.
>
> - ℹ️ **Optional update** · Move the spec beside `parse.ts` so changes to the parser and its tests travel together. Update the local instructions, import and test glob together. Compare discovered cases before and after.

## Enforced review of the same placement

> ## 🔎 PROJECT REVIEW
>
> **acme/paths** · Enforced · ⚠️ 1 improvement · Adoption gap
>
> **Scope** · Unit test placement · TypeScript Unit Test Advisor · 1 selected, 1 completed · 4 files inspected · source only
>
> **05 · Testing** · 1 check needs work. The current glob still finds the spec.

> ## 🧪 05 · TESTING
>
> | Check         | Applies | Status        | Evidence                                                  |
> | ------------- | ------- | ------------- | --------------------------------------------------------- |
> | E1 Unit tests | Yes     | 🔧 Needs work | `test/parse.spec.ts` is separate from `parse.ts`. See U1. |

> ## 🔎 01 · TYPESCRIPT UNIT TEST
>
> **Reviewed** · `AGENTS.md`, `parse.ts`, `test/parse.spec.ts`, `package.json`
>
> ### ⚠️ U1 · Adopt colocated specs
>
> `AGENTS.md:7` directs specs to `test/`. Moving the spec alone would put it outside the `test/*.spec.ts` glob at `package.json:9`.

> ## 📋 RECOMMENDATIONS
>
> ### 1. Move the spec with its runner changes
>
> - ⚠️ **U1** · Confirm the instruction change. Move the spec to `parse.spec.ts`, correct the import and update the glob. Compare discovered cases before and after.
>
> No repository changes were made.

## Naming only

> ## 🔎 PROJECT REVIEW
>
> **acme/paths** · ℹ️ 1 minor fix · New configuration keys only
>
> - **Coverage** · 2 files inspected · source only · direct naming check · no advisors or collective review
> - **01 · Organization and naming** · O7 needs work. Of 3 keys, 1 matches, 1 differs and 1 uses a required spelling. None unchecked.

> ## 📁 01 · ORGANIZATION AND NAMING
>
> | Check     | Applies | Status        | Evidence                                                                                                  |
> | --------- | ------- | ------------- | --------------------------------------------------------------------------------------------------------- |
> | O7 Naming | Yes     | 🔧 Needs work | `config.yml` defines `cache-path` and `cacheMode`. GitHub owns `runs-on` in `.github/workflows/test.yml`. |
>
> ### ℹ️ N1 · Inconsistent project keys
>
> `config.yml:3` introduces `cacheMode` alongside kebab-case settings. Use `cache-mode` so readers can predict the spelling. The key has no published consumers.

> ## 📋 RECOMMENDATIONS
>
> ### 1. Align the new key
>
> - ℹ️ **N1** · Rename the key, check callers for the old spelling and leave GitHub’s key intact.
>
> No repository changes were made.

## Only the collective review finds a defect

> ## 🔎 PROJECT REVIEW
>
> **acme/reports** · ⚠️ 1 improvement · The published package omits the offline help page.
>
> - **Selection** · README and Package requested by name · 2 selected, 2 completed
> - **Coverage** · 4 distinct files · source and supplied archive inventory
> - **Collective review** · Compared the documented offline workflow with the shipped files.

> ## 🔎 INDIVIDUAL REVIEWS
>
> | Advisor      | Files                            | Result    | Findings |
> | ------------ | -------------------------------- | --------- | -------: |
> | 01 · README  | `README.md`, `docs/offline.md`   | ✅ Passed |        0 |
> | 02 · Package | `package.json`, `pack-list.json` | ✅ Passed |        0 |
>
> The README link opens in the checkout. The archive matches the declared file list.

> ## 🔎 COLLECTIVE REVIEW
>
> | Concern      | Result                                      |
> | ------------ | ------------------------------------------- |
> | Completeness | ⚠️ X1 · The link breaks after installation. |
> | Verification | X1 · The link check uses the checkout.      |
>
> ### ⚠️ X1 · Installed users lose offline help
>
> - **Evidence** · `README.md:24` directs installed users to `docs/offline.md`. The file list at `package.json:12` excludes it. The supplied `pack-list.json` contains the README alone under documentation.
> - **Impact** · Users working offline cannot reach the recovery instructions.
> - **Owner** · The package maintainer controls the file list.
> - **Recommendation** · Include the existing page in the package.
> - **Verification** · Open the link from the unpacked README without network access.

> ## 📋 RECOMMENDATIONS
>
> ### 1. Ship offline help
>
> - ⚠️ **X1** · Add the page to the file list and check its link in the next unpacked archive.
>
> No repository changes were made.

## One advisor, no findings

> ## 🔎 PROJECT REVIEW
>
> **acme/export** · No findings
>
> - **Selection** · Changelog requested by name · 1 advisor selected, 1 completed
> - **Coverage** · `CHANGELOG.md` checked against the supplied diff · individual review only
>
> ✅ **02 · Documentation** · D6 verified. Entries match the supplied changes, preserve release placeholders and follow the formatting conventions.

## Passing review with optional updates

> ## 🔎 PROJECT REVIEW
>
> **acme/export** · ✅ 0 findings · ℹ️ 2 optional updates
>
> - **Selection** · TypeScript Function Advisor · 1 selected, 1 completed
> - **Coverage** · 4 files inspected · source review only

> ## 🔎 01 · TYPESCRIPT FUNCTION
>
> **Reviewed** · `src/export.ts`, `Brewfile`, `.node-version`, `package.json`
>
> ✅ All applicable checks passed.
>
> - ℹ️ **Optional update** · `Brewfile` repeats `node@26`. Ask to derive the formula from `.node-version` so the next Node upgrade takes one edit. Keep the local ShellCheck entry.
> - ℹ️ **Optional update** · `package.json` lists separate ESLint and Prettier checks. Ask to add a single read-only `lint` script that runs both so contributors can verify the package in one command.

## Uncovered concern

> ## 🔎 PROJECT REVIEW INCOMPLETE
>
> **acme/export** · No advisor reviewed the requested tests.
>
> - **Selection** · Test coverage for lost rows in `export.spec.js`
> - **Coverage** · 0 advisors selected · 0 files assessed · no collective review

> ## ⚠️ COVERAGE GAPS
>
> | Concern    | Unchecked                                  | Reason                                               | Next step                     |
> | ---------- | ------------------------------------------ | ---------------------------------------------------- | ----------------------------- |
> | Unit tests | Whether `export.spec.js` catches lost rows | No advisor covers unit test quality in this catalog. | Consider a unit test advisor. |

## Partial coverage

> ## 🔎 PROJECT REVIEW INCOMPLETE
>
> **acme/export** · ⚠️ 1 improvement · Flag compatibility remains unverified.
>
> - **Selection** · README and TypeScript CLI requested by name
> - **Coverage** · 1 of 2 advisors ran · 3 files inspected · no collective review

> ## ⚠️ COVERAGE GAPS
>
> | Concern     | Unchecked                             | Reason                                      | Next step                                 |
> | ----------- | ------------------------------------- | ------------------------------------------- | ----------------------------------------- |
> | CLI options | Flag compatibility in `bin/export.js` | TypeScript CLI Advisor lacks a review mode. | Migrate the advisor and rerun its review. |

> ## 🔎 INDIVIDUAL REVIEWS
>
> | Advisor             | Files | Result          | Findings |
> | ------------------- | ----: | --------------- | -------: |
> | 01 · README         |     3 | ⚠️ Improvements |        1 |
> | 02 · TypeScript CLI |     — | ⚪ Unchecked    |        — |

> ## 🔎 01 · README
>
> **Reviewed** · `README.md`, `docs/cli.md`, `action.yml`
>
> ### ⚠️ R1 · Broken options link
>
> `README.md:34` points to a missing page. Readers can't reach the flag list. Link to `docs/cli.md#options` and open the corrected link in the rendered README.

> ## 📋 RECOMMENDATIONS
>
> ### 1. Restore the options link
>
> - ⚠️ **R1** · Correct the link and verify it opens the flag list. This can proceed independently of the missing CLI review.
>
> No repository changes were made.

## No matching advisors

> ## 🔎 PROJECT REVIEW INCOMPLETE
>
> **acme/export** · No advisor matched the requested filters.
>
> - **Selection** · Tags `cli` and `plugins` required together
> - **Coverage** · 0 advisors selected · 0 files assessed · no collective review

> ## ⚠️ COVERAGE GAPS
>
> | Concern     | Unchecked         | Reason                              | Next step                                       |
> | ----------- | ----------------- | ----------------------------------- | ----------------------------------------------- |
> | CLI plugins | `plugins/**/*.js` | No available advisor has both tags. | Confirm the tags or name an advisor explicitly. |

## Nothing applicable

> ## 🔎 PROJECT REVIEW
>
> **acme/site** · No applicable actions.
>
> - **Selection** · GitHub Action Advisor only · 1 selected · repository inventory
> - **Coverage** · No action metadata, local action calls or catalog entries found. No collective review.

## Unreadable target

> ## ❌ PROJECT REVIEW FAILED
>
> The requested `export/` directory isn't present in this checkout. No files were reviewed.
>
> **Next** · Confirm the directory and revision to inspect.
