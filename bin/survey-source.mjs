#!/usr/bin/env node
// Capture independent, private source-machine evidence without altering either tree.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const [date, output] = process.argv.slice(2);
const host = process.env.DIARY_SOURCE_HOST || 'mbp';
const zone = process.env.DIARY_SOURCE_TIMEZONE || 'America/Chicago';
if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || !output ||
    !/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(host) || !/^[A-Za-z0-9_+/-]+$/.test(zone)) {
  console.error('usage: survey-source.mjs YYYY-MM-DD OUTPUT (safe host and IANA timezone required)');
  process.exit(2);
}
const script = path.join(path.dirname(fileURLToPath(import.meta.url)), 'source-inventory.py');
const command = `python3 - --date '${date}' --timezone '${zone}' --root "$HOME/projects"`;
const run = spawnSync('ssh', ['-S', 'none', '-o', 'ControlMaster=no', '-o', 'BatchMode=yes',
  '-o', 'ConnectTimeout=10', host, command], {
  input: fs.readFileSync(script), encoding: 'utf8', timeout: 600000, maxBuffer: 32 * 1024 * 1024
});
if (run.error || ![0, 1].includes(run.status)) {
  console.error(`source survey failed for ${host}: ${run.error?.message || `ssh exit ${run.status}`}`);
  process.exit(1);
}
let result;
try { result = JSON.parse(run.stdout); } catch { console.error('source survey produced invalid JSON'); process.exit(1); }
if (result.date !== date || result.timezone !== zone || !Array.isArray(result.roots) || result.roots.length !== 1 ||
    !Array.isArray(result.roots[0].projects) || !Array.isArray(result.roots[0].errors) ||
    !path.isAbsolute(result.roots[0].root) || path.basename(result.roots[0].root) !== 'projects') {
  console.error('source survey receipt is incomplete or has the wrong date/root'); process.exit(1);
}
if (result.roots[0].errors.some(e => e.startsWith('cannot list ') && e.includes(result.roots[0].root + ':'))) {
  console.error('source project root could not be inventoried'); process.exit(1);
}
result.source_host = host;
result.received_at = new Date().toISOString();
result.partial = run.status !== 0 || result.roots[0].errors.length > 0 ||
  result.roots[0].projects.some(p => p.error || p.status_error || (p.drafts || []).some(d => d.error));
fs.mkdirSync(path.dirname(output), { recursive: true });
const temporary = `${output}.${process.pid}.tmp`;
fs.writeFileSync(temporary, JSON.stringify(result, null, 2) + '\n', { mode: 0o600, flag: 'wx' });
if (fs.existsSync(output)) {
  const previous = fs.readFileSync(output);
  const digest = crypto.createHash('sha256').update(previous).digest('hex');
  const archive = `${output}.previous-${digest}`;
  if (!fs.existsSync(archive)) fs.copyFileSync(output, archive, fs.constants.COPYFILE_EXCL);
}
fs.renameSync(temporary, output);
console.log(`source survey: ${host}, ${result.roots[0].projects.length} leads, coverage ${result.partial ? 'partial' : 'bounded'}`);
