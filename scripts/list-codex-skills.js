import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';

const cwd = process.env.SETUP_CODEX_STATE_DIR;
if (!cwd) throw new Error('Run this example with setup-codex.');

const server = spawn('codex', ['app-server'], {
  cwd,
  stdio: ['pipe', 'pipe', 'inherit'],
  timeout: 20000,
});

function send(request) {
  server.stdin.write(JSON.stringify(request) + '\n');
}

async function listSkills() {
  const lines = createInterface({ input: server.stdout });
  send({
    id: 1,
    method: 'initialize',
    params: {
      clientInfo: { name: 'canon-example', version: '1.0.0' },
      capabilities: { experimentalApi: true },
    },
  });
  for await (const line of lines) {
    const { id, error, result } = JSON.parse(line);
    if (error) throw new Error(error.message);
    if (id === 1) {
      send({ method: 'initialized' });
      send({ id: 2, method: 'skills/list', params: { cwds: [cwd], forceReload: true } });
    }
    if (id === 2) {
      const entry = result.data.find((group) => group.cwd === cwd);
      return entry.skills.filter((skill) => skill.enabled).map((skill) => skill.name);
    }
  }
  throw new Error('Codex closed before returning the skill list.');
}

try {
  process.stdout.write((await listSkills()).join('\n') + '\n');
} finally {
  server.kill();
}
