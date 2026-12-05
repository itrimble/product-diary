import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  buildOAuth1Header,
  buildOAuth2AuthorizeUrl,
  checkPacing,
  createPkcePair,
  deleteTweet,
  exchangeOAuth2Code,
  loadXEnv,
  publishDraft,
  recordPublished,
  refreshOAuth2Token,
  saveXEnvUpdates,
  validateXDraft,
  verifyAuth,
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
      takeaway: 'Pruned vocab delivered 164 tok/s on 8 sessions.',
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
    takeaway: 'Measured 0.45 s cold model load after moving Whisper weights off USB.',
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
      takeaway: 'Full tool calling accuracy stayed 19/20 after pruning.',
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
        takeaway: 'Moving 2.2 GB speech weights off USB dropped cold load from 25-38 s to 0.45 s.',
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

test('loadXEnv and refreshOAuth2Token enforce mode-600 and atomically rotate tokens', async () => {
  const dir = makeTempDir();
  const envPath = path.join(dir, 'x-env');
  fs.writeFileSync(
    envPath,
    [
      'X_HANDLE=itrimble',
      'X_CLIENT_ID=cid123',
      'X_CLIENT_SECRET=csec456',
      'X_OAUTH2_ACCESS_TOKEN=acc_old',
      'X_OAUTH2_REFRESH_TOKEN=ref_old',
      '',
    ].join('\n'),
    { mode: 0o644 },
  );
  fs.chmodSync(envPath, 0o644);
  assert.throws(() => loadXEnv(envPath), /expected 600/);

  fs.chmodSync(envPath, 0o600);
  const creds = loadXEnv(envPath);
  assert.equal(creds.authType, 'oauth2');
  assert.equal(creds.clientId, 'cid123');
  assert.equal(creds.oauth2AccessToken, 'acc_old');
  assert.equal(creds.oauth2RefreshToken, 'ref_old');

  let tokenRequest = null;
  await refreshOAuth2Token(creds, {
    fetchFn: async (url, init) => {
      tokenRequest = { url, init };
      return {
        ok: true,
        status: 200,
        json: async () => ({
          access_token: 'acc_new',
          refresh_token: 'ref_new',
          expires_in: 7200,
        }),
      };
    },
  });

  assert.equal(tokenRequest.url, 'https://api.x.com/2/oauth2/token');
  assert.match(tokenRequest.init.headers.Authorization, /^Basic /);
  assert.equal(fs.statSync(envPath).mode & 0o777, 0o600);

  const reloaded = loadXEnv(envPath);
  assert.equal(reloaded.handle, 'itrimble');
  assert.equal(reloaded.clientId, 'cid123');
  assert.equal(reloaded.clientSecret, 'csec456');
  assert.equal(reloaded.oauth2AccessToken, 'acc_new');
  assert.equal(reloaded.oauth2RefreshToken, 'ref_new');
  assert.ok(reloaded.oauth2ExpiresAt);

  saveXEnvUpdates(envPath, { X_OAUTH2_ACCESS_TOKEN: 'acc_manual' });
  assert.equal(loadXEnv(envPath).oauth2AccessToken, 'acc_manual');
  assert.equal(loadXEnv(envPath).handle, 'itrimble');
});

test('publishDraft OAuth 2.0 flow runs v2 chunked media upload, retries once on 401 refresh, and chains tweets', async () => {
  const dir = makeTempDir();
  const envPath = path.join(dir, 'x-env');
  const ledgerPath = path.join(dir, 'x-ledger.json');
  fs.writeFileSync(
    envPath,
    [
      'X_HANDLE=itrimble',
      'X_CLIENT_ID=cid123',
      'X_CLIENT_SECRET=csec456',
      'X_OAUTH2_ACCESS_TOKEN=expired_token',
      'X_OAUTH2_REFRESH_TOKEN=ref_1',
      '',
    ].join('\n'),
    { mode: 0o600 },
  );
  const creds = loadXEnv(envPath);

  const calls = [];
  let refreshedOnce = false;
  const mockFetch = async (url, init = {}) => {
    calls.push({ url, method: init.method || 'GET', auth: init.headers?.Authorization, body: init.body });
    if (init.method === 'HEAD') return { status: 200, ok: true };
    if (url === 'https://api.x.com/2/oauth2/token') {
      refreshedOnce = true;
      return {
        ok: true,
        status: 200,
        json: async () => ({
          access_token: 'fresh_token',
          refresh_token: 'ref_2',
          expires_in: 7200,
        }),
      };
    }
    if (url === 'https://api.x.com/2/media/upload/initialize') {
      if (!refreshedOnce) {
        return { ok: false, status: 401, text: async () => 'Unauthorized' };
      }
      return { ok: true, status: 200, json: async () => ({ data: { id: 'media_v2_1' } }) };
    }
    if (url === 'https://api.x.com/2/media/upload/media_v2_1/append') {
      return { ok: true, status: 204, json: async () => ({}) };
    }
    if (url === 'https://api.x.com/2/media/upload/media_v2_1/finalize') {
      return { ok: true, status: 200, json: async () => ({ data: { id: 'media_v2_1' } }) };
    }
    if (url === 'https://api.x.com/2/media/metadata') {
      return { ok: true, status: 200, json: async () => ({}) };
    }
    if (url === 'https://api.x.com/2/tweets') {
      const tweetIdx = calls.filter((c) => c.url === 'https://api.x.com/2/tweets').length;
      return { ok: true, status: 201, json: async () => ({ data: { id: `2000${tweetIdx}` } }) };
    }
    throw new Error(`Unexpected URL in mockFetch: ${url}`);
  };

  const result = await publishDraft(
    {
      id: 'oauth2-v2-media-test',
      lane: 'local-ai',
      blog_url: 'https://blog.remnantsecurity.com/aibenchmarksuite/2026-11-29/',
      link_reply: 'Measurements: https://blog.remnantsecurity.com/aibenchmarksuite/2026-11-29/',
      takeaway: 'Pruned vocab boosted 8-session throughput to 164 tok/s on Bosgame.',
      posts: [
        {
          text: 'Pruned vocab boosted 8-session throughput to 164 tok/s on Bosgame.',
          media: [
            {
              path: 'posts/2026-11-30/assets/iommu-ab-results-terminal.png',
              alt: 'Terminal output showing Strix Halo throughput comparison',
            },
          ],
        },
      ],
    },
    {
      baseDir: REPO_ROOT,
      ledgerPath,
      envPath,
      transport: 'api',
      creds,
      fetchFn: mockFetch,
    },
  );

  assert.equal(result.ok, true);
  assert.deepEqual(result.tweetIds, ['20001']);
  assert.equal(result.linkReplyTweetId, '20002');
  assert.equal(refreshedOnce, true);
  assert.equal(loadXEnv(envPath).oauth2AccessToken, 'fresh_token');
  assert.equal(loadXEnv(envPath).oauth2RefreshToken, 'ref_2');
  const metaCall = calls.find((c) => c.url === 'https://api.x.com/2/media/metadata');
  assert.deepEqual(JSON.parse(metaCall.body), {
    id: 'media_v2_1',
    metadata: { alt_text: { text: 'Terminal output showing Strix Halo throughput comparison' } },
  });
  const tweetCalls = calls.filter((c) => c.url === 'https://api.x.com/2/tweets');
  assert.equal(tweetCalls[0].auth, 'Bearer fresh_token');
  assert.deepEqual(JSON.parse(tweetCalls[0].body).media.media_ids, ['media_v2_1']);
  assert.equal(JSON.parse(tweetCalls[1].body).reply.in_reply_to_tweet_id, '20001');
});

test('verifyAuth calls GET /2/users/me with OAuth 2.0 credentials', async () => {
  const calls = [];
  const res = await verifyAuth({
    creds: {
      authType: 'oauth2',
      clientId: 'cid123',
      oauth2AccessToken: 'tok_verify',
    },
    fetchFn: async (url, init) => {
      calls.push({ url, auth: init.headers?.Authorization });
      return {
        ok: true,
        status: 200,
        json: async () => ({ data: { id: '42', username: 'itrimble' } }),
      };
    },
  });

  assert.equal(res.ok, true);
  assert.equal(res.authType, 'oauth2');
  assert.equal(res.user.username, 'itrimble');
  assert.equal(calls[0].url, 'https://api.x.com/2/users/me');
  assert.equal(calls[0].auth, 'Bearer tok_verify');
});

test('Gate 7 requires a takeaway that the thread actually states', async () => {
  const opts = { skipUrlCheck: true, ledger: { version: 1, entries: [] } };

  const missing = await validateXDraft(
    { lane: 'local-ai', posts: [{ text: 'Cold model load fell from 25-38 s to 0.45 s.' }] },
    opts,
  );
  assert.equal(missing.ok, false);
  assert.match(missing.errors.join(' | '), /requires a "takeaway"/);

  const notStated = await validateXDraft(
    {
      lane: 'local-ai',
      takeaway: 'Keep speech model weights on the internal drive.',
      posts: [{ text: 'Cold model load fell from 25-38 s to 0.45 s.' }],
    },
    opts,
  );
  assert.equal(notStated.ok, false);
  assert.match(notStated.errors.join(' | '), /does not appear in any post/);

  const withUrl = await validateXDraft(
    {
      lane: 'local-ai',
      takeaway: 'See https://blog.remnantsecurity.com/x/ for the rule.',
      posts: [{ text: 'See https://blog.remnantsecurity.com/x/ for the rule.' }],
    },
    opts,
  );
  assert.equal(withUrl.ok, false);
  assert.match(withUrl.errors.join(' | '), /takeaway must not contain a URL/);

  const tooShort = await validateXDraft(
    { lane: 'local-ai', takeaway: 'Ship it.', posts: [{ text: 'Ship it.' }] },
    opts,
  );
  assert.equal(tooShort.ok, false);
  assert.match(tooShort.errors.join(' | '), /takeaway must be 12-200 characters/);

  const good = await validateXDraft(
    {
      lane: 'local-ai',
      takeaway: 'Keep model weights on the internal drive, not USB.',
      posts: [
        { text: 'Cold model load fell from 25-38 s to 0.45 s.' },
        { text: 'Keep model weights on the internal drive, not USB.' },
      ],
    },
    opts,
  );
  assert.equal(good.ok, true, good.errors.join('; '));
});

test('Gate 2 Stranger Test rejects slash commands in Post 1 and deleteTweet calls DELETE /2/tweets/:id', async () => {
  const slashRes = await validateXDraft(
    {
      lane: 'local-ai',
      posts: [{ text: 'Built /local-build-compare to inspect builds directly from disk.' }],
    },
    { skipUrlCheck: true, ledger: { version: 1, entries: [] } },
  );
  assert.equal(slashRes.ok, false);
  assert.match(slashRes.errors.join(' | '), /internal slash command/);

  const calls = [];
  const delRes = await deleteTweet('https://x.com/itrimble/status/2128512287942045777', {
    creds: {
      authType: 'oauth2',
      clientId: 'cid123',
      oauth2AccessToken: 'tok_del',
    },
    fetchFn: async (url, init) => {
      calls.push({ url, method: init.method, auth: init.headers?.Authorization });
      return { ok: true, status: 200, json: async () => ({ data: { deleted: true } }) };
    },
  });
  assert.equal(delRes.ok, true);
  assert.equal(delRes.tweetId, '2128512287942045777');
  assert.equal(calls[0].method, 'DELETE');
  assert.equal(calls[0].url, 'https://api.x.com/2/tweets/2128512287942045777');
  assert.equal(calls[0].auth, 'Bearer tok_del');
});

test('PKCE helpers build S256 media.write authorize URL and exchangeOAuth2Code persists mode-600 tokens', async () => {
  const { codeVerifier, codeChallenge, state } = createPkcePair();
  assert.ok(codeVerifier.length >= 43);
  assert.ok(codeChallenge.length >= 43);
  assert.match(state, /^[0-9a-f]{32}$/);

  const urlStr = buildOAuth2AuthorizeUrl({
    clientId: 'cid123',
    redirectUri: 'http://127.0.0.1:8080/callback',
    state,
    codeChallenge,
  });
  const parsed = new URL(urlStr);
  assert.equal(parsed.origin + parsed.pathname, 'https://x.com/i/oauth2/authorize');
  assert.equal(parsed.searchParams.get('code_challenge_method'), 'S256');
  assert.match(parsed.searchParams.get('scope'), /\bmedia\.write\b/);
  assert.match(parsed.searchParams.get('scope'), /\boffline\.access\b/);

  const dir = makeTempDir();
  const envPath = path.join(dir, 'x-env');
  fs.writeFileSync(envPath, 'X_HANDLE=itrimble\nX_CLIENT_ID=cid123\nX_CLIENT_SECRET=csec456\n', {
    mode: 0o600,
  });

  let tokenCall = null;
  const ex = await exchangeOAuth2Code({
    code: 'auth_code_1',
    codeVerifier,
    redirectUri: 'http://127.0.0.1:8080/callback',
    creds: { clientId: 'cid123', clientSecret: 'csec456' },
    envPath,
    fetchFn: async (url, init) => {
      tokenCall = { url, headers: init.headers, body: init.body.toString() };
      return {
        ok: true,
        status: 200,
        json: async () => ({
          access_token: 'pkce_acc_1',
          refresh_token: 'pkce_ref_1',
          expires_in: 7200,
          scope: 'tweet.read tweet.write users.read media.write offline.access',
        }),
      };
    },
  });

  assert.equal(ex.ok, true);
  assert.equal(tokenCall.url, 'https://api.x.com/2/oauth2/token');
  assert.match(tokenCall.headers.Authorization, /^Basic /);
  assert.match(tokenCall.body, /code_verifier=/);
  assert.equal(fs.statSync(envPath).mode & 0o777, 0o600);
  const reloaded = loadXEnv(envPath);
  assert.equal(reloaded.oauth2AccessToken, 'pkce_acc_1');
  assert.equal(reloaded.oauth2RefreshToken, 'pkce_ref_1');
});
