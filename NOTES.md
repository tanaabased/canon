# CANON NOTES

- updated skill/guide stuff
  - template guide?
  - guide guide
  - guide template

  - skill stuff?
    - templates
      - advisor
      - operation
      - review
      - generic
      - guide
    - codex-tools reference and cloud.config.js/build.config.js
    - companion readme.md and openai.yaml?
    - how do we figure out scoping for skill types?
      - An advisor owns one concern and can select from multiple guides. Skill Advisor should select the guide for the skill type and apply it in the requested mode.
      - Each guide owns the complete procedure and links directly to the templates and resources it needs. Check that a human can finish the task without reading or invoking the advisor.
    - how do we figure out large examples across various types?

  - guide skill?
  - template skill?

- task author
  - consolidate materials?
  - examples?
  - changelog entry as acceptance criteria?

  - how SHUOLD skill injest agent system materials when yaml?
    - codify .txt workaround

  - review and confirm templates
    - labels ?
    - template version?

  - seedings/templating/etc
  - best is to invoke manually via URL? (in the guide?)

  - consolidate/remove needed guidance into issue forms?

- task author follow up
  - standards compliance skill?
    - works like revewier skill
  - create PR skill?
  - markdown card skill first?
  - need markdown card guidance and skill, need github admonitions caveat?
  - move everything to old folder first
  - remove completion check?
  - decision model stuff?
  - new issue type author?
  - review custom fields?
    - which are public
    - do we need them all?
    - do we
  - version management?
    - metadata versions?
    - update versions skill?

  - advisor skills for leia tests and reorg

- THINGS TO CODIFY
  - canon standard?
    - guides and skills should be as minimal and self contained as possible eg no scripts if possilbe
  - we use github
  - we use google
  - advisor skills
  - operation skills

- reorganize
  - guidelines around what gets seeded into a repo?
  - naming and organizaing things standards?

  - CI
  - CODE
  - RELEASE
  - TEST
  - REVIEW

  - go one by one?
    - WORK
      - github?
      - google workspace?
    - CODING
    - TESTING
    - CI
    - RELEASES
    - SKILLS

    - DOCS
    - REVIEWS
    - AGENTS

  - libs
    - templator (so we can consume bad extension files?)
      - and also get our templates back where they belong?
    - includer (so we can build md from partials)
    - seeder/stamper?
      - seed a as-managed file vs initial seed and then repo owns

  - new guides/skills
    - database naming guide?
    - error/warning handling and diagnostics
    - skill to optimize canon?
      - use canon contributors docs dog food?
      - canon consistentcy audit
    - bug review skill?
    - new project skill?
    - standards compliance skill?
    - create standard skill?
    - create idea skill?
    - audit skills for loadability?
    - find tool or how do? eg a "how do i do this" skill

  - other guide/skill considerations
    - metadata on when skill is used eg model vs explicit?
    - guide template
      - small change to placeholder names?
    - markdown cards based output for reviewer/workflow skills?

    - do we get context already from them and just need to look for it?
    - acceptance criteria should suggest to reviewer eg temenos what labels to apply?
    - canon skill?

    - unit and component tests next to their code for easier labeling?
    - workflows
      - conditional guidelines on tests
        - if agent is conditionalizing tests steps then they should be separate workflows?

    - CONDITIONAL STEPS = SEPARTE WORKFLOWS INSTEAD eg install OPENCLAW

    - task author
      - PR post/acceptance criteria for reviews?
      - better issue and pr create skills?

    - readme badges
    - nested agents.md?
    - create guide skill?
      - guides should link to on the internet content to avoid linking issues?
      - guides need to be self contained so URLS but what about version mismatches?
    - individual docs advisor skills?

    - skills should use upstream tags and owners|standard to fill their metadata
      - current owner becomes scope or namespace or org?
      - gives us a good way to trace ownership and size?

    - new types: advisor|operation|review?
    - skill colors by type? emojis by tag?
    - lockfile sucks?
    - no more tanaab-based, put most important words first
    - version package skills?
    - agent system replacements?
    - figure out which skills should be model invocable in canon/codex?

- fixes
  - js error handling?
  - truth judgment labels
  - before prompt check references?
  - bun run sync?
  - TEST TIMEOUTS AND TIMEOUTS IN GENERAL ARE THE WORST
  - throw errors as well for missing files?
  - package a dev version?
  - code that is documented in readmes should have example as well?
  - leia test
    - HUMAN READABLE CLI STUFF

- ideas
  - canon review skill?
    - any howto guides based on last month or so
    - any package extractions?
    - any removals?
    - new skills etc?
  - skill review skill
    - portability and cloud codex stuff?
  - ideas audit skill?
  - clikit?
  - finish company foundations/values/positioning?
  - decisions model stuff?
    - risk assessement - set test score threshold
    - score - score each test?
  - distribute to marketplace from monorepo?
  - give agents $$$ to explore other things?
  - formatting package?
  - when do we extract into a package? skill for that
