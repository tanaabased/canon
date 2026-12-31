# Pull Request Labeler cards

These examples follow a fictional export PR. Each pair is a separate report.

> ## 🎚️ SELECTION ASSESSMENT
>
> **Preview · #42 · `19c731a`** — Cross-area scope, moderate risk. Both API and app tests exercise date encoding. Unit tests and lint run independently.

> ## 🧪 TEST SELECTION
>
> | Group     | Label      | Select | Reason                          |
> | --------- | ---------- | ------ | ------------------------------- |
> | **API**   | `ci:api`   | Yes    | Checks the serialized date.     |
> | **App**   | `ci:app`   | Yes    | Reads the API response.         |
> | **Setup** | `ci:setup` | No     | Installs without reading dates. |
>
> **Proposed.** Create `ci:app` with color `E8EFF5`. Remove `ci:discovery-done`, keep `ci:api`, add `ci:app` and restore the marker. Nothing changed.

> ## 🎚️ SELECTION ASSESSMENT
>
> **Select · #42 · `19c731a`** — Cross-area scope, moderate risk. Both consumers depend on the encoding. Unit tests and lint passed.

> ## 🧪 TEST SELECTION
>
> | Group     | Label      | Selected | Reason                 |
> | --------- | ---------- | -------- | ---------------------- |
> | **API**   | `ci:api`   | Yes      | Checks serialization.  |
> | **App**   | `ci:app`   | Yes      | Checks the round trip. |
> | **Setup** | `ci:setup` | No       | Independent installer. |
>
> **Partial.** Created `ci:app` with color `E8EFF5` and confirmed both groups and the restored marker. The app job hasn’t appeared. Verify the trigger and current run before relying on coverage.

> ## 🎚️ SELECTION ASSESSMENT
>
> **Select · #42 · `93da010`** — Isolated scope, low risk. Only a changelog typo remains after the code changes moved to another PR. Unit tests and lint still apply.

> ## 🧪 TEST SELECTION
>
> **Verified skip.** API, app and setup don’t consume the changelog. Confirmed removal of the marker and both previous groups. No new selective run expected.

> ## ❌ SELECTION UNAVAILABLE
>
> I couldn’t read #42. No labels changed. Restore read access and verify the current base and head before retrying.
