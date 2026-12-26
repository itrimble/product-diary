#!/usr/bin/env node
// Writes up projects once they go quiet, and publishes the write-ups that pass every check. Runs every 30 minutes.
//
//   node bin/diary-autopilot.mjs            one pass
//   node bin/diary-autopilot.mjs status     what it did, what it is holding, and why
//   node bin/diary-autopilot.mjs off | on
//   node bin/diary-autopilot.mjs check <draft-folder>     judge one draft, publish nothing
//   node bin/diary-autopilot.mjs publish <draft-folder>   judge one draft (any age) and publish it if it passes
//
// Ian moves between many projects and starts new ones daily, so nothing here depends on how a session began. Work is
// found from the files themselves and from the folders sessions opened in. A file named HOLD in a draft folder, or a
// project name in "exclude" in the settings file, keeps a draft back.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { childEnv, contentHash, frontmatter, judge, Unavailable } from "./draft-gate.mjs";
import { deploy, freshClone, isLive, overnightBusy, publish } from "./draft-publish.mjs";
import { excludedNames, isExcluded, isExcludedCopy, isOwnWork, looksLikeProject, projectKey, projectRoots, resolveProject, slugify } from "./project-root.mjs";

const BIN = path.dirname(fileURLToPath(import.meta.url));
const HOME = os.homedir();
const STATE_DIR = process.env.DIARY_AUTOPILOT_DIR || path.join(HOME, ".local/state/product-diary/autopilot");
const CONFIG = process.env.DIARY_AUTOPILOT_CONFIG || path.join(HOME, ".config/product-diary/autopilot.json");
const OPENED = process.env.DIARY_OPENED_LOG || path.join(HOME, ".local/state/product-diary/opened.log");
const DEFAULTS = { enabled: true, since: "", exclude: [], owners: ["itrimble"], quietMinutes: 45, maxDraftsPerDay: 3, maxPostsPerDay: 2 };
const SKIP_DIRS = new Set(["node_modules", "vendor", "dist", "build", "DerivedData", "Pods", "target", "__pycache__", "content", "blog", "logs"]);
const dayOf = (ms = Date.now()) => new Date(ms).toLocaleDateString("en-CA");
const say = (text) => console.log(`${new Date().toLocaleString("sv-SE")} ${text}`);
const readJson = (file, fallback) => { try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { if (e.code === "ENOENT") return fallback; throw e; } };
function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(`${file}.new`, `${JSON.stringify(data, null, 2)}\n`, { mode: 0o600 });
  fs.renameSync(`${file}.new`, file);
}
export const settings = () => ({ ...DEFAULTS, ...readJson(CONFIG, {}) });
const loadState = () => ({ drafts: {}, written: {}, alerts: {}, ...readJson(path.join(STATE_DIR, "state.json"), {}) });
const saveState = (state) => writeJson(path.join(STATE_DIR, "state.json"), state);
function notify(title, text, priority = "default", tag = "memo") {
  const tool = path.join(HOME, "bin/notify.sh");
  if (!process.env.DIARY_AUTOPILOT_QUIET && fs.existsSync(tool)) spawnSync(tool, ["-t", title, "-p", priority, "-g", tag, text], { timeout: 30000 });
}
function alertOnce(state, key, title, text) {
  if (state.alerts[key] === dayOf()) return;
  state.alerts[key] = dayOf();
  notify(title, text, "high", "warning");
}

// What changed in one project on one day, from commits and from dates on files. A dirty tree by itself is old work.
export function activity(root, day) {
  const start = new Date(`${day}T00:00:00`).getTime(), end = start + 86400000;
  const isBox = !fs.existsSync(path.join(root, ".git"));
  let files = 0, last = 0, seen = 0;
  const stack = [[root, 0]];
  while (stack.length && seen < 20000) {
    const [dir, depth] = stack.pop();
    let list;
    try { list = fs.readdirSync(dir, { withFileTypes: true }); } catch { continue; }
    for (const entry of list) {
      seen += 1;
      if (entry.name.startsWith(".") || entry.isSymbolicLink() || SKIP_DIRS.has(entry.name)) continue;
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        // A project inside a box folder is counted as itself, not as the box.
        if (depth < 4 && !(isBox && depth === 0 && looksLikeProject(file))) stack.push([file, depth + 1]);
        continue;
      }
      const at = fs.statSync(file, { throwIfNoEntry: false })?.mtimeMs || 0;
      if (at >= start && at < end) { files += 1; last = Math.max(last, at); }
    }
  }
  let commits = 0;
  if (fs.existsSync(path.join(root, ".git"))) {
    const log = spawnSync("git", ["-C", root, "log", "--no-merges", `--since=${day} 00:00:00`, `--until=${dayOf(end + 3600000)} 00:00:00`, "--format=%ct"], { encoding: "utf8", timeout: 20000 });
    const times = (log.stdout || "").split("\n").filter(Boolean).map((t) => Number(t) * 1000).filter((t) => t >= start && t < end);
    commits = times.length;
    last = Math.max(last, ...times, 0);
  }
  return { files, commits, last };
}

// Every project folder on this Mac, plus the ones sessions opened in recently. The network drive takes minutes to walk,
// so its projects count only when a session opened there.
export function knownProjects(roots = projectRoots(), opened = OPENED) {
  const found = new Set(), local = roots.filter((r) => !r.startsWith("/Volumes/"));
  for (const root of local) for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
    const top = path.join(root, entry.name);
    found.add(top);
    if (!fs.existsSync(path.join(top, ".git"))) for (const child of fs.readdirSync(top, { withFileTypes: true })) {
      if (child.isDirectory() && !child.name.startsWith(".") && resolveProject(path.join(top, child.name), roots) !== top) found.add(path.join(top, child.name));
    }
  }
  for (const dir of openedProjects(opened)) found.add(dir);
  return [...found];
}
function openedProjects(file = OPENED) {
  const recent = Date.now() - 3 * 86400000;
  const rows = fs.existsSync(file) ? fs.readFileSync(file, "utf8").split("\n").map((l) => l.split("\t")) : [];
  return new Set(rows.filter(([at, dir]) => dir && Date.parse(at) > recent && fs.existsSync(dir)).map(([, dir]) => dir));
}

export function draftFolders(project, since) {
  const rows = [];
  for (const base of ["content/blog", "blog"]) {
    const parent = path.join(project, base);
    let names;
    try { names = fs.readdirSync(parent); } catch { continue; }
    for (const name of names) if (/^\d{4}-\d{2}-\d{2}-[a-z0-9]/i.test(name) && name.slice(0, 10) >= since) rows.push(path.join(parent, name));
  }
  return rows;
}

// Passing the checks is not the same as being finished. Returns why a draft must wait, or "".
export function notReady(draft, { quietMinutes, locks = path.join(HOME, ".cache/product-diary-drafts"), now = Date.now() }) {
  const post = path.join(draft, "post.md");
  if (fs.existsSync(path.join(draft, "HOLD"))) return "marked HOLD";
  if (!fs.existsSync(post) || !fs.existsSync(path.join(draft, "manifest.json"))) return "still being written";
  const newest = [draft, path.join(draft, "assets")].filter((d) => fs.existsSync(d)).flatMap((d) => fs.readdirSync(d).map((n) => fs.statSync(path.join(d, n)).mtimeMs));
  if (now - Math.max(...newest) < quietMinutes * 60000) return "changed a moment ago";
  const project = path.basename(resolveProject(draft) || "");
  const busy = fs.existsSync(locks) && fs.readdirSync(locks).some((n) => n.startsWith(`${project}-`) && n.endsWith(".lock") && now - fs.statSync(path.join(locks, n)).mtimeMs < 7200000);
  return busy ? "a drafter is still working on this project" : "";
}

// A draft is left alone once it is published, or once the reviewers held this exact version. A failure anywhere else
// (a slow disk, the network, a red check) says nothing about the post, so it gets two more tries, two hours apart.
export function settled(before, hash, now = Date.now()) {
  if (!before) return false;
  if (before.status === "published") return true;
  if (before.hash !== hash) return false;
  if (before.status !== "failed") return true;
  return (before.attempts || 1) >= 3 || now - Date.parse(before.at) < 2 * 3600000;
}

const count = (rows, key) => Object.values(rows).filter((r) => r[key] === dayOf()).length;
const remember = (state, draft, hash, entry) => { state.drafts[draft] = { hash, at: new Date().toISOString(), ...entry }; saveState(state); };

async function handleDraft(draft, state, { force = false, dryRun = false } = {}) {
  const hash = contentHash(draft), name = path.basename(draft), workRoot = path.join(STATE_DIR, "work"), repo = path.join(STATE_DIR, "repo");
  const { meta } = frontmatter(fs.readFileSync(path.join(draft, "post.md"), "utf8"));
  fs.mkdirSync(workRoot, { recursive: true });
  freshClone(repo);
  say(`judging ${name}`);
  const verdict = await judge(draft, { workRoot, repo, log: say });
  const receipt = path.join(STATE_DIR, "receipts", `${name}-${verdict.hash.slice(0, 12)}.json`);
  writeJson(receipt, { draft, source_hash: hash, judged_at: new Date().toISOString(), ...verdict });
  if (verdict.verdict !== "pass") {
    const why = verdict.problems.map((p) => p.why);
    if (!dryRun) remember(state, draft, hash, { status: "held", title: meta.title, why, receipt });
    say(`held ${name}: ${why[0]}`);
    if (!dryRun) notify(`Held: ${meta.title}`, `${why.slice(0, 3).join(" ")} Nothing was published. Changing the draft makes it try again.`, "low", "hand");
    return verdict;
  }
  if (dryRun) return verdict;
  const busy = overnightBusy(repo);
  if (busy && !force) { say(`approved ${name}, but ${busy}; next pass`); return verdict; }
  if (contentHash(draft) !== hash) { say(`${name} changed while it was being judged; next pass`); return verdict; }
  const item = await publish({ repo, dir: verdict.dir, hash: verdict.hash, date: name.slice(0, 10), folder: name, log: say });
  remember(state, draft, hash, { status: "published", day: dayOf(), repairs: verdict.repairs, receipt, ...item });
  say(`published ${item.url}${item.live ? "" : " (merged, not live yet)"}`);
  if (item.live) notify(`Live: ${meta.title}`, item.url, "default", "newspaper");
  else notify(`Merged, not live: ${meta.title}`, `${item.deployError || "The page is not answering yet."} It tries again on the next pass.`, "high", "warning");
  return verdict;
}

async function publishStage(state, config, projects) {
  for (const item of Object.values(state.drafts).filter((d) => d.status === "published" && Date.now() - Date.parse(d.at) < 3 * 86400000)) {
    if (await isLive(item)) { item.live = true; continue; }
    const repo = path.join(STATE_DIR, "repo");
    if (overnightBusy(repo)) continue;
    say(`${item.url} is not live; deploying again`);
    deploy(repo);
    item.live = await isLive(item, 16);
    saveState(state);
    if (!item.live) alertOnce(state, `missing:${item.url}`, "A published post is not live", item.url);
  }
  const repo = path.join(STATE_DIR, "repo"), names = excludedNames(undefined, { required: true }), held = new Set(config.exclude.map(slugify));
  const busy = overnightBusy(freshClone(repo));
  if (busy) return say(`not publishing: ${busy}`);
  const drafts = projects.filter((p) => !isExcluded(p, names) && !held.has(slugify(path.basename(p)))).flatMap((p) => draftFolders(p, config.since));
  for (const draft of drafts.sort((a, b) => path.basename(a).localeCompare(path.basename(b)))) {
    if (count(state.drafts, "day") >= config.maxPostsPerDay) return say("today's post limit is reached");
    if (notReady(draft, config)) continue;
    const project = resolveProject(draft);
    if (!project || isExcludedCopy(project, names) || isExcludedCopy(project, held) || !isOwnWork(project, { owners: config.owners, opened: openedProjects() })) continue;
    const before = state.drafts[draft];
    if (settled(before, contentHash(draft))) continue;
    try { await handleDraft(draft, state); return; } catch (error) {
      say(`could not finish ${path.basename(draft)}: ${error.message}`);
      // Unavailable means nothing was judged (usage limit, sign-in, timeout). Try again later and never publish on a guess.
      if (error instanceof Unavailable) return alertOnce(state, "judge", "Blog checks cannot run", error.message);
      const attempts = (before?.status === "failed" && before.hash === contentHash(draft) ? before.attempts || 1 : 0) + 1;
      remember(state, draft, contentHash(draft), { status: "failed", attempts, why: [error.message, attempts < 3 ? "It will be tried again in two hours." : "Tried three times; change the draft or publish it by hand."] });
      alertOnce(state, `failed:${draft}`, `Could not publish ${path.basename(draft)}`, error.message);
    }
  }
}

// One write-up per project per day, and only after the project has been left alone for a while.
export function pickProjects(projects, state, config, now = Date.now(), names = excludedNames(), opened = openedProjects()) {
  const rows = [], held = new Set(config.exclude.map(slugify)), days = [dayOf(now), dayOf(now - 86400000)].filter((d) => d >= config.since);
  for (const root of projects) {
    if (isExcluded(root, names) || held.has(slugify(path.basename(root)))) continue;
    for (const day of days) {
      const work = activity(root, day);
      if (!work.commits && work.files < 5) continue;
      if (now - work.last < config.quietMinutes * 60000 || draftFolders(root, day).some((d) => path.basename(d).startsWith(day) && fs.existsSync(path.join(d, "post.md")))) break;
      const id = `${projectKey(root)}@${day}`, tried = state.written[id];
      if (!tried || (tried.failed && tried.tries < 2)) rows.push({ root, day, id, ...work });
      break;
    }
  }
  const best = new Map(), owners = config.owners || DEFAULTS.owners;
  for (const row of rows.filter((r) => !isExcludedCopy(r.root, names) && !isExcludedCopy(r.root, held) && isOwnWork(r.root, { owners, opened }))) if (!best.has(row.id) || best.get(row.id).last < row.last) best.set(row.id, row);
  // Commits and an opened session say someone worked here. Thousands of new files usually mean something was unpacked.
  const weight = (r) => r.commits * 5 + Math.min(r.files, 40) + (opened.has(r.root) ? 40 : 0);
  return [...best.values()].sort((a, b) => weight(b) - weight(a));
}

function draftStage(state, config, projects) {
  if (count(state.written, "on") >= config.maxDraftsPerDay) return say("today's drafting limit is reached");
  const [next] = pickProjects(projects, state, config, Date.now(), excludedNames(undefined, { required: true }));
  if (!next) return say("no project has gone quiet with new work");
  say(`writing up ${path.basename(next.root)} for ${next.day} (${next.commits} commits, ${next.files} files)`);
  const brief = `The project went quiet after a working day on ${next.day}: ${next.commits} commits, ${next.files} files changed. Find the one change a reader would care about and write about that. If nothing is ready to show, write no post and say why.`;
  const done = spawnSync("timeout", ["--kill-after=60", "3600", "bash", path.join(BIN, "spawn-diary-draft.sh"), "--project", next.root, "--date", next.day, "--brief", brief, "--foreground"], { env: { ...childEnv(), DIARY_SCRIBE_PUBLISH: process.env.DIARY_SCRIBE_PUBLISH || "1" }, encoding: "utf8", maxBuffer: 1 << 26 });
  state.written[next.id] = { on: dayOf(), failed: done.status !== 0, tries: (state.written[next.id]?.tries || 0) + 1 };
  saveState(state);
  say(done.status === 0 ? "drafter finished" : `drafter failed (${done.status}): ${(done.stdout || "").trim().slice(-200)}`);
  if (done.status !== 0) alertOnce(state, "drafter", "The blog drafter failed", `${path.basename(next.root)}: ${(done.stdout || "").trim().slice(-160)}`);
}

function lock() {
  const dir = path.join(STATE_DIR, "lock"), owner = path.join(dir, "pid");
  fs.mkdirSync(STATE_DIR, { recursive: true });
  try { fs.mkdirSync(dir); } catch {
    const pid = Number(fs.existsSync(owner) && fs.readFileSync(owner, "utf8"));
    try { if (pid) { process.kill(pid, 0); return false; } } catch {}
    if (!pid && Date.now() - fs.statSync(dir).mtimeMs < 60000) return false;
  }
  fs.writeFileSync(owner, String(process.pid));
  process.on("exit", () => fs.rmSync(dir, { recursive: true, force: true }));
  return true;
}

function showStatus() {
  const config = settings(), state = loadState();
  console.log(`Autopilot is ${config.enabled ? "on" : "off"}. New drafts from ${config.since || "(not set)"} on; up to ${config.maxPostsPerDay} posts and ${config.maxDraftsPerDay} write-ups a day.${config.exclude.length ? ` Left alone: ${config.exclude.join(", ")}.` : ""}`);
  for (const [draft, d] of Object.entries(state.drafts).sort((a, b) => b[1].at.localeCompare(a[1].at)).slice(0, 15)) {
    console.log(`\n${d.status.toUpperCase()}  ${d.title || path.basename(draft)}\n  ${d.status === "published" ? d.url : `${d.why.join("\n  ")}\n  ${draft}`}`);
  }
}

async function main([command = "run", target]) {
  if (command === "status") return showStatus();
  if (command === "on" || command === "off") { writeJson(CONFIG, { ...settings(), enabled: command === "on" }); return showStatus(); }
  const config = settings();
  if (command === "run" && (!config.enabled || !config.since || process.env.DIARY_AUTOPILOT === "0")) return say("autopilot is off");
  if (!["run", "check", "publish"].includes(command)) throw new Error(`unknown command: ${command}`);
  if (!lock()) return say("another pass is still running");
  fs.rmSync(path.join(STATE_DIR, "work"), { recursive: true, force: true });
  const state = loadState();
  if (command !== "run") {
    const verdict = await handleDraft(path.resolve(target), state, { dryRun: command === "check" });
    for (const p of verdict.problems) console.log(`- ${p.quote}: ${p.why}`);
    return verdict.verdict;
  }
  const projects = knownProjects();
  try { await publishStage(state, config, projects); draftStage(state, config, projects); } finally { saveState(state); }
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((error) => { say(`stopped: ${error.message}`); process.exit(1); });
}
