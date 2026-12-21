# Canon 0.20 rollout

Canon 0.20 moves existing guidance into a form that a person can use from a repository clone and an agent can use through a skill. This proposal scopes the betas for [Canon #144](https://github.com/tanaabased/canon/issues/144). The [skill migration design](./skill-model-and-migration.md) describes how the pieces fit together.

## 0.20.0-beta.1 — Ready to pilot

Complete all nine [standards](../standards/): Agents, CI, Coding, Documentation, Releases, Reviews, Skills, Testing, and Work. For each domain, a reader should be able to identify the choices Tanaab makes, where they apply, and which guides carry them out. Reconcile the existing decisions in [the archive](../old/standards/) before marking each standard `complete`.

Choose the guides and skills by walking through ordinary changes on the critical repositories. Canon and Agent System are useful first pilots. Add a product repository such as devtool to check whether the same guidance works outside plugin maintenance. Confirm the critical repo list before judging coverage. Aim for a usable path on most of that list.

| Pilot work                     | Skills and upstream guidance                                                                                                                                                                                                                              |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Adopt a guide in a repository  | Add advisors for writing `AGENTS.md` and `CONTRIBUTING.md`. Finish the two corresponding guide stubs. Exercise both with Changelog Advisor and its existing guide. A contributor should be able to find and use the seeded guide from either entry point. |
| Maintain project documentation | Include README Advisor and its README guide. Check that a human can make the same edit using the guide alone.                                                                                                                                             |
| Plan and track work            | Keep Project Author, Milestone Author and Task Author usable. Exercise issue creation, normalization, decomposition and dependencies.                                                                                                                     |
| Change code and test it        | Pair Function Advisor with Unit Test Advisor or Module Advisor with Component Test Advisor. Add tooling or Leia guidance where a pilot change needs it.                                                                                                   |
| Maintain an action or workflow | Include GitHub Action Advisor for changes to an action itself. Use GitHub Workflow Advisor and the pull-request checks guide for the workflow that runs tests. Exercise both sides on a representative change.                                            |
| Package and release a change   | Include Codex Plugin Advisor, Release Author, and the guides for the plugin and its release workflow. Retain Cloud Reader Format Probe to check what the packaged skill can actually read.                                                                |

Start each guide from its archived counterpart where one exists. Promote a stub from [todo](../todo/) into [guides](../guides/) when it is ready for review. A beta advisor ships with a reviewed, complete guide. Operations can use the relevant guides while keeping their execution steps in the skill. Prefer Agent System for supported work and preserve a usable path for contributors working without it.

Beta 1 is ready when the standards are accepted and the proposed pilot changes can run against the beta package. Check one advisor from first use through adoption, then make a second edit from the seeded guide. Check packaged guide access in Codex and OpenClaw. Vue Advisor, VitePress Docs Advisor, and most review skills can keep their existing behavior during this pilot.

## 0.20.0-beta.2 — Use it on real changes

Use the beta on ordinary work in the selected repositories. Record where someone had to supply missing guidance, correct an agent, or recover a convention from an archived file. Fix those gaps first. Include a repository with its own contributor guidance so that adoption and a requested refresh both exercise local decisions.

## 0.20.0 — Reach parity

Compare the remaining shipped skills and their guidance with the pre-migration versions. For each, account for where its behavior lives or why it was retired. Use another beta if that comparison or the pilots uncover a material gap. Ship stable when critical repositories can use the new model and the release accounts for existing behavior. New guide ideas can stay in `todo/` for later releases.
