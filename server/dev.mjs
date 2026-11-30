import { spawn } from 'node:child_process';

const api = spawn(process.execPath, ['server/generate.mjs'], { stdio: 'inherit' });
const web = spawn('npx', ['ng', 'serve', '--port', '4200'], { stdio: 'inherit', shell: true });

function stop() {
  api.kill();
  web.kill();
}

process.on('SIGINT', stop);
process.on('SIGTERM', stop);
web.on('exit', (code) => {
  api.kill();
  process.exit(code ?? 0);
});
