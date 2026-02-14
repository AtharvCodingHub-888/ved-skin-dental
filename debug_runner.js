const { spawn } = require('child_process');
const fs = require('fs');

const logStream = fs.createWriteStream('debug_log.txt', { flags: 'a' });

console.log('Starting debug runner for port 3002...');
logStream.write('Starting debug runner for port 3002...\n');

const child = spawn('npx.cmd', ['next', 'dev', '-p', '3002'], {
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: true
});

child.stdout.on('data', (data) => {
    process.stdout.write(data);
    logStream.write(data);
});

child.stderr.on('data', (data) => {
    process.stderr.write(data);
    logStream.write(data);
});

child.on('error', (err) => {
    console.error('Failed to start subprocess.', err);
    logStream.write(`Failed to start subprocess: ${err}\n`);
});

child.on('close', (code) => {
    console.log(`Child process exited with code ${code}`);
    logStream.write(`Child process exited with code ${code}\n`);
});
