// SessionStart hook. Installs dependencies in cloud sessions only; does nothing on a computer.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

if (process.env.CLAUDE_CODE_REMOTE === 'true' && !existsSync('node_modules')) {
  const r = spawnSync('npm', ['ci', '--no-audit', '--no-fund'], { stdio: 'inherit', shell: true });
  if (r.status !== 0) console.log('cloud-setup: npm ci failed; run it by hand before testing.');
}
process.exit(0);
