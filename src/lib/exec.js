import { spawn } from 'node:child_process';

/** Führt ein Programm aus und gibt stdout zurück (als Buffer, wenn binary=true). */
export function run(cmd, args, { binary = false, input = null, stderr = false } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'pipe'] });
    const out = [], err = [];
    child.stdout.on('data', (d) => out.push(d));
    child.stderr.on('data', (d) => err.push(d));
    child.on('error', reject);
    child.on('close', (code) => {
      if (code !== 0) return reject(new Error(`${cmd} beendet mit Code ${code}:\n${Buffer.concat(err).toString().slice(-2000)}`));
      const buf = Buffer.concat(out);
      resolve(stderr ? Buffer.concat(err).toString() : binary ? buf : buf.toString());
    });
    if (input) child.stdin.end(input); else child.stdin.end();
  });
}

export const ffmpeg = (args, opts) => run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], opts);

export async function probeDuration(file) {
  const out = await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]);
  return parseFloat(out.trim());
}
