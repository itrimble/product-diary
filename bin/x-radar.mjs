#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { DEFAULT_CONFIG_DIR } from './x-publish.mjs';

export const DEFAULT_SEEN_REPLIES_PATH =
  process.env.X_SEEN_REPLIES_PATH || path.join(DEFAULT_CONFIG_DIR, 'x-seen-replies.json');

export const LANE_KEYWORDS = {
  'local-ai': [
    'strix halo',
    'llama.cpp',
    'gguf',
    'quantization',
    'tok/s',
    'tokens/s',
    'tokens per second',
    'iommu',
    'rocm',
    'vulkan',
    'vram',
    'unified memory',
    'speculative decoding',
    'draft model',
    'mcp',
    'local llm',
    'mlx',
    'bosgame',
    'agent workflow',
    'context window',
  ],
  'retro-recomp': [
    'recomp',
    'recompilation',
    'decompilation',
    'powerpc',
    'dolphin',
    'xbox',
    'nv2a',
    'shader',
    'steam deck',
    'frame time',
    '60fps',
    '60 fps',
    'butcher bay',
    'eternal darkness',
    'vulkan renderer',
    'game port',
    'riddick',
  ],
};

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'that',
  'this',
  'from',
  'into',
  'when',
  'what',
  'your',
  'have',
  'just',
  'more',
  'over',
  'after',
  'before',
  'about',
  'than',
]);

function extractListId(input) {
  const s = String(input || '').trim();
  const match = s.match(/lists\/(\d+)/);
  return match ? match[1] : s;
}

function extractTweetId(input) {
  const s = String(input || '').trim();
  const match = s.match(/status\/(\d+)/);
  return match ? match[1] : s;
}

/** Load concise post metadata + metric lines from posts/YYYY-MM-DD/*.md for radar reply grounding. */
export function loadBlogSnippets(postsDir = path.join(process.cwd(), 'posts')) {
  if (!fs.existsSync(postsDir)) return [];
  const snippets = [];
  const dayDirs = fs
    .readdirSync(postsDir)
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
    .sort()
    .reverse();

  for (const day of dayDirs) {
    const dayPath = path.join(postsDir, day);
    const files = fs.readdirSync(dayPath).filter((f) => f.endsWith('.md') && f !== 'index.md');
    for (const file of files) {
      const fullPath = path.join(dayPath, file);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const titleMatch = raw.match(/^title:\s*["']?(.+?)["']?$/m) || raw.match(/^#\s+(.+)$/m);
      const title = titleMatch ? titleMatch[1].trim() : file.replace(/\.md$/, '');
      const projectMatch = raw.match(/^project:\s*["']?(.+?)["']?$/m);
      const bodyText = raw.replace(/^---[\s\S]*?---\s*/, '');
      const words = `${title} ${projectMatch ? projectMatch[1] : ''} ${bodyText}`
        .toLowerCase()
        .split(/[^a-z0-9/.+-]+/)
        .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
      const firstFactLine =
        bodyText
          .split(/\r?\n/)
          .find((l) => /\d/.test(l) && l.trim().length > 25 && !l.trim().startsWith('![') && !l.trim().startsWith('#')) ||
        '';
      snippets.push({
        day,
        slug: file.replace(/\.md$/, ''),
        title,
        project: projectMatch ? projectMatch[1].trim() : '',
        keywords: Array.from(new Set(words)),
        factLine: firstFactLine.trim().slice(0, 180),
        path: path.relative(process.cwd(), fullPath),
      });
    }
  }
  return snippets;
}

/** Score a timeline tweet against Ian's lanes and match up to 2 grounded Product Diary snippets. */
export function scoreTweet(tweet, docs = []) {
  const text = String(tweet?.text || tweet?.full_text || '').trim();
  const lower = text.toLowerCase();
  const laneScores = {};
  const matchedKeywords = [];

  for (const [lane, kws] of Object.entries(LANE_KEYWORDS)) {
    let score = 0;
    for (const kw of kws) {
      if (lower.includes(kw)) {
        score += kw.includes(' ') ? 3 : 2;
        matchedKeywords.push(kw);
      }
    }
    laneScores[lane] = score;
  }

  let bestLane = 'local-ai';
  let bestLaneScore = -1;
  for (const [lane, sc] of Object.entries(laneScores)) {
    if (sc > bestLaneScore) {
      bestLaneScore = sc;
      bestLane = lane;
    }
  }

  let bonus = 0;
  if (text.includes('?')) bonus += 2;
  if (/\b\d+(?:\.\d+)?\s*(?:tok\/s|ms|fps|hz|gb|mb)\b/i.test(text)) bonus += 2;

  const tweetTokens = new Set(
    lower.split(/[^a-z0-9/.+-]+/).filter((w) => w.length >= 3 && !STOP_WORDS.has(w)),
  );
  const docMatches = docs
    .map((doc) => {
      const overlap = doc.keywords.filter((kw) => tweetTokens.has(kw));
      return { doc, overlapCount: overlap.length, overlap };
    })
    .filter((m) => m.overlapCount > 0)
    .sort((a, b) => b.overlapCount - a.overlapCount)
    .slice(0, 2);

  const totalScore = Math.max(0, bestLaneScore) + bonus + (docMatches[0]?.overlapCount ? 1 : 0);
  return {
    id: String(tweet?.id || tweet?.id_str || ''),
    author: tweet?.author?.username || tweet?.user?.screen_name || tweet?.author || 'unknown',
    text,
    lane: bestLane,
    score: totalScore,
    matchedKeywords: Array.from(new Set(matchedKeywords)),
    suggestedDocs: docMatches.map((m) => ({
      ref: `${m.doc.day}/${m.doc.slug}`,
      title: m.doc.title,
      factLine: m.doc.factLine,
    })),
  };
}

/** Deduplicate incoming reply IDs against persisted seen state and persist unseen IDs with mode 600. */
export function dedupeNewReplies(replies, seenPath = DEFAULT_SEEN_REPLIES_PATH) {
  let state = { seenIds: [] };
  if (fs.existsSync(seenPath)) {
    const raw = fs.readFileSync(seenPath, 'utf8').trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      state.seenIds = Array.isArray(parsed.seenIds) ? parsed.seenIds.map(String) : [];
    }
  }
  const seenSet = new Set(state.seenIds);
  const unseen = [];
  for (const r of replies || []) {
    const id = String(r?.id || r?.id_str || '').trim();
    if (!id || seenSet.has(id)) continue;
    seenSet.add(id);
    unseen.push(r);
  }

  fs.mkdirSync(path.dirname(seenPath), { recursive: true, mode: 0o700 });
  const updated = {
    updatedAt: new Date().toISOString(),
    seenIds: Array.from(seenSet).slice(-5000),
  };
  fs.writeFileSync(seenPath, `${JSON.stringify(updated, null, 2)}\n`, { mode: 0o600 });
  fs.chmodSync(seenPath, 0o600);
  return unseen;
}

function readTweetsFromBirdOrFixture(birdArgs, fixturePath) {
  const raw = fixturePath
    ? fs.readFileSync(fixturePath, 'utf8')
    : execFileSync('bird', birdArgs, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : parsed.tweets || parsed.data || [];
}

function formatScanReport(listLabel, scored) {
  const lines = [
    `# Core List Reply Targets (${listLabel})`,
    '',
    '> **MONTH-1 RULE:** Reply with real benchmark numbers, code snippets, or reproducible checks ONLY. Do NOT link your own projects during Month 1.',
    '',
  ];
  if (scored.length === 0) {
    lines.push('No matching lane targets found in the scanned window.');
    return lines.join('\n');
  }
  scored.forEach((item, idx) => {
    lines.push(`## ${idx + 1}. @${item.author} (score=${item.score}, lane=${item.lane})`);
    lines.push(`- Tweet ID: \`${item.id}\``);
    lines.push(`- Text: ${item.text.replace(/\s+/g, ' ').slice(0, 220)}`);
    if (item.matchedKeywords.length) {
      lines.push(`- Keywords: ${item.matchedKeywords.join(', ')}`);
    }
    if (item.suggestedDocs.length) {
      for (const d of item.suggestedDocs) {
        lines.push(`- Grounded data (${d.ref}): ${d.title}${d.factLine ? ` — "${d.factLine}"` : ''}`);
      }
    }
    lines.push('');
  });
  return lines.join('\n');
}

function notifyUser(title, message) {
  const notifyScript = path.join(os.homedir(), 'bin', 'notify.sh');
  if (fs.existsSync(notifyScript)) {
    try {
      execFileSync('bash', [notifyScript, title, message], { stdio: 'ignore' });
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

function parseCliArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const tok = argv[i];
    if (tok === '--list') args.list = argv[++i];
    else if (tok === '--limit') args.limit = Number(argv[++i]);
    else if (tok === '--out') args.out = argv[++i];
    else if (tok === '--from-json') args.fromJson = argv[++i];
    else if (tok === '--posts-dir') args.postsDir = argv[++i];
    else if (tok === '--tweet') args.tweet = argv[++i];
    else if (tok === '--seen-path') args.seenPath = argv[++i];
    else if (tok === '--interval') args.interval = Number(argv[++i]);
    else if (tok === '--once') args.once = true;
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
        '  node bin/x-radar.mjs scan --list <id-or-url> [--limit 20] [--out <path>] [--from-json <fixture.json>]',
        '  node bin/x-radar.mjs watch --tweet <id-or-url> [--once] [--interval 300] [--from-json <fixture.json>]',
      ].join('\n'),
    );
    return;
  }

  if (cmd === 'scan') {
    if (!args.list && !args.fromJson) {
      console.error('scan requires --list <id-or-url> or --from-json <fixture>');
      process.exit(1);
    }
    const listId = extractListId(args.list || 'fixture');
    const limit = Number.isFinite(args.limit) ? args.limit : 20;
    const tweets = readTweetsFromBirdOrFixture(['list-timeline', listId, '-n', String(limit), '--json'], args.fromJson);
    const docs = loadBlogSnippets(args.postsDir || path.join(process.cwd(), 'posts'));
    const scored = tweets
      .map((t) => scoreTweet(t, docs))
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    const report = formatScanReport(listId, scored);
    if (args.out) {
      fs.mkdirSync(path.dirname(args.out), { recursive: true });
      fs.writeFileSync(args.out, `${report}\n`, 'utf8');
    }
    console.log(report);
  } else if (cmd === 'watch') {
    if (!args.tweet && !args.fromJson) {
      console.error('watch requires --tweet <id-or-url> or --from-json <fixture>');
      process.exit(1);
    }
    const tweetId = extractTweetId(args.tweet || 'fixture');
    const seenPath = args.seenPath || DEFAULT_SEEN_REPLIES_PATH;
    const intervalMs = (Number.isFinite(args.interval) ? args.interval : 300) * 1000;

    const checkOnce = () => {
      const replies = readTweetsFromBirdOrFixture(['replies', tweetId, '--json'], args.fromJson);
      const unseen = dedupeNewReplies(replies, seenPath);
      if (unseen.length > 0) {
        const preview = unseen
          .map((r) => `@${r.author?.username || r.user?.screen_name || 'user'}: ${String(r.text || '').slice(0, 100)}`)
          .join('\n');
        console.log(`NEW REPLIES (${unseen.length}) on ${tweetId}:\n${preview}`);
        notifyUser(`X Reply Alert (${unseen.length})`, `New replies on tweet ${tweetId}: ${preview.slice(0, 120)}`);
      } else {
        console.log(`No new replies on ${tweetId}.`);
      }
    };

    checkOnce();
    if (!args.once) {
      setInterval(checkOnce, intervalMs);
    }
  } else {
    console.error(`Unknown subcommand: ${cmd}`);
    process.exit(1);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
