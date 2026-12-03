#!/usr/bin/env node
/**
 * Fast (<3s) mid-session capture & milestone breadcrumb logger.
 * Writes strictly outside target project repos into:
 *   ${DIARY_MOMENTS_ROOT:-~/.local/state/product-diary/moments}/<project>/<YYYY-MM-DD>/
 *
 * Usage:
 *   node bin/capture-moment.mjs --project myproj --kind screenshot --file /tmp/shot.png --note "..."
 *   node bin/capture-moment.mjs --project myproj --kind iteration --scene hole-1-tee --milestone "After grass shader" --file frame.png
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

const VALID_KINDS = new Set(["screenshot", "before", "after", "iteration", "metric", "benchmaxxer", "clip"]);
const PRIVACY_PATTERNS = [
  { re: /\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3})\b/, reason: "private/Tailscale IP" },
  { re: /\b[a-z0-9-]+\.local\b/i, reason: ".local hostname" },
  { re: /\bauth\.json\b|\.env\b/i, reason: "credential file reference" },
];

export function momentsRoot() {
  return process.env.DIARY_MOMENTS_ROOT
    ? path.resolve(process.env.DIARY_MOMENTS_ROOT)
    : path.join(os.homedir(), ".local", "state", "product-diary", "moments");
}

function slugify(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "") || "project";
}

function scanPrivacy(text) {
  for (const { re, reason } of PRIVACY_PATTERNS) {
    const m = String(text || "").match(re);
    if (m) return `blocked ${reason} ("${m[0]}")`;
  }
  return null;
}

export function recordMoment(opts) {
  const project = slugify(opts.project);
  const date = opts.date || new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`invalid date: ${date}`);
  const kind = opts.kind || "screenshot";
  if (!VALID_KINDS.has(kind)) throw new Error(`invalid kind: ${kind}`);

  for (const field of [opts.note, opts.milestone, opts.label, opts.file]) {
    const err = scanPrivacy(field);
    if (err) throw new Error(err);
  }

  const baseDir = path.join(momentsRoot(), project, date);
  const assetsDir = path.join(baseDir, "assets");
  const jsonlPath = path.join(baseDir, "moments.jsonl");

  let copiedFile = null;
  if (opts.file) {
    const src = path.resolve(opts.file);
    if (!fs.existsSync(src)) throw new Error(`source file not found: ${src}`);
    const base = path.basename(src);
    const stamp = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 15);
    const destName = opts.scene ? `${slugify(opts.scene)}-${stamp}-${base}` : `${stamp}-${base}`;
    copiedFile = path.join(assetsDir, destName);
    if (!opts.dryRun) {
      fs.mkdirSync(assetsDir, { recursive: true });
      fs.copyFileSync(src, copiedFile);
    }
  }

  if (opts.windowId && !copiedFile && !opts.dryRun) {
    fs.mkdirSync(assetsDir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 15);
    copiedFile = path.join(assetsDir, `${opts.scene ? slugify(opts.scene) : kind}-${stamp}.png`);
    execFileSync("screencapture", ["-x", "-o", `-l${opts.windowId}`, copiedFile], { stdio: "ignore" });
  }

  let metrics = null;
  if (opts.metricsJson) {
    metrics = typeof opts.metricsJson === "string" ? JSON.parse(opts.metricsJson) : opts.metricsJson;
    const err = scanPrivacy(JSON.stringify(metrics));
    if (err) throw new Error(err);
  }

  const entry = {
    id: crypto.randomUUID(),
    recorded_at: new Date().toISOString(),
    project,
    date,
    kind,
    scene: opts.scene ? slugify(opts.scene) : null,
    pair: opts.pair ? slugify(opts.pair) : null,
    label: opts.label || null,
    milestone: opts.milestone || null,
    note: opts.note || null,
    asset: copiedFile,
    metrics,
  };

  if (!opts.dryRun) {
    fs.mkdirSync(baseDir, { recursive: true });
    fs.appendFileSync(jsonlPath, JSON.stringify(entry) + "\n", { mode: 0o600 });
  }
  return { entry, jsonlPath, assetsDir };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const opts = {};
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--project") opts.project = args[++i];
    else if (a === "--date") opts.date = args[++i];
    else if (a === "--kind") opts.kind = args[++i];
    else if (a === "--file") opts.file = args[++i];
    else if (a === "--pair") opts.pair = args[++i];
    else if (a === "--scene") opts.scene = args[++i];
    else if (a === "--milestone") opts.milestone = args[++i];
    else if (a === "--label") opts.label = args[++i];
    else if (a === "--note") opts.note = args[++i];
    else if (a === "--metrics-json") opts.metricsJson = args[++i];
    else if (a === "--window-id") opts.windowId = args[++i];
    else if (a === "--dry-run") opts.dryRun = true;
    else if (a === "-h" || a === "--help") {
      console.log("usage: capture-moment.mjs --project <name> --kind <screenshot|before|after|iteration|metric|benchmaxxer|clip> [--file path] [--scene name] [--pair name] [--milestone text] [--note text] [--metrics-json json] [--window-id id] [--dry-run]");
      process.exit(0);
    }
  }
  if (!opts.project) {
    console.error("error: --project is required");
    process.exit(2);
  }
  try {
    const out = recordMoment(opts);
    console.log(JSON.stringify({ ok: true, ...out.entry, ledger: out.jsonlPath }));
  } catch (e) {
    console.error(`error: ${e.message}`);
    process.exit(1);
  }
}
