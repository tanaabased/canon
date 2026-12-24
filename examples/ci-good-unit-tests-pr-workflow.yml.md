# Unit test workflow

Use `.github/workflows/pr-unit-tests.yml` for direct tests that run after a frozen install. If a CLI reads the macOS Keychain, add macOS to the test matrix. Run the same suite on both platforms unless a narrower selection saves meaningful time or cost. Include bounded component tests here when they share the same gate.

```yaml
name: Unit Tests

on:
  pull_request:

permissions:
  contents: read

jobs:
  unit-tests:
    runs-on: ubuntu-26.04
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
