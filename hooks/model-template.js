export const templateHint =
  'When rendering or updating a file from a .mtpl.txt model template, even one found through a guide, follow the tanaab-render-model-template skill first. Skip it when inspecting or editing the template itself.';

if (import.meta.main) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: templateHint },
    }),
  );
}
