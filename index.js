import { guidance } from './hooks/model-template.js';
import manifest from './openclaw.plugin.json' with { type: 'json' };

export default {
  id: manifest.id,
  name: manifest.name,
  description: manifest.description,
  register(api) {
    if (api.pluginConfig?.guidance === false) return;
    api.on('before_prompt_build', () => ({ appendSystemContext: guidance }));
  },
};
