#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const DEFAULT_CONFIG_DIR = path.join(os.homedir(), '.config', 'product-diary');
export const DEFAULT_X_ENV_PATH = process.env.X_ENV_PATH || path.join(DEFAULT_CONFIG_DIR, 'x-env');
export const DEFAULT_LEDGER_PATH = process.env.X_LEDGER_PATH || path.join(DEFAULT_CONFIG_DIR, 'x-ledger.json');
export const DEFAULT_OAUTH2_SCOPES = ['tweet.read', 'tweet.write', 'users.read', 'media.write', 'offline.access'];
export const DEFAULT_OAUTH2_REDIRECT_URI = 'http://127.0.0.1:8080/callback';

export const MAX_POST_LENGTH = 280;
export const MAX_THREAD_POSTS = 10;
export const MAX_MEDIA_PER_POST = 4;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_GIF_BYTES = 15 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 512 * 1024 * 1024;
export const MAX_VIDEO_SECONDS = 140;
export const MIN_TAKEAWAY_LENGTH = 12;
export const MAX_TAKEAWAY_LENGTH = 200;

export const BANNED_WORDS = [
  'delve',
  'testament',
  'tapestry',
  'game-changer',
  'revolutionary',
  'seamlessly',
  'groundbreaking',
  'synergy',
  'unleash',
  'supercharge',
  'ever-evolving',
  'cutting-edge',
];

export const BANNED_PHRASES = [
  "it's worth noting",
  'it is worth noting',
  'in conclusion',
  'unlock the power',
  'dive deep',
  'deep dive into',
  'not verified:',
  'what i would tell you',
  'notably,',
  'furthermore,',
  'moreover,',
];

export const SECRET_PATTERNS = [
  { name: 'AWS key', regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'GitHub token', regex: /\bgh[pousr]_[A-Za-z0-9_]{20,}\b/ },
  { name: 'Anthropic key', regex: /\bsk-ant-[A-Za-z0-9_-]{16,}\b/ },
  { name: 'API secret key', regex: /\bsk-[A-Za-z0-9_-]{20,}\b/ },
  { name: 'HuggingFace token', regex: /\bhf_[A-Za-z0-9]{20,}\b/ },
  { name: 'Slack token', regex: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/ },
  { name: 'Private key block', regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: 'Bearer token', regex: /\bbearer\s+[A-Za-z0-9._-]{20,}\b/i },
  { name: 'X API credential assignment', regex: /\bX_(?:API_SECRET|ACCESS_TOKEN_SECRET)\s*=\s*['"]?[A-Za-z0-9_-]{12,}/ },
];

export const INTERNAL_PATTERNS = [
  { name: 'RFC1918 10.x IP', regex: /\b10\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/ },
  { name: 'RFC1918 192.168.x IP', regex: /\b192\.168\.\d{1,3}\.\d{1,3}\b/ },
  { name: 'RFC1918 172.16-31.x IP', regex: /\b172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}\b/ },
  { name: 'Tailscale CGNAT IP', regex: /\b100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3}\b/ },
  { name: 'Private macOS user path', regex: /\/Users\/[A-Za-z0-9._-]+\// },
  { name: 'Private Linux home path', regex: /\/home\/[A-Za-z0-9._-]+\// },
];

// Restricted items from site-templates/docs/CATALOG.md that must never be promoted publicly.
export const CATALOG_RESTRICTED_PATTERNS = [
  { name: 'Astral Forge', regex: /\bastral[\s_-]*forge\b/i },
  { name: 'yolkSouls / Stanley Parable research', regex: /\b(?:yolksouls|stanley[\s_-]*parable)\b/i },
  { name: 'Hotdog City', regex: /\bhotdog[\s_-]*city\b/i },
  { name: 'Leaving Kentucky', regex: /\bleaving[\s_-]*kentucky\b/i },
  { name: 'Pocket Genie', regex: /\bpocket[\s_-]*genie\b/i },
  { name: 'Prism Shift', regex: /\bprism[\s_-]*shift\b/i },
];

const URL_REGEX = /https?:\/\/\S+/i;

/** Percent-encode per RFC 3986 for OAuth 1.0a signature calculation. */
export function percentEncode(value) {
  return encodeURIComponent(String(value)).replace(
    /[!'()*]/g,
    (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

/**
 * Compute an OAuth 1.0a HMAC-SHA1 Authorization header.
 * For multipart/form-data requests, omit body fields and pass only query params (or {}).
 */
export function buildOAuth1Header({ method, url, params = {}, creds }) {
  if (!creds?.apiKey || !creds?.apiSecret || !creds?.accessToken || !creds?.accessTokenSecret) {
    throw new Error('Missing required OAuth 1.0a credentials');
  }
  const parsedUrl = new URL(url);
  const baseUrl = `${parsedUrl.origin}${parsedUrl.pathname}`;
  const oauthParams = {
    oauth_consumer_key: creds.apiKey,
    oauth_nonce: creds.nonce || crypto.randomBytes(16).toString('hex'),
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: String(creds.timestamp || Math.floor(Date.now() / 1000)),
    oauth_token: creds.accessToken,
    oauth_version: '1.0',
  };

  const pairs = [];
  for (const [k, v] of parsedUrl.searchParams.entries()) {
    pairs.push([percentEncode(k), percentEncode(v)]);
  }
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) {
      pairs.push([percentEncode(k), percentEncode(v)]);
    }
  }
  for (const [k, v] of Object.entries(oauthParams)) {
    pairs.push([percentEncode(k), percentEncode(v)]);
  }
  pairs.sort((a, b) => (a[0] === b[0] ? (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0) : a[0] < b[0] ? -1 : 1));

  const paramString = pairs.map(([k, v]) => `${k}=${v}`).join('&');
  const signatureBase = [method.toUpperCase(), percentEncode(baseUrl), percentEncode(paramString)].join('&');
  const signingKey = `${percentEncode(creds.apiSecret)}&${percentEncode(creds.accessTokenSecret)}`;
  const signature = crypto.createHmac('sha1', signingKey).update(signatureBase).digest('base64');

  const headerParams = { ...oauthParams, oauth_signature: signature };
  const headerBody = Object.keys(headerParams)
    .sort()
    .map((k) => `${percentEncode(k)}="${percentEncode(headerParams[k])}"`)
    .join(', ');
  return `OAuth ${headerBody}`;
}

/** Persist updated key/value pairs into a mode-600 env file atomically, preserving untouched keys. */
export function saveXEnvUpdates(envPath = DEFAULT_X_ENV_PATH, updates = {}) {
  const dir = path.dirname(envPath);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const existingLines = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8').split(/\r?\n/) : [];
  const remaining = { ...updates };
  const output = [];

  for (const line of existingLines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#') || !trimmed.includes('=')) {
      if (line !== '') output.push(line);
      continue;
    }
    const key = trimmed.slice(0, trimmed.indexOf('=')).trim();
    if (Object.prototype.hasOwnProperty.call(remaining, key)) {
      if (remaining[key] !== undefined && remaining[key] !== null) {
        output.push(`${key}=${remaining[key]}`);
      }
      delete remaining[key];
    } else {
      output.push(line);
    }
  }

  for (const [key, val] of Object.entries(remaining)) {
    if (val !== undefined && val !== null) {
      output.push(`${key}=${val}`);
    }
  }

  const tmpPath = `${envPath}.tmp-${process.pid}`;
  fs.writeFileSync(tmpPath, `${output.join('\n')}\n`, { mode: 0o600 });
  fs.chmodSync(tmpPath, 0o600);
  fs.renameSync(tmpPath, envPath);
}

/** Load X API credentials from a mode-600 env file, refusing looser permissions. */
export function loadXEnv(envPath = DEFAULT_X_ENV_PATH) {
  if (!fs.existsSync(envPath)) {
    return null;
  }
  const stat = fs.statSync(envPath);
  const mode = stat.mode & 0o777;
  if (mode !== 0o600) {
    throw new Error(`Refusing to read ${envPath}: file mode is ${mode.toString(8)}, expected 600`);
  }
  const raw = fs.readFileSync(envPath, 'utf8');
  const values = {};
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    values[key] = val;
  }

  const hasOAuth2 =
    Boolean(values.X_OAUTH2_ACCESS_TOKEN) || Boolean(values.X_OAUTH2_REFRESH_TOKEN && values.X_CLIENT_ID);
  if (hasOAuth2) {
    if (values.X_OAUTH2_REFRESH_TOKEN && !values.X_CLIENT_ID) {
      throw new Error(`${envPath} has X_OAUTH2_REFRESH_TOKEN without X_CLIENT_ID`);
    }
    return {
      authType: 'oauth2',
      clientId: values.X_CLIENT_ID || '',
      clientSecret: values.X_CLIENT_SECRET || '',
      oauth2AccessToken: values.X_OAUTH2_ACCESS_TOKEN || '',
      oauth2RefreshToken: values.X_OAUTH2_REFRESH_TOKEN || '',
      oauth2ExpiresAt: values.X_OAUTH2_EXPIRES_AT || '',
      handle: values.X_HANDLE || '',
      envPath,
    };
  }

  const creds = {
    authType: 'oauth1',
    apiKey: values.X_API_KEY || '',
    apiSecret: values.X_API_SECRET || '',
    accessToken: values.X_ACCESS_TOKEN || '',
    accessTokenSecret: values.X_ACCESS_TOKEN_SECRET || '',
    handle: values.X_HANDLE || '',
    envPath,
  };
  if (!creds.apiKey || !creds.apiSecret || !creds.accessToken || !creds.accessTokenSecret) {
    throw new Error(
      `${envPath} is missing complete OAuth 2.0 (X_CLIENT_ID, X_CLIENT_SECRET, X_OAUTH2_ACCESS_TOKEN, X_OAUTH2_REFRESH_TOKEN) or legacy OAuth 1.0a (X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_TOKEN_SECRET) credentials`,
    );
  }
  return creds;
}

/** Refresh an OAuth 2.0 User Context token and persist rotated tokens immediately. */
export async function refreshOAuth2Token(creds, options = {}) {
  const fetchFn = options.fetchFn || globalThis.fetch;
  if (!creds?.oauth2RefreshToken) {
    throw new Error('Cannot refresh OAuth 2.0 token without X_OAUTH2_REFRESH_TOKEN');
  }
  if (!creds?.clientId) {
    throw new Error('Cannot refresh OAuth 2.0 token without X_CLIENT_ID');
  }

  const headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: creds.oauth2RefreshToken,
  });
  if (creds.clientSecret) {
    const basic = Buffer.from(`${creds.clientId}:${creds.clientSecret}`).toString('base64');
    headers.Authorization = `Basic ${basic}`;
  } else {
    body.set('client_id', creds.clientId);
  }

  const res = await fetchFn('https://api.x.com/2/oauth2/token', {
    method: 'POST',
    headers,
    body,
  });
  if (!res.ok) {
    throw new Error(`X OAuth 2.0 token refresh failed (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  if (!data?.access_token) {
    throw new Error('X OAuth 2.0 token refresh response did not include access_token');
  }

  const expiresInSec = Number(data.expires_in) || 7200;
  const oauth2ExpiresAt = new Date(Date.now() + Math.max(60, expiresInSec - 60) * 1000).toISOString();
  creds.oauth2AccessToken = data.access_token;
  if (data.refresh_token) {
    creds.oauth2RefreshToken = data.refresh_token;
  }
  creds.oauth2ExpiresAt = oauth2ExpiresAt;

  const targetEnvPath = options.envPath || creds.envPath;
  if (targetEnvPath) {
    saveXEnvUpdates(targetEnvPath, {
      X_OAUTH2_ACCESS_TOKEN: creds.oauth2AccessToken,
      ...(data.refresh_token ? { X_OAUTH2_REFRESH_TOKEN: data.refresh_token } : {}),
      X_OAUTH2_EXPIRES_AT: oauth2ExpiresAt,
    });
  }

  return creds;
}

async function oauth2Fetch(url, init = {}, creds, options = {}) {
  const fetchFn = options.fetchFn || globalThis.fetch;
  const expiresMs = creds.oauth2ExpiresAt ? Date.parse(creds.oauth2ExpiresAt) : NaN;
  const isExpired = Number.isFinite(expiresMs) && Date.now() >= expiresMs;
  if ((!creds.oauth2AccessToken || isExpired) && creds.oauth2RefreshToken) {
    await refreshOAuth2Token(creds, options);
  }

  const withBearer = () => ({
    ...init,
    headers: {
      ...(init.headers || {}),
      Authorization: `Bearer ${creds.oauth2AccessToken}`,
    },
  });

  let res = await fetchFn(url, withBearer());
  if (res.status === 401 && creds.oauth2RefreshToken) {
    await refreshOAuth2Token(creds, options);
    res = await fetchFn(url, withBearer());
  }
  return res;
}

/** Generate a PKCE S256 verifier, challenge, and CSRF state token. */
export function createPkcePair() {
  const codeVerifier = crypto.randomBytes(32).toString('base64url');
  const codeChallenge = crypto.createHash('sha256').update(codeVerifier).digest('base64url');
  const state = crypto.randomBytes(16).toString('hex');
  return { codeVerifier, codeChallenge, state };
}

/** Build the X OAuth 2.0 PKCE authorization URL. */
export function buildOAuth2AuthorizeUrl({
  clientId,
  redirectUri = DEFAULT_OAUTH2_REDIRECT_URI,
  scopes = DEFAULT_OAUTH2_SCOPES,
  state,
  codeChallenge,
}) {
  if (!clientId) throw new Error('clientId is required for buildOAuth2AuthorizeUrl');
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: Array.isArray(scopes) ? scopes.join(' ') : String(scopes),
    state,
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
  });
  return `https://x.com/i/oauth2/authorize?${params.toString()}`;
}

/** Exchange an OAuth 2.0 PKCE authorization code for tokens and persist atomically at mode 600. */
export async function exchangeOAuth2Code({
  code,
  codeVerifier,
  redirectUri = DEFAULT_OAUTH2_REDIRECT_URI,
  creds,
  envPath = DEFAULT_X_ENV_PATH,
  fetchFn = globalThis.fetch,
}) {
  if (!code || !codeVerifier) {
    throw new Error('Both code and codeVerifier are required for exchangeOAuth2Code');
  }
  if (!creds?.clientId) {
    throw new Error('X_CLIENT_ID is required in creds or x-env');
  }

  const headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
  const body = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: redirectUri,
    code_verifier: codeVerifier,
    client_id: creds.clientId,
  });
  if (creds.clientSecret) {
    const basic = Buffer.from(`${creds.clientId}:${creds.clientSecret}`).toString('base64');
    headers.Authorization = `Basic ${basic}`;
  }

  const res = await fetchFn('https://api.x.com/2/oauth2/token', {
    method: 'POST',
    headers,
    body,
  });
  if (!res.ok) {
    throw new Error(`X OAuth 2.0 code exchange failed (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  if (!data?.access_token) {
    throw new Error('X OAuth 2.0 token response did not include access_token');
  }

  const expiresInSec = Number(data.expires_in) || 7200;
  const expiresAt = new Date(Date.now() + Math.max(60, expiresInSec - 60) * 1000).toISOString();
  const scopes = data.scope || DEFAULT_OAUTH2_SCOPES.join(' ');

  if (envPath) {
    saveXEnvUpdates(envPath, {
      X_OAUTH2_ACCESS_TOKEN: data.access_token,
      ...(data.refresh_token ? { X_OAUTH2_REFRESH_TOKEN: data.refresh_token } : {}),
      X_OAUTH2_EXPIRES_AT: expiresAt,
      X_OAUTH2_SCOPES: scopes,
    });
  }

  return { ok: true, scopes, expiresAt };
}

/** Compute deterministic SHA-256 content hash for duplicate prevention. */
export function computeDraftHash(draft) {
  const payload = JSON.stringify({
    posts: (Array.isArray(draft.posts) ? draft.posts : []).map((p) => String(p?.text || '').trim()),
    blog_url: String(draft.blog_url || '').trim(),
    link_reply: String(draft.link_reply || '').trim(),
  });
  return crypto.createHash('sha256').update(payload).digest('hex');
}

/** Read the published ledger JSON, returning an empty ledger when not yet created. */
export function loadLedger(ledgerPath = DEFAULT_LEDGER_PATH) {
  if (!fs.existsSync(ledgerPath)) {
    return { version: 1, entries: [] };
  }
  const raw = fs.readFileSync(ledgerPath, 'utf8').trim();
  if (!raw) return { version: 1, entries: [] };
  const parsed = JSON.parse(raw);
  return {
    version: parsed.version || 1,
    entries: Array.isArray(parsed.entries) ? parsed.entries : [],
  };
}

/** Append a published record to the ledger and enforce mode 600 on disk. */
export function recordPublished(ledgerPath = DEFAULT_LEDGER_PATH, entry) {
  const dir = path.dirname(ledgerPath);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const ledger = loadLedger(ledgerPath);
  ledger.entries.push({
    ...entry,
    publishedAt: entry.publishedAt || new Date().toISOString(),
  });
  fs.writeFileSync(ledgerPath, `${JSON.stringify(ledger, null, 2)}\n`, { mode: 0o600 });
  fs.chmodSync(ledgerPath, 0o600);
  return ledger;
}

/** Check daily cap and minimum spacing between published items. */
export function checkPacing(ledger, options = {}) {
  const dailyCap = options.dailyCap ?? 2;
  const minSpacingMinutes = options.minSpacingMinutes ?? 180;
  const now = options.now ? new Date(options.now) : new Date();
  const todayStr = now.toISOString().slice(0, 10);

  const publishedEntries = (ledger?.entries || []).filter((e) => e && e.publishedAt);
  const todayEntries = publishedEntries.filter((e) => new Date(e.publishedAt).toISOString().slice(0, 10) === todayStr);
  const reasons = [];

  if (todayEntries.length >= dailyCap) {
    reasons.push(`Daily cap reached (${todayEntries.length}/${dailyCap} posts on ${todayStr})`);
  }

  let minutesSinceLast = null;
  if (publishedEntries.length > 0) {
    const latestMs = Math.max(...publishedEntries.map((e) => new Date(e.publishedAt).getTime()));
    minutesSinceLast = (now.getTime() - latestMs) / 60000;
    if (minutesSinceLast >= 0 && minutesSinceLast < minSpacingMinutes) {
      reasons.push(
        `Minimum spacing not met (${Math.floor(minutesSinceLast)}m elapsed; requires ${minSpacingMinutes}m)`,
      );
    }
  }

  return {
    ok: reasons.length === 0,
    reasons,
    todayCount: todayEntries.length,
    dailyCap,
    minutesSinceLast,
    minSpacingMinutes,
  };
}

/** Probe an MP4 file using ffprobe, returning codec, pixel format, and duration. */
export function defaultProbeVideo(absPath) {
  try {
    const stdout = execFileSync(
      'ffprobe',
      [
        '-v',
        'error',
        '-select_streams',
        'v:0',
        '-show_entries',
        'stream=codec_name,pix_fmt,width,height,duration',
        '-of',
        'json',
        absPath,
      ],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
    );
    const parsed = JSON.parse(stdout);
    const stream = parsed?.streams?.[0];
    if (!stream) {
      return { ok: false, error: `No video stream found in ${absPath}` };
    }
    return {
      ok: true,
      codec_name: stream.codec_name,
      pix_fmt: stream.pix_fmt,
      width: Number(stream.width),
      height: Number(stream.height),
      duration: Number(stream.duration),
    };
  } catch (err) {
    if (err.code === 'ENOENT') {
      // Allow environments without ffprobe (e.g. minimal Linux CI runners) to verify container magic bytes.
      const fd = fs.openSync(absPath, 'r');
      try {
        const header = Buffer.alloc(16);
        const bytesRead = fs.readSync(fd, header, 0, 16, 0);
        if (bytesRead >= 12 && header.subarray(4, 8).toString('ascii') === 'ftyp') {
          return { ok: true, skippedProbe: true };
        }
        return { ok: false, error: `Invalid MP4 header in ${absPath} (ffprobe unavailable)` };
      } finally {
        fs.closeSync(fd);
      }
    }
    return { ok: false, error: `ffprobe failed on ${absPath}: ${err.message}` };
  }
}

/** Lowercase, strip everything but letters/digits, collapse runs to single spaces. */
function normalizeForMatch(text) {
  return String(text).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
}

export function takeawayProblem(value) {
  const text = typeof value === 'string' ? value.trim() : '';
  if (!text) return 'Draft requires a "takeaway": one sentence stating the rule the reader can steal';
  if (text.length < MIN_TAKEAWAY_LENGTH || text.length > MAX_TAKEAWAY_LENGTH) {
    return `takeaway must be ${MIN_TAKEAWAY_LENGTH}-${MAX_TAKEAWAY_LENGTH} characters (got ${text.length})`;
  }
  if (URL_REGEX.test(text)) return 'takeaway must not contain a URL';
  if (!normalizeForMatch(text)) return 'takeaway must contain words';
  return null;
}

function scanTextForIssues(label, text, errors) {
  for (const pat of SECRET_PATTERNS) {
    if (pat.regex.test(text)) {
      errors.push(`${label} matched secret pattern (${pat.name})`);
    }
  }
  for (const pat of INTERNAL_PATTERNS) {
    if (pat.regex.test(text)) {
      errors.push(`${label} matched private/internal pattern (${pat.name})`);
    }
  }
  for (const pat of CATALOG_RESTRICTED_PATTERNS) {
    if (pat.regex.test(text)) {
      errors.push(`${label} references restricted CATALOG item (${pat.name})`);
    }
  }
  const lower = text.toLowerCase();
  for (const word of BANNED_WORDS) {
    const wordRegex = new RegExp(`\\b${word.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i');
    if (wordRegex.test(text)) {
      errors.push(`${label} uses banned AI word "${word}"`);
    }
  }
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) {
      errors.push(`${label} uses banned phrase "${phrase}"`);
    }
  }
}

export function resolveLinkReplyText(draft) {
  if (draft.link_reply && String(draft.link_reply).trim()) {
    return String(draft.link_reply).trim();
  }
  if (draft.blog_url && String(draft.blog_url).trim()) {
    return `Full write-up and measured numbers: ${String(draft.blog_url).trim()}`;
  }
  return null;
}

/**
 * Run all 7 validation gates on an X draft payload before live publish or dry-run.
 * Returns { ok, hash, errors, warnings, checks }.
 */
export async function validateXDraft(draft, options = {}) {
  const errors = [];
  const warnings = [];
  const baseDir = options.baseDir || process.cwd();
  const fetchFn = options.fetchFn || globalThis.fetch;
  const probeVideo = options.probeVideo || defaultProbeVideo;

  // Gate 1: Shape, 280-char limit, & Link-in-Reply hygiene
  if (!draft || typeof draft !== 'object') {
    return { ok: false, hash: null, errors: ['Draft must be a JSON object'], warnings, checks: {} };
  }
  if (!draft.lane || typeof draft.lane !== 'string' || !draft.lane.trim()) {
    errors.push('Draft requires a non-empty string "lane"');
  }
  if (!Array.isArray(draft.posts) || draft.posts.length === 0) {
    errors.push('Draft requires a non-empty "posts" array');
  } else {
    if (draft.posts.length > MAX_THREAD_POSTS) {
      errors.push(`Thread exceeds ${MAX_THREAD_POSTS} posts (got ${draft.posts.length})`);
    }
    draft.posts.forEach((post, idx) => {
      const label = `posts[${idx}]`;
      if (!post || typeof post.text !== 'string' || !post.text.trim()) {
        errors.push(`${label}.text must be a non-empty string`);
        return;
      }
      if (post.text.length > MAX_POST_LENGTH) {
        errors.push(`${label}.text exceeds ${MAX_POST_LENGTH} characters (${post.text.length})`);
      }
      if (idx === 0 && URL_REGEX.test(post.text)) {
        errors.push('posts[0].text must not contain a URL; move the blog link to blog_url / link_reply');
      }
      if (post.media !== undefined && !Array.isArray(post.media)) {
        errors.push(`${label}.media must be an array when provided`);
      } else if (Array.isArray(post.media) && post.media.length > MAX_MEDIA_PER_POST) {
        errors.push(`${label}.media exceeds ${MAX_MEDIA_PER_POST} items`);
      }
    });
  }

  const linkReplyText = resolveLinkReplyText(draft);
  if (linkReplyText && linkReplyText.length > MAX_POST_LENGTH) {
    errors.push(`link_reply exceeds ${MAX_POST_LENGTH} characters (${linkReplyText.length})`);
  }

  // Gate 2: Content / privacy / secrets / anti-AI voice / Stranger Test
  if (Array.isArray(draft.posts)) {
    draft.posts.forEach((post, idx) => {
      if (typeof post?.text === 'string') {
        scanTextForIssues(`posts[${idx}].text`, post.text, errors);
        if (idx === 0 && /(?:^|\s)\/[a-z][a-z0-9]*-[a-z0-9-]+\b/i.test(post.text)) {
          errors.push(
            'posts[0].text opens or uses an internal slash command (/foo-bar); lead with the plain-English problem instead',
          );
        }
      }
    });
  }
  if (linkReplyText) {
    scanTextForIssues('link_reply', linkReplyText, errors);
  }

  // Gate 3: Media existence, alt text (>= 3 words), CATALOG restricted blocks, MP4 codec/size
  if (Array.isArray(draft.posts)) {
    draft.posts.forEach((post, idx) => {
      if (!Array.isArray(post?.media)) return;
      let videoCount = 0;
      post.media.forEach((item, mIdx) => {
        const mLabel = `posts[${idx}].media[${mIdx}]`;
        if (!item || typeof item.path !== 'string' || !item.path.trim()) {
          errors.push(`${mLabel}.path is required`);
          return;
        }
        for (const pat of CATALOG_RESTRICTED_PATTERNS) {
          if (pat.regex.test(item.path)) {
            errors.push(`${mLabel}.path references restricted CATALOG item (${pat.name})`);
          }
        }
        const words = typeof item.alt === 'string' ? item.alt.trim().split(/\s+/).filter(Boolean) : [];
        if (words.length < 3) {
          errors.push(`${mLabel}.alt must contain at least 3 descriptive words`);
        } else {
          scanTextForIssues(`${mLabel}.alt`, item.alt, errors);
        }

        const absPath = path.isAbsolute(item.path) ? item.path : path.resolve(baseDir, item.path);
        if (!fs.existsSync(absPath)) {
          errors.push(`${mLabel}.path does not exist: ${item.path}`);
          return;
        }
        const stat = fs.statSync(absPath);
        if (stat.size <= 0) {
          errors.push(`${mLabel}.path is empty: ${item.path}`);
          return;
        }
        const ext = path.extname(absPath).toLowerCase();
        if (ext === '.mp4') {
          videoCount += 1;
          if (stat.size > MAX_VIDEO_BYTES) {
            errors.push(`${mLabel} exceeds ${MAX_VIDEO_BYTES} bytes (${stat.size})`);
          }
          if (!options.skipMediaProbe) {
            const probe = probeVideo(absPath);
            if (!probe.ok) {
              errors.push(`${mLabel} video check failed: ${probe.error}`);
            } else if (probe.skippedProbe) {
              warnings.push(`${mLabel}: ffprobe unavailable; verified MP4 ftyp header only`);
            } else {
              if (probe.codec_name !== 'h264') {
                errors.push(`${mLabel} video codec must be h264 (got ${probe.codec_name})`);
              }
              if (probe.pix_fmt !== 'yuv420p') {
                errors.push(`${mLabel} pixel format must be yuv420p (got ${probe.pix_fmt})`);
              }
              if (!(probe.duration > 0 && probe.duration <= MAX_VIDEO_SECONDS)) {
                errors.push(`${mLabel} duration must be between 0 and ${MAX_VIDEO_SECONDS}s (got ${probe.duration})`);
              }
            }
          }
        } else if (ext === '.gif') {
          if (stat.size > MAX_GIF_BYTES) {
            errors.push(`${mLabel} GIF exceeds 15 MB (${stat.size} bytes)`);
          }
        } else if (['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) {
          if (stat.size > MAX_IMAGE_BYTES) {
            errors.push(`${mLabel} image exceeds 5 MB (${stat.size} bytes)`);
          }
        } else {
          errors.push(`${mLabel} has unsupported media extension "${ext}"`);
        }
      });
      if (videoCount > 1 || (videoCount === 1 && post.media.length > 1)) {
        errors.push(`posts[${idx}].media cannot combine multiple videos or mix video with images`);
      }
    });
  }

  // Gate 4: Live HTTP 2xx/3xx check on blog_url
  let urlStatus = null;
  if (draft.blog_url) {
    let parsed;
    try {
      parsed = new URL(draft.blog_url);
      if (parsed.protocol !== 'https:') {
        errors.push(`blog_url must use https:// (got ${draft.blog_url})`);
      }
    } catch {
      errors.push(`blog_url is not a valid URL: ${draft.blog_url}`);
      parsed = null;
    }
    if (parsed && parsed.protocol === 'https:' && !options.skipUrlCheck) {
      try {
        let res = await fetchFn(draft.blog_url, {
          method: 'HEAD',
          redirect: 'follow',
          signal: AbortSignal.timeout(8000),
        });
        if (res.status === 405 || res.status === 501) {
          res = await fetchFn(draft.blog_url, {
            method: 'GET',
            redirect: 'follow',
            signal: AbortSignal.timeout(8000),
          });
        }
        urlStatus = res.status;
        if (!(res.status >= 200 && res.status < 400)) {
          errors.push(`blog_url returned HTTP ${res.status}: ${draft.blog_url}`);
        }
      } catch (err) {
        errors.push(`blog_url HTTP check failed for ${draft.blog_url}: ${err.message}`);
      }
    }
  }

  // Gate 5: SHA-256 Duplicate Ledger check
  const hash = computeDraftHash(draft);
  const ledger = options.ledger || loadLedger(options.ledgerPath || DEFAULT_LEDGER_PATH);
  const allowDup = Boolean(draft.allow_duplicate || options.allowDuplicate);
  if (!allowDup && ledger.entries.some((e) => e.hash === hash)) {
    errors.push(`Duplicate draft detected in ledger (hash ${hash.slice(0, 12)})`);
  }

  // Gate 6: Pacing guard (daily cap & minimum spacing)
  let pacing = { ok: true, reasons: [], todayCount: 0, dailyCap: options.dailyCap ?? 2 };
  if (!options.ignorePacing) {
    pacing = checkPacing(ledger, options);
    if (!pacing.ok) {
      errors.push(...pacing.reasons);
    }
  }

  // Gate 7: Payoff — the thread must state a takeaway the reader can steal
  const takeaway = typeof draft.takeaway === 'string' ? draft.takeaway.trim() : '';
  const problem = takeawayProblem(takeaway);
  if (problem) {
    errors.push(problem);
  } else {
    scanTextForIssues('takeaway', takeaway, errors);
    const needle = normalizeForMatch(takeaway);
    const stated = Array.isArray(draft.posts) && draft.posts.some(post =>
      ` ${normalizeForMatch(post?.text || '')} `.includes(` ${needle} `)
    );
    if (!stated) {
      errors.push('takeaway does not appear in any post; state the payoff in the thread itself');
    }
  }

  return {
    ok: errors.length === 0,
    hash,
    urlStatus,
    pacing,
    errors,
    warnings,
  };
}

function resolveMimeType(filePath) {
  switch (path.extname(filePath).toLowerCase()) {
    case '.png':
      return 'image/png';
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg';
    case '.webp':
      return 'image/webp';
    case '.gif':
      return 'image/gif';
    case '.mp4':
      return 'video/mp4';
    default:
      return 'application/octet-stream';
  }
}

async function uploadMediaToXApi(absPath, altText, creds, fetchFn = globalThis.fetch) {
  const bytes = fs.readFileSync(absPath);
  const ext = path.extname(absPath).toLowerCase();
  const mime = resolveMimeType(absPath);
  const uploadUrl = 'https://upload.twitter.com/1.1/media/upload.json';
  let mediaId;

  if (ext !== '.mp4' && bytes.length <= MAX_IMAGE_BYTES) {
    const form = new FormData();
    form.append('media', new Blob([bytes], { type: mime }), path.basename(absPath));
    const auth = buildOAuth1Header({ method: 'POST', url: uploadUrl, params: {}, creds });
    const res = await fetchFn(uploadUrl, {
      method: 'POST',
      headers: { Authorization: auth },
      body: form,
    });
    if (!res.ok) {
      throw new Error(`X media upload failed (${res.status}): ${await res.text()}`);
    }
    const data = await res.json();
    mediaId = data.media_id_string;
  } else {
    const mediaCategory = ext === '.mp4' ? 'tweet_video' : 'tweet_gif';
    const initParams = {
      command: 'INIT',
      total_bytes: String(bytes.length),
      media_type: mime,
      media_category: mediaCategory,
    };
    const initRes = await fetchFn(uploadUrl, {
      method: 'POST',
      headers: {
        Authorization: buildOAuth1Header({ method: 'POST', url: uploadUrl, params: initParams, creds }),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams(initParams),
    });
    if (!initRes.ok) {
      throw new Error(`X media INIT failed (${initRes.status}): ${await initRes.text()}`);
    }
    const initData = await initRes.json();
    mediaId = initData.media_id_string;

    const chunkSize = 2 * 1024 * 1024;
    let segmentIndex = 0;
    for (let offset = 0; offset < bytes.length; offset += chunkSize) {
      const chunk = bytes.subarray(offset, Math.min(offset + chunkSize, bytes.length));
      const form = new FormData();
      form.append('command', 'APPEND');
      form.append('media_id', mediaId);
      form.append('segment_index', String(segmentIndex));
      form.append('media', new Blob([chunk], { type: mime }), path.basename(absPath));
      const appendRes = await fetchFn(uploadUrl, {
        method: 'POST',
        headers: { Authorization: buildOAuth1Header({ method: 'POST', url: uploadUrl, params: {}, creds }) },
        body: form,
      });
      if (!appendRes.ok) {
        throw new Error(`X media APPEND failed on segment ${segmentIndex} (${appendRes.status})`);
      }
      segmentIndex += 1;
    }

    const finParams = { command: 'FINALIZE', media_id: mediaId };
    const finRes = await fetchFn(uploadUrl, {
      method: 'POST',
      headers: {
        Authorization: buildOAuth1Header({ method: 'POST', url: uploadUrl, params: finParams, creds }),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams(finParams),
    });
    if (!finRes.ok) {
      throw new Error(`X media FINALIZE failed (${finRes.status}): ${await finRes.text()}`);
    }
    let finData = await finRes.json();
    while (finData.processing_info && ['pending', 'in_progress'].includes(finData.processing_info.state)) {
      const waitSec = Math.min(finData.processing_info.check_after_secs || 2, 10);
      await new Promise((r) => setTimeout(r, waitSec * 1000));
      const statusUrl = `${uploadUrl}?command=STATUS&media_id=${encodeURIComponent(mediaId)}`;
      const statusRes = await fetchFn(statusUrl, {
        method: 'GET',
        headers: { Authorization: buildOAuth1Header({ method: 'GET', url: statusUrl, params: {}, creds }) },
      });
      if (!statusRes.ok) {
        throw new Error(`X media STATUS failed (${statusRes.status})`);
      }
      finData = await statusRes.json();
      if (finData.processing_info?.state === 'failed') {
        throw new Error(`X media processing failed: ${JSON.stringify(finData.processing_info.error)}`);
      }
    }
  }

  if (altText) {
    const metaUrl = 'https://upload.twitter.com/1.1/media/metadata/create.json';
    const metaRes = await fetchFn(metaUrl, {
      method: 'POST',
      headers: {
        Authorization: buildOAuth1Header({ method: 'POST', url: metaUrl, params: {}, creds }),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ media_id: mediaId, alt_text: { text: altText } }),
    });
    if (!metaRes.ok) {
      throw new Error(`X media metadata failed (${metaRes.status}): ${await metaRes.text()}`);
    }
  }

  return mediaId;
}

async function uploadMediaToXApiV2(absPath, altText, creds, options = {}) {
  const bytes = fs.readFileSync(absPath);
  const ext = path.extname(absPath).toLowerCase();
  const mime = resolveMimeType(absPath);
  const mediaCategory = ext === '.mp4' ? 'tweet_video' : ext === '.gif' ? 'tweet_gif' : 'tweet_image';

  const initRes = await oauth2Fetch(
    'https://api.x.com/2/media/upload/initialize',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        media_type: mime,
        total_bytes: bytes.length,
        media_category: mediaCategory,
      }),
    },
    creds,
    options,
  );
  if (!initRes.ok) {
    throw new Error(`X v2 media initialize failed (${initRes.status}): ${await initRes.text()}`);
  }
  const initData = await initRes.json();
  const mediaId = initData?.data?.id || initData?.media_id_string || initData?.id;
  if (!mediaId) {
    throw new Error(`X v2 media initialize returned no media ID: ${JSON.stringify(initData)}`);
  }

  const chunkSize = 2 * 1024 * 1024;
  let segmentIndex = 0;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    const chunk = bytes.subarray(offset, Math.min(offset + chunkSize, bytes.length));
    const form = new FormData();
    form.append('segment_index', String(segmentIndex));
    form.append('media', new Blob([chunk], { type: mime }), path.basename(absPath));
    const appendRes = await oauth2Fetch(
      `https://api.x.com/2/media/upload/${encodeURIComponent(mediaId)}/append`,
      { method: 'POST', body: form },
      creds,
      options,
    );
    if (!appendRes.ok) {
      throw new Error(`X v2 media append failed on segment ${segmentIndex} (${appendRes.status}): ${await appendRes.text()}`);
    }
    segmentIndex += 1;
  }

  const finRes = await oauth2Fetch(
    `https://api.x.com/2/media/upload/${encodeURIComponent(mediaId)}/finalize`,
    { method: 'POST' },
    creds,
    options,
  );
  if (!finRes.ok) {
    throw new Error(`X v2 media finalize failed (${finRes.status}): ${await finRes.text()}`);
  }
  let finData = await finRes.json();
  let procInfo = finData?.data?.processing_info || finData?.processing_info;
  while (procInfo && ['pending', 'in_progress'].includes(procInfo.state)) {
    const waitSec = Math.min(procInfo.check_after_secs || 2, 10);
    await new Promise((r) => setTimeout(r, waitSec * 1000));
    const statusRes = await oauth2Fetch(
      `https://api.x.com/2/media/upload?command=STATUS&media_id=${encodeURIComponent(mediaId)}`,
      { method: 'GET' },
      creds,
      options,
    );
    if (!statusRes.ok) {
      throw new Error(`X v2 media status check failed (${statusRes.status})`);
    }
    finData = await statusRes.json();
    procInfo = finData?.data?.processing_info || finData?.processing_info;
    if (procInfo?.state === 'failed') {
      throw new Error(`X v2 media processing failed: ${JSON.stringify(procInfo.error)}`);
    }
  }

  if (altText && ext !== '.mp4') {
    const metaRes = await oauth2Fetch(
      'https://api.x.com/2/media/metadata',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: String(mediaId), metadata: { alt_text: { text: altText } } }),
      },
      creds,
      options,
    );
    if (!metaRes.ok) {
      throw new Error(`X v2 media metadata failed (${metaRes.status}): ${await metaRes.text()}`);
    }
  }

  return String(mediaId);
}

async function postSingleTweetApi(text, mediaIds, replyToId, creds, options = {}) {
  const fetchFn = options.fetchFn || globalThis.fetch;
  const url = 'https://api.x.com/2/tweets';
  const payload = { text };
  if (mediaIds && mediaIds.length > 0) {
    payload.media = { media_ids: mediaIds };
  }
  if (replyToId) {
    payload.reply = { in_reply_to_tweet_id: replyToId };
  }
  const authType = creds.authType || 'oauth1';
  const res =
    authType === 'oauth2'
      ? await oauth2Fetch(
          url,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          },
          creds,
          options,
        )
      : await fetchFn(url, {
          method: 'POST',
          headers: {
            Authorization: buildOAuth1Header({ method: 'POST', url, params: {}, creds }),
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });
  if (!res.ok) {
    throw new Error(`X POST /2/tweets failed (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  const id = data?.data?.id;
  if (!id) {
    throw new Error(`X POST /2/tweets returned unexpected payload: ${JSON.stringify(data)}`);
  }
  return id;
}

/** Verify API credentials read-only via GET /2/users/me without posting. */
export async function verifyAuth(options = {}) {
  const envPath = options.envPath || DEFAULT_X_ENV_PATH;
  const creds = options.creds || loadXEnv(envPath);
  if (!creds) {
    return { ok: false, error: `No credentials file found at ${envPath}` };
  }
  const authType = creds.authType || 'oauth1';
  const fetchFn = options.fetchFn || globalThis.fetch;
  const url = 'https://api.x.com/2/users/me';
  const res =
    authType === 'oauth2'
      ? await oauth2Fetch(url, { method: 'GET' }, creds, { ...options, envPath, fetchFn })
      : await fetchFn(url, {
          method: 'GET',
          headers: { Authorization: buildOAuth1Header({ method: 'GET', url, params: {}, creds }) },
        });
  if (!res.ok) {
    return {
      ok: false,
      authType,
      status: res.status,
      error: `X GET /2/users/me failed (${res.status}): ${await res.text()}`,
    };
  }
  const data = await res.json();
  return { ok: true, authType, user: data?.data || data };
}

/** Delete a tweet by ID or URL via X API v2 using configured user credentials. */
export async function deleteTweet(tweetIdOrUrl, options = {}) {
  const raw = String(tweetIdOrUrl || '').trim();
  const match = raw.match(/status\/(\d+)/);
  const tweetId = match ? match[1] : raw;
  if (!/^\d+$/.test(tweetId)) {
    throw new Error(`Invalid tweet ID or status URL for deleteTweet: ${tweetIdOrUrl}`);
  }
  const envPath = options.envPath || DEFAULT_X_ENV_PATH;
  const creds = options.creds || loadXEnv(envPath);
  if (!creds) {
    throw new Error(`X API credentials not found at ${envPath}`);
  }
  const authType = creds.authType || 'oauth1';
  const fetchFn = options.fetchFn || globalThis.fetch;
  const url = `https://api.x.com/2/tweets/${encodeURIComponent(tweetId)}`;
  const res =
    authType === 'oauth2'
      ? await oauth2Fetch(url, { method: 'DELETE' }, creds, { ...options, envPath, fetchFn })
      : await fetchFn(url, {
          method: 'DELETE',
          headers: { Authorization: buildOAuth1Header({ method: 'DELETE', url, params: {}, creds }) },
        });
  if (!res.ok) {
    throw new Error(`X DELETE /2/tweets/${tweetId} failed (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  return { ok: Boolean(data?.data?.deleted ?? true), tweetId, authType, data: data?.data || data };
}

function parseBirdTweetId(output) {
  const urlMatch = output.match(/status\/(\d+)/);
  if (urlMatch) return urlMatch[1];
  const idMatch = output.match(/\b(\d{15,25})\b/);
  return idMatch ? idMatch[1] : null;
}

function publishViaBird(draft, linkReplyText, baseDir) {
  const tweetIds = [];
  let prevId = null;

  for (let i = 0; i < draft.posts.length; i += 1) {
    const post = draft.posts[i];
    const args = prevId ? ['reply', prevId, post.text] : ['tweet', post.text];
    for (const m of post.media || []) {
      const absPath = path.isAbsolute(m.path) ? m.path : path.resolve(baseDir, m.path);
      args.push('--media', absPath);
      if (m.alt) args.push('--alt', m.alt);
    }
    const out = execFileSync('bird', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    const id = parseBirdTweetId(out);
    if (!id) {
      throw new Error(`Could not parse tweet ID from bird output: ${out.trim()}`);
    }
    tweetIds.push(id);
    prevId = id;
  }

  let linkReplyTweetId = null;
  if (linkReplyText && prevId) {
    const out = execFileSync('bird', ['reply', prevId, linkReplyText], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    linkReplyTweetId = parseBirdTweetId(out);
  }

  return { transport: 'bird', tweetIds, linkReplyTweetId };
}

/**
 * Validate and publish (or dry-run) an X draft using X API v2 OAuth 1.0a with bird fallback.
 */
export async function publishDraft(draft, options = {}) {
  // The one door every live post goes through. A drafter that has read Ian's private messages runs with this set to 0.
  if (!options.dryRun && (options.scribePublish ?? process.env.DIARY_SCRIBE_PUBLISH) === '0') {
    return { ok: false, dryRun: false, error: 'Posting to X is disabled by DIARY_SCRIBE_PUBLISH=0' };
  }
  const baseDir = options.baseDir || process.cwd();
  const ledgerPath = options.ledgerPath || DEFAULT_LEDGER_PATH;
  const validation = await validateXDraft(draft, { ...options, baseDir, ledgerPath });
  if (!validation.ok) {
    return { ok: false, dryRun: Boolean(options.dryRun), validation, error: validation.errors.join('; ') };
  }

  const linkReplyText = resolveLinkReplyText(draft);
  const requestedTransport = options.transport || 'auto';

  if (options.dryRun) {
    return {
      ok: true,
      dryRun: true,
      transport: requestedTransport,
      hash: validation.hash,
      validation,
      preview: {
        id: draft.id || validation.hash.slice(0, 12),
        lane: draft.lane,
        postCount: draft.posts.length,
        hasLinkReply: Boolean(linkReplyText),
        linkReplyText,
      },
    };
  }

  let creds = null;
  if (requestedTransport !== 'bird') {
    creds = options.creds || loadXEnv(options.envPath || DEFAULT_X_ENV_PATH);
  }

  let selectedTransport = requestedTransport;
  if (selectedTransport === 'auto') {
    selectedTransport = creds ? 'api' : 'bird';
  }
  if (selectedTransport === 'api' && !creds) {
    throw new Error(`X API credentials not found at ${options.envPath || DEFAULT_X_ENV_PATH}`);
  }

  let result;
  if (selectedTransport === 'api') {
    const fetchFn = options.fetchFn || globalThis.fetch;
    const authType = creds.authType || 'oauth1';
    const apiOpts = { ...options, fetchFn };
    const tweetIds = [];
    let prevId = null;
    for (const post of draft.posts) {
      const mediaIds = [];
      for (const m of post.media || []) {
        const absPath = path.isAbsolute(m.path) ? m.path : path.resolve(baseDir, m.path);
        const mediaId =
          authType === 'oauth2'
            ? await uploadMediaToXApiV2(absPath, m.alt, creds, apiOpts)
            : await uploadMediaToXApi(absPath, m.alt, creds, fetchFn);
        mediaIds.push(mediaId);
      }
      const id = await postSingleTweetApi(post.text, mediaIds, prevId, creds, apiOpts);
      tweetIds.push(id);
      prevId = id;
    }
    let linkReplyTweetId = null;
    if (linkReplyText && prevId) {
      linkReplyTweetId = await postSingleTweetApi(linkReplyText, [], prevId, creds, apiOpts);
    }
    result = { transport: 'api', tweetIds, linkReplyTweetId };
  } else {
    result = publishViaBird(draft, linkReplyText, baseDir);
  }

  const record = {
    id: draft.id || validation.hash.slice(0, 12),
    hash: validation.hash,
    lane: draft.lane,
    blog_url: draft.blog_url || null,
    transport: result.transport,
    rootTweetId: result.tweetIds[0] || null,
    tweetIds: result.tweetIds,
    linkReplyTweetId: result.linkReplyTweetId,
    publishedAt: new Date().toISOString(),
  };
  recordPublished(ledgerPath, record);

  return { ok: true, dryRun: false, ...record, validation };
}

function promptInput(label, { silent = true, defaultValue = '' } = {}) {
  return new Promise((resolve) => {
    const suffix = defaultValue ? ` [${defaultValue}]` : '';
    process.stdout.write(`${label}${suffix}: `);

    if (process.stdin.isTTY && typeof process.stdin.setRawMode === 'function') {
      let buf = '';
      process.stdin.setRawMode(true);
      process.stdin.resume();

      const finish = (value) => {
        process.stdin.setRawMode(false);
        process.stdin.pause();
        process.stdin.removeListener('data', onData);
        process.stdout.write('\n');
        resolve(value.trim() || defaultValue);
      };

      const onData = (chunk) => {
        const text = chunk.toString('utf8');
        for (const ch of text) {
          const code = ch.charCodeAt(0);
          if (ch === '\u0003') {
            process.stdin.setRawMode(false);
            process.stdin.pause();
            process.stdin.removeListener('data', onData);
            process.stdout.write('\nAborted.\n');
            process.exit(130);
          }
          if (ch === '\r' || ch === '\n') {
            finish(buf);
            return;
          }
          if (ch === '\x7f' || ch === '\b') {
            if (buf.length > 0) {
              buf = buf.slice(0, -1);
              if (!silent) process.stdout.write('\b \b');
            }
            continue;
          }
          if (code >= 0x20) {
            buf += ch;
            if (!silent) process.stdout.write(ch);
          }
        }
      };

      process.stdin.on('data', onData);
      return;
    }

    const rl = readline.createInterface({ input: process.stdin, terminal: false });
    rl.once('line', (line) => {
      rl.close();
      if (silent) process.stdout.write('\n');
      resolve(String(line || '').trim() || defaultValue);
    });
  });
}

async function runSetupAuth() {
  let existing = null;
  try {
    existing = loadXEnv(DEFAULT_X_ENV_PATH);
  } catch {
    // Allow --setup-auth to repair an incomplete or loose-mode env file.
  }
  const defaultHandle = existing?.handle || 'itrimble';
  const defaultClientId = existing?.clientId || '';

  console.log(`Setting up OAuth 2.0 credentials in ${DEFAULT_X_ENV_PATH} (mode 600).`);
  const handle = (await promptInput('X handle (without @)', { silent: false, defaultValue: defaultHandle })).replace(
    /^@/,
    '',
  );
  const clientId = await promptInput('X_CLIENT_ID', { silent: false, defaultValue: defaultClientId });
  const clientSecret = await promptInput('X_CLIENT_SECRET (hidden)', { silent: true });
  const accessToken = await promptInput('X_OAUTH2_ACCESS_TOKEN (hidden)', { silent: true });
  const refreshToken = await promptInput('X_OAUTH2_REFRESH_TOKEN (hidden)', { silent: true });

  if (!clientId || !accessToken) {
    console.error('X_CLIENT_ID and X_OAUTH2_ACCESS_TOKEN are required.');
    process.exit(1);
  }

  saveXEnvUpdates(DEFAULT_X_ENV_PATH, {
    X_HANDLE: handle,
    X_CLIENT_ID: clientId,
    X_CLIENT_SECRET: clientSecret,
    X_OAUTH2_ACCESS_TOKEN: accessToken,
    X_OAUTH2_REFRESH_TOKEN: refreshToken,
    X_OAUTH2_EXPIRES_AT: null,
    X_API_KEY: null,
    X_API_SECRET: null,
    X_ACCESS_TOKEN: null,
    X_ACCESS_TOKEN_SECRET: null,
  });

  const mode = (fs.statSync(DEFAULT_X_ENV_PATH).mode & 0o777).toString(8);
  console.log(
    `Saved ${DEFAULT_X_ENV_PATH} (mode ${mode}) [clientId=${clientId.length}c, clientSecret=${clientSecret.length}c, accessToken=${accessToken.length}c, refreshToken=${refreshToken.length}c]`,
  );

  const check = await verifyAuth();
  if (!check.ok) {
    console.error(`AUTH FAIL (${check.authType || 'oauth2'}): ${check.error}`);
    process.exit(1);
  }
  const u = check.user || {};
  console.log(`AUTH OK (${check.authType}) @${u.username || 'unknown'} (id=${u.id || 'unknown'})`);
}

function readXClientCreds(envPath = DEFAULT_X_ENV_PATH) {
  if (!fs.existsSync(envPath)) {
    throw new Error(`Missing ${envPath}; run "node bin/x-publish.mjs --setup-auth" first`);
  }
  const mode = fs.statSync(envPath).mode & 0o777;
  if (mode !== 0o600) {
    throw new Error(`Refusing to read ${envPath}: file mode is ${mode.toString(8)}, expected 600`);
  }
  const values = {};
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#') || !t.includes('=')) continue;
    const eq = t.indexOf('=');
    values[t.slice(0, eq).trim()] = t.slice(eq + 1).trim();
  }
  if (!values.X_CLIENT_ID) {
    throw new Error(`${envPath} is missing X_CLIENT_ID`);
  }
  return {
    clientId: values.X_CLIENT_ID,
    clientSecret: values.X_CLIENT_SECRET || '',
    handle: values.X_HANDLE || '',
  };
}

async function runOAuth2Login({
  redirectUri = DEFAULT_OAUTH2_REDIRECT_URI,
  scopes = DEFAULT_OAUTH2_SCOPES,
  noOpen = false,
} = {}) {
  const creds = readXClientCreds(DEFAULT_X_ENV_PATH);
  const { codeVerifier, codeChallenge, state } = createPkcePair();
  const authorizeUrl = buildOAuth2AuthorizeUrl({
    clientId: creds.clientId,
    redirectUri,
    scopes,
    state,
    codeChallenge,
  });

  const parsedRedirect = new URL(redirectUri);
  const port = Number(parsedRedirect.port) || 8080;
  const host = parsedRedirect.hostname || '127.0.0.1';
  const expectedPath = parsedRedirect.pathname || '/callback';

  const callbackPromise = new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      server.close();
      reject(new Error('Timed out after 5 minutes waiting for X OAuth 2.0 callback'));
    }, 300000);

    const server = http.createServer((req, res) => {
      try {
        const reqUrl = new URL(req.url || '/', `http://${host}:${port}`);
        if (reqUrl.pathname !== expectedPath) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('Not found');
          return;
        }
        const errorParam = reqUrl.searchParams.get('error');
        const errorDesc = reqUrl.searchParams.get('error_description');
        if (errorParam) {
          res.writeHead(400, { 'Content-Type': 'text/plain' });
          res.end(`Authorization rejected: ${errorParam} ${errorDesc || ''}`.trim());
          clearTimeout(timer);
          server.close();
          reject(new Error(`X authorization returned error: ${errorParam} (${errorDesc || 'no description'})`));
          return;
        }
        const gotState = reqUrl.searchParams.get('state');
        const code = reqUrl.searchParams.get('code');
        if (gotState !== state || !code) {
          res.writeHead(400, { 'Content-Type': 'text/plain' });
          res.end('Invalid state or missing code.');
          clearTimeout(timer);
          server.close();
          reject(new Error('OAuth callback failed state or code validation'));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<html><body><h2>Authorized! You can close this tab.</h2></body></html>');
        clearTimeout(timer);
        server.close();
        resolve(code);
      } catch (err) {
        clearTimeout(timer);
        server.close();
        reject(err);
      }
    });

    server.on('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
    server.listen(port, host, () => {
      console.log(`Listening on ${redirectUri} for X OAuth 2.0 callback...`);
      console.log(`Authorize URL:\n${authorizeUrl}`);
      if (!noOpen && process.platform === 'darwin') {
        try {
          execFileSync('open', [authorizeUrl], { stdio: 'ignore' });
        } catch {
          // User can still open the printed URL manually.
        }
      }
    });
  });

  const code = await callbackPromise;
  const exchanged = await exchangeOAuth2Code({
    code,
    codeVerifier,
    redirectUri,
    creds,
    envPath: DEFAULT_X_ENV_PATH,
  });

  const check = await verifyAuth();
  if (!check.ok) {
    console.error(`AUTH FAIL (${check.authType || 'oauth2'}): ${check.error}`);
    process.exit(1);
  }
  const u = check.user || {};
  console.log(`AUTH OK (${check.authType}) @${u.username || 'unknown'} (id=${u.id || 'unknown'}) scopes=${exchanged.scopes}`);
}

function parseCliArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const tok = argv[i];
    if (tok === '--dry-run') args.dryRun = true;
    else if (tok === '--verify-auth') args.verifyAuth = true;
    else if (tok === '--setup-auth') args.setupAuth = true;
    else if (tok === '--oauth2-login') args.oauth2Login = true;
    else if (tok === '--no-open') args.noOpen = true;
    else if (tok === '--redirect-uri') args.redirectUri = argv[++i];
    else if (tok === '--delete') args.deleteId = argv[++i];
    else if (tok === '--skip-url-check') args.skipUrlCheck = true;
    else if (tok === '--allow-duplicate') args.allowDuplicate = true;
    else if (tok === '--pack') args.pack = argv[++i];
    else if (tok === '--transport') args.transport = argv[++i];
    else if (tok === '--base-dir') args.baseDir = argv[++i];
    else if (tok === '--help' || tok === '-h') args.help = true;
    else args._.push(tok);
  }
  return args;
}

async function runCli() {
  const args = parseCliArgs(process.argv.slice(2));
  if (args.setupAuth) {
    await runSetupAuth();
    process.exit(0);
  }
  if (args.oauth2Login) {
    await runOAuth2Login({
      redirectUri: args.redirectUri || DEFAULT_OAUTH2_REDIRECT_URI,
      noOpen: Boolean(args.noOpen),
    });
    process.exit(0);
  }
  if (args.verifyAuth) {
    const check = await verifyAuth();
    if (!check.ok) {
      console.error(`AUTH FAIL (${check.authType || 'unknown'}): ${check.error}`);
      process.exit(1);
    }
    const u = check.user || {};
    console.log(`AUTH OK (${check.authType}) @${u.username || 'unknown'} (id=${u.id || 'unknown'})`);
    process.exit(0);
  }
  if (args.deleteId) {
    const del = await deleteTweet(args.deleteId);
    console.log(`DELETED (${del.authType}) tweetId=${del.tweetId}`);
    process.exit(0);
  }
  if (args.help || (args._.length === 0 && !args.pack)) {
    console.log(
      'Usage: node bin/x-publish.mjs [--setup-auth] [--oauth2-login] [--verify-auth] [--delete <tweet-id>] [--dry-run] [--skip-url-check] [--allow-duplicate] [--transport auto|api|bird] (--pack <file.json> | <draft.json>)',
    );
    process.exit(0);
  }

  const targetFile = args.pack || args._[0];
  const raw = JSON.parse(fs.readFileSync(targetFile, 'utf8'));
  const items = args.pack ? (Array.isArray(raw) ? raw : raw.items || []) : [raw];
  if (items.length === 0) {
    console.error('No draft items found in input.');
    process.exit(1);
  }

  const baseDir = args.baseDir || process.cwd();
  let failures = 0;
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    const res = await publishDraft(item, {
      dryRun: Boolean(args.dryRun),
      skipUrlCheck: Boolean(args.skipUrlCheck),
      allowDuplicate: Boolean(args.allowDuplicate),
      transport: args.transport || 'auto',
      baseDir,
    });
    const label = item.id || `item-${i + 1}`;
    if (!res.ok) {
      failures += 1;
      console.error(`FAIL [${label}]: ${res.error}`);
    } else if (res.dryRun) {
      const urlNote = res.validation?.urlStatus ? ` HTTP ${res.validation.urlStatus}` : '';
      const warnNote =
        res.validation?.warnings?.length ? ` (${res.validation.warnings.join('; ')})` : '';
      console.log(
        `DRY-RUN OK [${label}] lane=${item.lane} posts=${item.posts.length}${urlNote}${warnNote}`,
      );
    } else {
      console.log(`PUBLISHED [${label}] via ${res.transport} rootTweetId=${res.rootTweetId}`);
    }
  }

  if (failures > 0) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runCli().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
