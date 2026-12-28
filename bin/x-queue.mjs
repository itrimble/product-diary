#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { pathToFileURL } from 'node:url';
import { computeDraftHash, DEFAULT_CONFIG_DIR, publishDraft, validateXDraft } from './x-publish.mjs';

export function getQueueDir(overrideDir) {
  return overrideDir || process.env.X_QUEUE_DIR || path.join(DEFAULT_CONFIG_DIR, 'x-queue');
}

function ensureQueueDir(queueDir) {
  fs.mkdirSync(queueDir, { recursive: true, mode: 0o700 });
}

function safeId(rawId, fallbackHash) {
  const cleaned = String(rawId || fallbackHash.slice(0, 12))
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || fallbackHash.slice(0, 12);
}

/** Validate one or more drafts and store them as pending items in the X queue. */
export async function addToQueue(drafts, options = {}) {
  const queueDir = getQueueDir(options.queueDir);
  ensureQueueDir(queueDir);
  const added = [];

  for (const draft of drafts) {
    const check = await validateXDraft(draft, {
      baseDir: options.baseDir || process.cwd(),
      skipUrlCheck: Boolean(options.skipUrlCheck),
      allowDuplicate: Boolean(options.allowDuplicate),
      ignorePacing: true,
      ledgerPath: options.ledgerPath,
      fetchFn: options.fetchFn,
      probeVideo: options.probeVideo,
    });
    if (!check.ok) {
      throw new Error(`Draft "${draft.id || 'unnamed'}" failed validation: ${check.errors.join('; ')}`);
    }
    const id = safeId(draft.id, check.hash);
    const filePath = path.join(queueDir, `${id}.json`);
    const now = new Date().toISOString();
    // Queued by a drafter that had read Ian's private messages: only Ian's approval may release it, in any later session.
    const needsIan = (options.scribePublish ?? process.env.DIARY_SCRIBE_PUBLISH) === '0'
      || listQueue({ queueDir }).some((item) => item.id === id && item.needsIan);
    const record = {
      id,
      status: 'pending',
      ...(needsIan ? { needsIan: true } : {}),
      hash: check.hash,
      baseDir: path.resolve(options.baseDir || process.cwd()),
      createdAt: now,
      updatedAt: now,
      draft: { ...draft, id },
    };
    fs.writeFileSync(filePath, `${JSON.stringify(record, null, 2)}\n`, { mode: 0o600 });
    fs.chmodSync(filePath, 0o600);
    added.push(record);
  }

  return added;
}

/** Load all items from the X queue sorted oldest-first. */
export function listQueue(options = {}) {
  const queueDir = getQueueDir(options.queueDir);
  if (!fs.existsSync(queueDir)) return [];
  const files = fs.readdirSync(queueDir).filter((f) => f.endsWith('.json')).sort();
  const items = [];
  for (const file of files) {
    const full = path.join(queueDir, file);
    try {
      const parsed = JSON.parse(fs.readFileSync(full, 'utf8'));
      items.push({ ...parsed, _filePath: full });
    } catch {
      // Ignore corrupt partial files rather than crashing queue inspection.
    }
  }
  items.sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')));
  return items;
}

/** Update status of an existing queue item and persist with mode 600. */
export function setQueueItemStatus(item, status, extra = {}) {
  const updated = {
    ...item,
    status,
    updatedAt: new Date().toISOString(),
    ...extra,
  };
  const filePath = updated._filePath;
  const serializable = { ...updated };
  delete serializable._filePath;
  fs.writeFileSync(filePath, `${JSON.stringify(serializable, null, 2)}\n`, { mode: 0o600 });
  fs.chmodSync(filePath, 0o600);
  return { ...serializable, _filePath: filePath };
}

/**
 * Run the next eligible queued item.
 * Pending items are only eligible when BOTH options.auto and X_PUBLISH_AUTO=1 are set.
 */
export async function runQueue(options = {}) {
  if (options.auto && (options.scribePublish ?? process.env.DIARY_SCRIBE_PUBLISH) === '0') {
    return { ok: true, ran: false, reason: 'Auto-publish is disabled by DIARY_SCRIBE_PUBLISH=0' };
  }
  const queued = listQueue({ queueDir: options.queueDir });
  const items = options.id === undefined ? queued : queued.filter(item => item.id === options.id);
  const envAuto = (options.envAuto ?? process.env.X_PUBLISH_AUTO) === '1';
  const allowAutoPending = Boolean(options.auto && envAuto);

  const eligible = items.find(
    (item) => item.status === 'approved' || (allowAutoPending && item.status === 'pending' && !item.needsIan),
  );
  if (!eligible) {
    const pendingCount = items.filter((i) => i.status === 'pending').length;
    return {
      ok: true,
      ran: false,
      reason:
        pendingCount > 0 && !allowAutoPending
          ? `No approved items (${pendingCount} pending; run "x-queue.mjs review" or set --auto with X_PUBLISH_AUTO=1)`
          : 'No eligible items in queue',
    };
  }

  const res = await publishDraft(eligible.draft, {
    dryRun: Boolean(options.dryRun),
    scribePublish: options.scribePublish,
    skipUrlCheck: Boolean(options.skipUrlCheck),
    allowDuplicate: Boolean(options.allowDuplicate),
    transport: options.transport || 'auto',
    baseDir: options.baseDir || eligible.baseDir || process.cwd(),
    ledgerPath: options.ledgerPath,
    envPath: options.envPath,
    fetchFn: options.fetchFn,
    probeVideo: options.probeVideo,
    creds: options.creds,
    dailyCap: options.dailyCap,
    minSpacingMinutes: options.minSpacingMinutes,
    now: options.now,
  });

  if (res.ok && !options.dryRun) {
    setQueueItemStatus(eligible, 'published', {
      result: {
        transport: res.transport,
        rootTweetId: res.rootTweetId,
        tweetIds: res.tweetIds,
        linkReplyTweetId: res.linkReplyTweetId,
        publishedAt: res.publishedAt,
      },
    });
  }

  return { ok: res.ok, ran: true, id: eligible.id, dryRun: Boolean(options.dryRun), result: res };
}

function promptSingleKey(promptText) {
  return new Promise((resolve) => {
    process.stdout.write(promptText);
    if (process.stdin.isTTY && typeof process.stdin.setRawMode === 'function') {
      process.stdin.setRawMode(true);
      process.stdin.resume();
      const onData = (buf) => {
        process.stdin.setRawMode(false);
        process.stdin.pause();
        process.stdin.removeListener('data', onData);
        const key = buf.toString('utf8').toLowerCase();
        process.stdout.write(`${key === '\r' || key === '\n' ? '' : key}\n`);
        resolve(key.trim());
      };
      process.stdin.once('data', onData);
      return;
    }
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.once('line', (line) => {
      rl.close();
      resolve(line.trim().toLowerCase().slice(0, 1));
    });
  });
}

async function reviewQueue(options = {}) {
  const pending = listQueue({ queueDir: options.queueDir }).filter((i) => i.status === 'pending');
  if (pending.length === 0) {
    console.log('No pending items to review.');
    return;
  }

  for (const item of pending) {
    const firstPost = item.draft?.posts?.[0]?.text || '';
    console.log('\n----------------------------------------');
    console.log(`ID: ${item.id} | Lane: ${item.draft?.lane} | Posts: ${item.draft?.posts?.length || 0}`);
    item.draft?.posts?.forEach((p, idx) => {
      const mediaNote = p.media?.length ? ` [media: ${p.media.map((m) => m.path).join(', ')}]` : '';
      console.log(`  [${idx + 1}] ${p.text}${mediaNote}`);
    });
    if (item.draft?.blog_url) console.log(`  [link] ${item.draft.blog_url}`);
    console.log(`Preview hash: ${computeDraftHash(item.draft).slice(0, 12)} | Hook: ${firstPost.slice(0, 60)}`);

    let decided = false;
    while (!decided) {
      const key = await promptSingleKey('[y] approve  [p] publish now  [d] dry-run  [s] skip  [r] reject  [q] quit > ');
      if (key === 'y') {
        setQueueItemStatus(item, 'approved');
        console.log(`Approved ${item.id}.`);
        decided = true;
      } else if (key === 'r') {
        setQueueItemStatus(item, 'rejected');
        console.log(`Rejected ${item.id}.`);
        decided = true;
      } else if (key === 's' || key === '') {
        console.log(`Skipped ${item.id}.`);
        decided = true;
      } else if (key === 'd') {
        const dry = await publishDraft(item.draft, {
          dryRun: true,
          skipUrlCheck: Boolean(options.skipUrlCheck),
          baseDir: item.baseDir || process.cwd(),
        });
        console.log(dry.ok ? `Dry-run OK (${item.id})` : `Dry-run FAILED: ${dry.error}`);
      } else if (key === 'p') {
        const pub = await publishDraft(item.draft, {
          dryRun: false,
          transport: options.transport || 'auto',
          baseDir: item.baseDir || process.cwd(),
        });
        if (pub.ok) {
          setQueueItemStatus(item, 'published', { result: { rootTweetId: pub.rootTweetId, transport: pub.transport } });
          console.log(`Published ${item.id} via ${pub.transport}: rootTweetId=${pub.rootTweetId}`);
        } else {
          console.error(`Publish failed: ${pub.error}`);
        }
        decided = true;
      } else if (key === 'q') {
        console.log('Exiting review.');
        return;
      }
    }
  }
}

function parseCliArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const tok = argv[i];
    if (tok === '--id') {
      const id = argv[++i];
      if (!id || id.startsWith('--')) throw new Error('--id requires a queue item ID');
      args.id = id;
    } else if (tok === '--pack') args.pack = argv[++i];
    else if (tok === '--queue-dir') args.queueDir = argv[++i];
    else if (tok === '--base-dir') args.baseDir = argv[++i];
    else if (tok === '--transport') args.transport = argv[++i];
    else if (tok === '--skip-url-check') args.skipUrlCheck = true;
    else if (tok === '--allow-duplicate') args.allowDuplicate = true;
    else if (tok === '--auto') args.auto = true;
    else if (tok === '--dry-run') args.dryRun = true;
    else if (tok === '--help' || tok === '-h') args.help = true;
    else args._.push(tok);
  }
  return args;
}

async function main() {
  const args = parseCliArgs(process.argv.slice(2));
  const cmd = args._[0];
  if (args.help || !cmd) {
    console.log(
      [
        'Usage:',
        '  node bin/x-queue.mjs add [--pack <pack.json> | <draft.json>] [--skip-url-check] [--base-dir <dir>]',
        '  node bin/x-queue.mjs list',
        '  node bin/x-queue.mjs review',
        '  node bin/x-queue.mjs run [--auto] [--id <queue-id>] [--dry-run] [--transport auto|api|bird] [--skip-url-check]',
      ].join('\n'),
    );
    return;
  }

  if (cmd === 'add') {
    const source = args.pack || args._[1];
    if (!source) {
      console.error('Missing file path for add.');
      process.exit(1);
    }
    const raw = JSON.parse(fs.readFileSync(source, 'utf8'));
    const drafts = args.pack ? (Array.isArray(raw) ? raw : raw.items || []) : [raw];
    const added = await addToQueue(drafts, {
      queueDir: args.queueDir,
      baseDir: args.baseDir || process.cwd(),
      skipUrlCheck: Boolean(args.skipUrlCheck),
      allowDuplicate: Boolean(args.allowDuplicate),
    });
    for (const rec of added) {
      console.log(`QUEUED [${rec.id}] status=${rec.status} lane=${rec.draft.lane}`);
    }
  } else if (cmd === 'list') {
    const items = listQueue({ queueDir: args.queueDir });
    if (items.length === 0) {
      console.log('Queue is empty.');
      return;
    }
    for (const item of items) {
      const snippet = String(item.draft?.posts?.[0]?.text || '').replace(/\s+/g, ' ').slice(0, 72);
      console.log(`[${item.status}] ${item.id} (${item.draft?.lane}) — ${snippet}`);
    }
  } else if (cmd === 'review') {
    await reviewQueue(args);
  } else if (cmd === 'run') {
    const res = await runQueue(args);
    if (!res.ran) {
      console.log(res.reason);
      return;
    }
    if (!res.ok) {
      console.error(`RUN FAILED [${res.id}]: ${res.result?.error}`);
      process.exit(1);
    }
    if (res.dryRun) {
      console.log(`QUEUE DRY-RUN OK [${res.id}] lane=${res.result.preview?.lane}`);
    } else {
      console.log(`QUEUE PUBLISHED [${res.id}] rootTweetId=${res.result.rootTweetId}`);
    }
  } else {
    console.error(`Unknown subcommand: ${cmd}`);
    process.exit(1);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
