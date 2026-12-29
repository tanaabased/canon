# CANON NOTES

- REVIEW
  - docs
    - contributing advisor
      - source installation
      - normalize current contributing guide
      - seeded file guidance in contrib and agentsmd alread in skills standard but needs to be moved?

    - agents.md advisor
      - nested agents.md?
      - prefer bun for local experimentation etc?
      - differente agents flavors
        - agent
        - repo
        - catalog?

    - project org ownership?
      - project standard and metadata, ambient hook guidance, agents.md advisor
      - levesl
        - owned orgs/projectsa apply tanaab/pirog
        - partner orgs/projects ask lando
        - external skip

    - changelog, add sections guidance defualt to unreleased scope but allow for full changelog style review if requested?
    - vitepress docs resuse components and styles do not add that into each markdown doc
    - changelog template marker. prepare-release-action prepends the new unreleased heading above our template metadata, pushing that metadata into the body of the changelog. harmless, but inconsistent with our template conventions. i'd revisit this during Changelog Advisor review.

  - testing
    - leia stuff
      - britttleness
      - make more CLI stuff if needed
    - code that is documented in readmes should have example as well?
    - unit and component tests next to their code for easier labeling?
    - conditional guidelines on tests
      - if agent is conditionalizing tests steps then they should be separate workflows?
      - CONDITIONAL STEPS = SEPARTE WORKFLOWS INSTEAD eg install OPENCLAW

  - coding
    - split vue testing
    - placement of tests and alignment with capabolty org
    - lockfile sucks?
    - TEST TIMEOUTS AND TIMEOUTS IN GENERAL ARE THE WORST

  - cli
    - consolidate cli to just bun/ts based?
      - shell for simple single OS commands?
      - show full color CLI stuff?

  - releases
    - repo release skill or merge into release author?

  - all
    - bundled guide check
    - cards
      - need markdown card guidance and skill, need github admonitions caveat?
    - do a pass on setup deps for all skills?
      - codex tools, clawhub etc?
    - bundle documentation voice?

- IDEAS
  - model template handling in plugin?
  - kits as a special canon thing?
  - homnebrew setup action?
  - NEW IDEAS
    - canon review skill?
      - any howto guides based on last month or so
      - any package extractions?
      - any removals?
      - new skills etc?
    - ideas audit skill?
    - clikit?
    - distribute to marketplace from monorepo?
    - give agents $$$ to explore other things?
    - formatting package?
    - when do we extract into a package? skill for that
    - canon kits (ckits)
    - decision model stuff?

- NEW SKILLS
  - definition/def extraction skill?
  - clawhub release skill
  - read canon and put into memory?

  - advisor skills for leia tests and reorg
    - HUMAN READABLE CLI STUFF

  - partial extraction skill?
  - error/warning handling and diagnostics
  - bug review skill?
  - new project skill?
  - find tool or how do? eg a "how do i do this" skill

- VALUES/DEFINITIONS
  - finish company foundations/values/positioning?

  - values:
    - humans at the top of the loop eg you talk to a human
