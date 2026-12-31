import owners from '../references/project-canon.json' with { type: 'json' };

export const guidance = [
  'For project work, follow explicit user instructions, then the root AGENTS.md Canon policy, then GitHub defaults.',
  `Upstream forks skip. Otherwise apply for ${owners.apply.join(' and ')}, ask for ${owners.ask.join(' and ')}, skip elsewhere.`,
  'Use relevant tanaab-* skills on apply. On ask, offer once per scope and wait for agreement. On skip, follow local conventions alone. Respect local rules and permissions throughout.',
  'Project-specific guides live in `contributing/` under the docs source root (usually `docs/`). Check **Making changes** in `AGENTS.md` for which guides apply to your task.',
  'When rendering or updating a file from a .mtpl.txt model template, even one found through a guide, follow the tanaab-render-model-template skill first. Skip it when inspecting or editing the template itself.',
].join(' ');

if (import.meta.main) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: guidance },
    }),
  );
}
