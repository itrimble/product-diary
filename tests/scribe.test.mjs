import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { addToQueue, listQueue, runQueue, setQueueItemStatus } from '../bin/x-queue.mjs';
import { validateXDraft } from '../bin/x-publish.mjs';
import { buildXDraftSpec, runVisualPack } from '../bin/visual-pack.mjs';

const takeaway = 'Check the saved turn before sharing a benchmark.';
const options = { skipUrlCheck: true, ledger: { entries: [] } };
const base = { project: 'Compiler', slug: 'compiler', date: '2026-12-04', takeaway };

function tempDir(t) {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'scribe-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('automatic runs respect the kill switch for both pending and approved items', async t => {
  const dir = tempDir(t);
  const queue = { queueDir: path.join(dir, 'queue'), ledgerPath: path.join(dir, 'ledger.json') };
  await addToQueue([buildXDraftSpec(base)], { ...queue, skipUrlCheck: true });
  for (const status of ['pending', 'approved']) {
    const item = setQueueItemStatus(listQueue(queue)[0], status);
    const original = readFileSync(item._filePath);
    const result = await runQueue({ ...queue, auto: true, envAuto: '1', scribePublish: '0', dryRun: true, skipUrlCheck: true });
    assert.equal(result.ran, false, status);
    assert.match(result.reason, /DIARY_SCRIBE_PUBLISH=0/);
    assert.deepEqual(readFileSync(item._filePath), original);
    assert.equal(existsSync(queue.ledgerPath), false);
  }
  const manual = await runQueue({ ...queue, scribePublish: '0', dryRun: true, skipUrlCheck: true });
  assert.equal(manual.ran && manual.ok, true);
  // Without --auto an approved item could still go out; the publisher itself must refuse before touching the network.
  const live = await runQueue({ ...queue, scribePublish: '0', skipUrlCheck: true, fetchFn: () => assert.fail('must not reach X') });
  assert.equal(live.ok, false);
  assert.match(live.result.error, /DIARY_SCRIBE_PUBLISH=0/);
  assert.equal(existsSync(queue.ledgerPath), false);
});

test('payoff must be readable and appear in one post, including for non-English text', async () => {
  for (const [rule, texts, ok] of [
    [takeaway, ['Check the saved turn', 'before sharing a benchmark.'], false],
    [takeaway, ['CHECK the saved TURN — before sharing a benchmark!'], true],
    ['............', ['The measured time fell.'], false],
    ['測定した日時と条件を必ず記録する', ['The measured time fell.'], false],
    ['測定した日時と条件を必ず記録する', ['測定した日時と条件を必ず記録する。'], true],
  ]) {
    const result = await validateXDraft({ lane: 'tools', takeaway: rule, posts: texts.map(text => ({ text })) }, options);
    assert.equal(result.ok, ok, JSON.stringify({ rule, texts, errors: result.errors }));
  }
});

test('malformed thread input yields validation errors', async () => {
  for (const posts of ['text', {}, [null]]) {
    const result = await validateXDraft({ lane: 'tools', takeaway, posts }, options);
    assert.equal(result.ok, false);
    assert.match(result.errors.join(' '), /posts/);
  }
});

test('visual pack catches invalid takeaways before rendering or writing any files', async t => {
  const dir = tempDir(t);
  for (const rule of ['', 'Use this source https://example.org/data', '............', 'a'.repeat(201)]) {
    const opts = { ...base, takeaway: rule, facts: path.join(dir, 'missing-facts'), out: path.join(dir, 'blog'), xOut: path.join(dir, 'social') };
    assert.throws(() => buildXDraftSpec(opts), /takeaway/i);
    for (const dryRun of [true, false]) {
      await assert.rejects(runVisualPack({ ...opts, dryRun }), /takeaway/i);
      assert.equal(existsSync(opts.out) || existsSync(opts.xOut), false);
    }
  }
});

test('visual draft preserves a 200-character payoff when the hook fills post one', async () => {
  const rule = 'Check '.repeat(33) + 'it';
  const draft = buildXDraftSpec({ ...base, hook: 'A'.repeat(220), takeaway: rule });
  assert.equal(draft.posts.length, 2);
  assert.equal(draft.posts[1].text, rule);
  assert.equal((await validateXDraft(draft, options)).ok, true);
});

test('a scribe targets its own queued draft without selecting older backlog', async t => {
  const dir = tempDir(t);
  const queue = { queueDir: path.join(dir, 'queue'), ledgerPath: path.join(dir, 'ledger.json') };
  const old = buildXDraftSpec({ ...base, date: '2026-12-01' });
  const fresh = buildXDraftSpec(base);
  await addToQueue([old, fresh], { ...queue, skipUrlCheck: true });
  const run = { ...queue, auto: true, envAuto: '1', scribePublish: '1', dryRun: true, skipUrlCheck: true };
  assert.equal((await runQueue({ ...run, id: fresh.id })).id, fresh.id);
  assert.equal((await runQueue({ ...run, id: 'unknown-draft' })).ran, false);
  const cli = path.resolve(import.meta.dirname, '../bin/x-queue.mjs');
  const args = [cli, 'run', '--queue-dir', queue.queueDir, '--auto', '--dry-run', '--skip-url-check', '--id'];
  const env = { ...process.env, X_LEDGER_PATH: queue.ledgerPath, X_PUBLISH_AUTO: '1', DIARY_SCRIBE_PUBLISH: '1' };
  const selected = spawnSync(process.execPath, [...args, fresh.id], { env, encoding: 'utf8' });
  assert.equal(selected.status, 0, selected.stderr);
  assert.ok(selected.stdout.includes(`QUEUE DRY-RUN OK [${fresh.id}]`));
  const missing = spawnSync(process.execPath, args, { env, encoding: 'utf8' });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /--id requires/);
  assert.equal(listQueue(queue).find(i => i.id === old.id).status, 'pending');
});

test('a thread queued by a drafter that read private messages waits for approval in every later run', async t => {
  const dir = tempDir(t);
  const queue = { queueDir: path.join(dir, 'queue'), ledgerPath: path.join(dir, 'ledger.json') };
  const auto = { ...queue, auto: true, envAuto: '1', scribePublish: '1', dryRun: true, skipUrlCheck: true };
  await addToQueue([buildXDraftSpec(base)], { ...queue, skipUrlCheck: true, scribePublish: '0' });
  assert.equal((await runQueue(auto)).ran, false);
  await addToQueue([buildXDraftSpec(base)], { ...queue, skipUrlCheck: true, scribePublish: '1' });
  assert.equal((await runQueue(auto)).ran, false, 'queueing it again must not clear the mark');
  setQueueItemStatus(listQueue(queue)[0], 'approved');
  assert.equal((await runQueue(auto)).ran, true);
});
