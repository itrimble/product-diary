import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  buildOAuth1Header,
  checkPacing,
  loadXEnv,
  publishDraft,
  recordPublished,
  validateXDraft,
} from '../bin/x-publish.mjs';
import { addToQueue, listQueue, runQueue, setQueueItemStatus } from '../bin/x-queue.mjs';
import { dedupeNewReplies, loadBlogSnippets, scoreTweet } from '../bin/x-radar.mjs';

const REPO_ROOT = path.resolve(import.meta.dirname, '..');

function makeTempDir(prefix = 'x-pipeline-test-') {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

test('validateXDraft Gate 1 rejects >280 chars and URL in Post 1', async () => {
  const longText = 'x'.repeat(281);
  const resLong = await validateXDraft(
    { lane: 'local-ai', posts: [{ text: longText }] },
    { skipUrlCheck: true, ledger: { version: 1, entries: [] } },
  );
  assert.equal(resLong.ok, false);
  assert.match(resLong.errors.join(' | '), /exceeds 280/);

  const resUrl = await validateXDraft(
    {
      lane: 'local-ai',
      posts: [{ text: 'Check out https://blog.remnantsecurity.com/aibenchmarksuite/2026-11-29/' }],
    },
    { skipUrlCheck: true, ledger: { version: 1, entries: [] } },
  );
  assert.equal(resUrl.ok, false);
  assert.match(resUrl.errors.join(' | '), /must not contain a URL/);
});

test('validateXDraft Gate 2 rejects secrets, RFC1918/private paths, and banned AI phrases', async () => {
  const badTexts = [
    'Tested key sk-1234567890abcdefghijklmnop on strix2',
    'Box reachable at 192.168.1.42 over ssh',
    'Saved artifact at /Users/ian/projects/product-diary/out.png',
    "It's worth noting we can delve into the benchmark",
  ];
  for (const text of badTexts) {
    const res = await validateXDraft(
      { lane: 'local-ai', posts: [{ text }] },
      { skipUrlCheck: true, ledger: { version: 1, entries: [] } },
    );
    assert.equal(res.ok, false, `Expected failure for: ${text}`);
  }
});

test('validateXDraft Gate 3 enforces media existence, alt words, CATALOG blocks, and MP4 codec', async () => {
  const missingMedia = await validateXDraft(
    {
      lane: 'retro-recomp',
      posts: [{ text: 'Timing pass at 60 Hz', media: [{ path: 'nonexistent/shot.png', alt: 'valid alt text here' }] }],
    },
    { baseDir: REPO_ROOT, skipUrlCheck: true, ledger: { version: 1, entries: [] } },
  );
  assert.equal(missingMedia.ok, false);
  assert.match(missingMedia.errors.join(' | '), /does not exist/);

  const shortAlt = await validateXDraft(
    {
      lane: 'local-ai',
      posts: [
        {
          text: 'Paired IOMMU runs on Bosgame M5',
          media: [{ path: 'posts/2026-11-30/assets/iommu-ab-results-terminal.png', alt: 'terminal shot' }],
        },
      ],
    },
    { baseDir: REPO_ROOT, skipUrlCheck: true, ledger: { version: 1, entries: [] } },
  );
  assert.equal(shortAlt.ok, false);
  assert.match(shortAlt.errors.join(' | '), /at least 3 descriptive words/);

  const restrictedCatalog = await validateXDraft(
    {
      lane: 'retro-recomp',
      posts: [{ text: 'Testing Pocket Genie render timing today' }],
    },
    { baseDir: REPO_ROOT, skipUrlCheck: true, ledger: { version: 1, entries: [] } },
  );
  assert.equal(restrictedCatalog.ok, false);
  assert.match(restrictedCatalog.errors.join(' | '), /CATALOG/);

  const badCodec = await validateXDraft(
    {
      lane: 'retro-recomp',
      posts: [
        {
          text: 'Three day motion summary clip at 60.19 Hz',
          media: [
            {
              path: 'posts/2026-12-01/assets/three-days-square.mp4',
              alt: 'Square motion card showing three days of metrics',
            },
          ],
        },
      ],
    },
    {
      baseDir: REPO_ROOT,
      skipUrlCheck: true,
      ledger: { version: 1, entries: [] },
      probeVideo: () => ({ ok: true, codec_name: 'vp9', pix_fmt: 'yuv420p', duration: 13 }),
    },
  );
  assert.equal(badCodec.ok, false);
  assert.match(badCodec.errors.join(' | '), /h264/);
});

test('validateXDraft Gate 4 checks live blog_url status', async () => {
  const okRes = await validateXDraft(
    {
      lane: 'local-ai',
      blog_url: 'https://blog.remnantsecurity.com/aibenchmarksuite/2026-11-29/',
      posts: [{ text: 'Pruned vocab delivered 164 tok/s on 8 sessions.' }],
    },
    {
      ledger: { version: 1, entries: [] },
      fetchFn: async () => ({ status: 200, ok: true }),
    },
  );
  assert.equal(okRes.ok, true);
  assert.equal(okRes.urlStatus, 200);

  const failRes = await validateXDraft(
    {
      lane: 'local-ai',
      blog_url: 'https://blog.remnantsecurity.com/missing/',
      posts: [{ text: 'Pruned vocab delivered 164 tok/s on 8 sessions.' }],
    },
    {
      ledger: { version: 1, entries: [] },
      fetchFn: async () => ({ status: 404, ok: false }),
    },
  );
  assert.equal(failRes.ok, false);
  assert.match(failRes.errors.join(' | '), /HTTP 404/);
});

test('Gate 5 & Gate 6 enforce mode-600 ledger deduplication, daily cap, spacing, and x-env permissions', async () => {
  const dir = makeTempDir();
  const ledgerPath = path.join(dir, 'x-ledger.json');
  const draft = {
    id: 'pacing-check',
    lane: 'local-ai',
    posts: [{ text: 'Measured 0.45 s cold model load after moving Whisper weights off USB.' }],
  };

  const first = await validateXDraft(draft, { skipUrlCheck: true, ledgerPath });
  assert.equal(first.ok, true);

  recordPublished(ledgerPath, {
    id: 'pacing-check',
    hash: first.hash,
    publishedAt: '2026-12-02T12:00:00.000Z',
  });
  assert.equal(fs.statSync(ledgerPath).mode & 0o777, 0o600);

  const dup = await validateXDraft(draft, {
    skipUrlCheck: true,
    ledgerPath,
    now: '2026-12-02T16:00:00.000Z',
  });
  assert.equal(dup.ok, false);
  assert.match(dup.errors.join(' | '), /Duplicate draft/);

  const spaced = checkPacing(
    { entries: [{ publishedAt: '2026-12-02T12:00:00.000Z' }] },
    { now: '2026-12-02T13:30:00.000Z', minSpacingMinutes: 180, dailyCap: 2 },
  );
  assert.equal(spaced.ok, false);
  assert.match(spaced.reasons[0], /Minimum spacing/);

  const capped = checkPacing(
    {
      entries: [
        { publishedAt: '2026-12-02T08:00:00.000Z' },
        { publishedAt: '2026-12-02T12:00:00.000Z' },
      ],
    },
    { now: '2026-12-02T16:00:00.000Z', minSpacingMinutes: 180, dailyCap: 2 },
  );
  assert.equal(capped.ok, false);
  assert.match(capped.reasons[0], /Daily cap reached/);

  const envPath = path.join(dir, 'x-env');
  fs.writeFileSync(
    envPath,
    'X_API_KEY=k1\nX_API_SECRET=s1\nX_ACCESS_TOKEN=t1\nX_ACCESS_TOKEN_SECRET=ts1\n',
    { mode: 0o644 },
  );
  fs.chmodSync(envPath, 0o644);
  assert.throws(() => loadXEnv(envPath), /expected 600/);

  fs.chmodSync(envPath, 0o600);
  const creds = loadXEnv(envPath);
  assert.equal(creds.apiKey, 'k1');
});

test('buildOAuth1Header and publishDraft API flow chain thread + link reply deterministically', async () => {
  const creds = {
    apiKey: 'consumerKey',
    apiSecret: 'consumerSecret',
    accessToken: 'accessToken',
    accessTokenSecret: 'accessSecret',
    nonce: 'fixednonce123',
    timestamp: '1700000000',
  };
  const header = buildOAuth1Header({
    method: 'POST',
    url: 'https://api.x.com/2/tweets',
    params: {},
    creds,
  });
  assert.match(header, /^OAuth /);
  assert.match(header, /oauth_nonce="fixednonce123"/);
  assert.match(header, /oauth_signature_method="HMAC-SHA1"/);
  assert.match(header, /oauth_signature="[A-Za-z0-9%+/=]+"/);

  const dir = makeTempDir();
  const ledgerPath = path.join(dir, 'x-ledger.json');
  const calls = [];
  const mockFetch = async (url, init = {}) => {
    calls.push({ url, method: init.method || 'GET', body: init.body });
    if (init.method === 'HEAD') return { status: 200, ok: true };
    if (url.includes('/media/upload.json')) {
      return { ok: true, status: 200, json: async () => ({ media_id_string: '999001' }) };
    }
    if (url.includes('/media/metadata/create.json')) {
      return { ok: true, status: 200, json: async () => ({}) };
    }
    if (url.includes('/2/tweets')) {
      const tweetIdx = calls.filter((c) => c.url.includes('/2/tweets')).length;
      return { ok: true, status: 201, json: async () => ({ data: { id: `1000${tweetIdx}` } }) };
    }
    throw new Error(`Unexpected URL: ${url}`);
  };

  const result = await publishDraft(
    {
      id: 'api-thread-test',
      lane: 'local-ai',
      blog_url: 'https://blog.remnantsecurity.com/aibenchmarksuite/2026-11-29/',
      link_reply: 'Read the measurements: https://blog.remnantsecurity.com/aibenchmarksuite/2026-11-29/',
      posts: [
        {
          text: 'Pruned vocab lifted libstrix 8-session throughput to 164 tok/s.',
          media: [
            {
              path: 'posts/2026-11-30/assets/iommu-ab-results-terminal.png',
              alt: 'Terminal output showing Strix Halo throughput comparison',
            },
          ],
        },
        { text: '2/2 Full tool calling accuracy stayed 19/20 after pruning.' },
      ],
    },
    {
      baseDir: REPO_ROOT,
      ledgerPath,
      transport: 'api',
      creds,
      fetchFn: mockFetch,
    },
  );

  assert.equal(result.ok, true);
  assert.equal(result.transport, 'api');
  assert.deepEqual(result.tweetIds, ['10001', '10002']);
  assert.equal(result.linkReplyTweetId, '10003');
  const tweetPayloads = calls.filter((c) => c.url.includes('/2/tweets')).map((c) => JSON.parse(c.body));
  assert.deepEqual(tweetPayloads[0].media.media_ids, ['999001']);
  assert.equal(tweetPayloads[1].reply.in_reply_to_tweet_id, '10001');
  assert.equal(tweetPayloads[2].reply.in_reply_to_tweet_id, '10002');
});

test('x-queue enforces human approval gate and supports dry-run execution', async () => {
  const dir = makeTempDir();
  const queueDir = path.join(dir, 'x-queue');
  const ledgerPath = path.join(dir, 'x-ledger.json');

  const added = await addToQueue(
    [
      {
        id: 'queue-item-1',
        lane: 'local-ai',
        posts: [{ text: 'Moving 2.2 GB speech weights off USB dropped cold load from 25-38 s to 0.45 s.' }],
      },
    ],
    { queueDir, ledgerPath, skipUrlCheck: true },
  );
  assert.equal(added.length, 1);
  assert.equal(listQueue({ queueDir }).length, 1);

  const blocked = await runQueue({ queueDir, ledgerPath, auto: true, envAuto: '0', dryRun: true, skipUrlCheck: true });
  assert.equal(blocked.ran, false);
  assert.match(blocked.reason, /No approved items/);

  const autoDry = await runQueue({ queueDir, ledgerPath, auto: true, envAuto: '1', dryRun: true, skipUrlCheck: true });
  assert.equal(autoDry.ok, true);
  assert.equal(autoDry.ran, true);
  assert.equal(autoDry.dryRun, true);

  setQueueItemStatus(listQueue({ queueDir })[0], 'approved');
  const approvedDry = await runQueue({ queueDir, ledgerPath, dryRun: true, skipUrlCheck: true });
  assert.equal(approvedDry.ok, true);
  assert.equal(approvedDry.ran, true);
});

test('x-radar scores lane targets against Product Diary posts and deduplicates replies', () => {
  const docs = loadBlogSnippets(path.join(REPO_ROOT, 'posts'));
  assert.ok(docs.length > 10);

  const aiTweet = {
    id: '2001',
    author: { username: 'dev_strix' },
    text: 'Anyone actually measured Strix Halo IOMMU on/off with llama.cpp or Vulkan tok/s?',
  };
  const offTopic = {
    id: '2002',
    author: { username: 'random' },
    text: 'Making iced coffee before lunch today',
  };
  const scoredAi = scoreTweet(aiTweet, docs);
  const scoredOff = scoreTweet(offTopic, docs);
  assert.equal(scoredAi.lane, 'local-ai');
  assert.ok(scoredAi.score > scoredOff.score);
  assert.ok(scoredAi.suggestedDocs.length >= 1);

  const dir = makeTempDir();
  const seenPath = path.join(dir, 'seen.json');
  const replies = [
    { id: 'r1', author: { username: 'alice' }, text: 'What flags did you pass?' },
    { id: 'r2', author: { username: 'bob' }, text: 'Did USB4 stay up?' },
  ];
  const firstPass = dedupeNewReplies(replies, seenPath);
  assert.equal(firstPass.length, 2);
  assert.equal(fs.statSync(seenPath).mode & 0o777, 0o600);

  const secondPass = dedupeNewReplies([...replies, { id: 'r3', text: 'Same question' }], seenPath);
  assert.equal(secondPass.length, 1);
  assert.equal(secondPass[0].id, 'r3');
});

test('docs/x-week1-pack.json passes all offline validation gates', async () => {
  const pack = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'docs', 'x-week1-pack.json'), 'utf8'));
  assert.equal(pack.items.length, 8);
  const seenHashes = new Set();
  for (const item of pack.items) {
    const res = await validateXDraft(item, {
      baseDir: REPO_ROOT,
      skipUrlCheck: true,
      ledger: { version: 1, entries: [] },
    });
    assert.equal(res.ok, true, `${item.id} failed: ${res.errors.join('; ')}`);
    assert.ok(!seenHashes.has(res.hash), `Duplicate hash inside Week 1 pack for ${item.id}`);
    seenHashes.add(res.hash);
  }
});
