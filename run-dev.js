import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';
const npxCmd = isWin ? 'npx.cmd' : 'npm';

console.log('======================================================');
console.log('🏋️‍♂️  STARTING IRON DISTRICT FULL-STACK ECOSYSTEM');
console.log('📡  Backend:  http://localhost:5000');
console.log('🌐  Frontend: http://localhost:5173');
console.log('======================================================\n');

// 1. Launch Backend Server
const backend = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(__dirname, 'backend'),
  stdio: ['ignore', 'inherit', 'inherit'],
  shell: true,
});

// 2. Launch Frontend Server
const frontend = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(__dirname, 'frontend'),
  stdio: ['ignore', 'inherit', 'inherit'],
  shell: true,
});

const cleanup = () => {
  console.log('\nStopping Iron District servers...');
  try { backend.kill(); } catch (e) { }
  try { frontend.kill(); } catch (e) { }
  process.exit();
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
