# Skill Authoring Kit

The repeated work here is the code that scaffolds and checks a skill. EMORI and Smutlord both carry helpers and tests for reading frontmatter and checking section order. They also have their own authoring instructions, which they can keep.

Use the installed [Canon Skill Advisor](../skills/skill-advisor/SKILL.md) with the workspace’s namespace and branding. Migrate wrappers such as [Me’s Skill Author](https://github.com/pirog/me/blob/main/skills/skill-author/SKILL.md) from the old scaffolder to annotated templates. Consider a separate `@tanaab/skill-kit` if a consumer such as a CI job needs the same validator independently of an installed skill. That caller would give the package a concrete purpose.
