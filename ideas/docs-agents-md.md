# Write a repository’s `AGENTS.md`

A guide and template could help maintainers scope instructions to a directory and its descendants. What belongs at the root, and when does a component need its own instructions?

Include a short pointer to the repository’s [documentation rules](../standards/documentation.md#how-much-to-document) and name the local entry points for users, contributors and agents. Identify where readers look up commands and settings, where worked examples live and which examples Leia runs.

Try the routing on three changes. An internal refactor should leave product docs alone. A new public command should have a first example and discoverable help. A rare setup that takes several steps should keep any essential warning inline and link to a walkthrough in the owning component’s `examples/`. A person should be able to follow it whether or not Leia runs it.

For repositories with contributor guides, reuse the [Making changes section](../templates/agents-guides.md.mtpl.txt) with `{% include agents-guides.md.mtpl.txt %}`. Test both an applicable guide and a task with no matching guide.
