---
standard: ci
owner: ci
tags: [ci, github-actions, workflows, checks]
status: needs-review
---

<!--
model-template: guide.md.mtpl.txt
model-template-partials: []
model-template-instructions: https://github.com/tanaabased/canon/blob/main/skills/render-model-template/SKILL.md#workflow
-->

# Design a pull request check

**STANDARD:** [CI](../standards/ci.md)

## Why

A reviewer needs to know which revision passed, which platforms ran and what a failing check means. A required check that disappears after a rename can block every pull request.

## Steps

1. Identify the result the merge rule depends on. Compare the check names in repository rules with the workflow's job names, including matrix values.
2. Choose the event and runners. Use a read-only checkout of the proposed change for ordinary pull request checks. Keep untrusted code away from publishing credentials.
3. Adapt the [lint](#lint) or [unit tests](#unit-tests) example to the project's commands. Run type checking separately when the package owns TypeScript. Use the existing build or examples gate for installed products.

## Rules

Trace filters and dependencies for a relevant change, an unrelated change and a failing prerequisite. Make sure a skipped job cannot hide a required failure.

## Examples

### Lint

Use `.github/workflows/pr-linter.yml` for the same source checks contributors run locally. A plugin can run lint without starting its host.

```yaml
name: Lint

on:
  pull_request:

permissions:
  contents: read

jobs:
  lint:
    runs-on: ubuntu-24.04
    steps:
      - name: Checkout code
        uses: actions/checkout@v7
      - name: Install Bun
        uses: tanaabased/actions/setup-bun@v1
      - name: Install dependencies
        run: bun install --frozen-lockfile --ignore-scripts
      - name: Run lint checks
        run: bun run lint
```

### Unit tests

Use `.github/workflows/pr-unit-tests.yml` for direct tests that run after a frozen install. For developer tooling that supports both Ubuntu and macOS, keep both results visible. A Linux-only service can use one runner. Include bounded component tests here when they share the same gate.

```yaml
name: Unit Tests

on:
  pull_request:

permissions:
  contents: read

jobs:
  unit-tests:
    name: ${{ matrix.os }}
    runs-on: ${{ matrix.os }}
    strategy:
      fail-fast: false
      matrix:
        os:
          - ubuntu-24.04
          - macos-26
    steps:
      - name: Checkout code
        uses: actions/checkout@v7
      - name: Install Bun
        uses: tanaabased/actions/setup-bun@v1
      - name: Install dependencies
        run: bun install --frozen-lockfile --ignore-scripts
      - name: Run unit tests
        run: bun run test
```

## Verification

Parse the workflow and run the selected commands from a clean install. Confirm the runner discovers the intended tests. On the pull request, check the revision, result and required name for each expected job. Report any platform or hosted behavior you could not verify.
