# Skill Authoring Kit

The repeated work here is the code that scaffolds and checks a skill. EMORI and Smutlord both carry helpers and tests for reading frontmatter and checking section order. They also have their own authoring instructions, which they can keep.

First try the approach [Me already uses](https://github.com/pirog/me/blob/main/skills/skill-author/SKILL.md): call the installed [Canon Skill Author](../skills/skill-author/SKILL.md) with the workspace’s namespace and branding. Consider a separate `@tanaab/skill-kit` if a consumer such as a CI job needs the same validator independently of an installed skill. That caller would give the package a concrete purpose.
