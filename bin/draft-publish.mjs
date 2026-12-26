// Put one approved draft on blog.remnantsecurity.com: place, validate, sign, pull request, merge, deploy, look at it live.
// The only code that publishes drafts. It refuses anything whose content differs from what the reviewers approved, and
// nothing leaves this Mac before that check, because the repository is public and a pushed branch already is, too.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { contentHash, frontmatter, referencedAssets } from "./draft-gate.mjs";
import { slugify } from "./project-root.mjs";

const SITE = process.env.DIARY_SITE || "https://blog.remnantsecurity.com";
const ORIGIN = process.env.DIARY_ORIGIN || "git@github.com:itrimble/product-diary.git";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function run(cmd, args, { cwd, env, minutes = 10, allow = false } = {}) {
  const done = spawnSync(cmd, args, { cwd, env: { ...process.env, ...env }, encoding: "utf8", timeout: minutes * 60000, maxBuffer: 1 << 26, input: "" });
  const what = `${cmd} ${args.slice(0, 2).join(" ")}`, limit = minutes < 1 ? `${+(minutes * 60).toFixed(1)} s` : `${minutes} minutes`;
  // A step killed for taking too long has nothing to say for itself, so say it here: a blank reason helps nobody.
  if (done.error?.code === "ETIMEDOUT" && !allow) throw new Error(`${what} timed out after ${limit}`);
  if (done.status !== 0 && !allow) throw new Error(`${what} failed: ${((done.stderr || "") + (done.stdout || "")).trim().slice(-400)}`);
  return { ok: done.status === 0, out: (done.stdout || "").trim() };
}

// A private clone. Never a checkout someone may be editing.
export function freshClone(dir) {
  const own = path.resolve(import.meta.dirname, "..");
  if (!fs.existsSync(path.join(dir, ".git"))) {
    fs.mkdirSync(path.dirname(dir), { recursive: true });
    // A copy-on-write copy of the installed clone takes no extra disk space; a second clone takes almost 900 MB.
    const copied = fs.statSync(path.join(own, ".git"), { throwIfNoEntry: false })?.isDirectory() && run("cp", ["-cR", own, dir], { allow: true }).ok;
    if (copied) run("git", ["remote", "set-url", "origin", ORIGIN], { cwd: dir });
    else { fs.rmSync(dir, { recursive: true, force: true }); run("git", ["clone", "-q", ORIGIN, dir], { minutes: 30 }); }
  }
  run("git", ["fetch", "-q", "origin", "+refs/heads/*:refs/remotes/origin/*", "--prune"], { cwd: dir });
  run("git", ["checkout", "-q", "-f", "--detach", "origin/main"], { cwd: dir });
  run("git", ["clean", "-fdq", "-e", "node_modules"], { cwd: dir });
  if (!fs.existsSync(path.join(dir, "node_modules"))) run("npm", ["ci", "--silent"], { cwd: dir });
  return dir;
}

// The overnight run names its entries after the project folder, and its story replaces nothing that has a distinct name.
// A draft called flightdeck.md would collide with it, so the address always says what happened.
export function pageSlug(folder, meta) {
  const own = folder.replace(/^\d{4}-\d{2}-\d{2}-/, "");
  if (/^[a-z0-9-]+$/.test(own) && own.split("-").length >= 4 && own !== slugify(meta.project || "")) return own;
  const small = new Set(["a", "an", "the", "and", "or", "of", "to", "in", "on", "for", "with", "my", "is", "it", "that", "at", "by"]);
  const words = slugify((meta.title || "").replace(/['’]/g, "")).split("-").filter((w) => !small.has(w)).slice(0, 8);
  if (words.length < 3) throw new Error("the title is too short to make a page address");
  return words.join("-");
}
// The overnight run skips any day whose history has a commit starting "Diary entry for <date>", so never start that way.
export const commitTitle = (date, title) => `Post for ${date}: ${title}`;

export function place(repo, dir, { date, slug }) {
  const day = path.join(repo, "posts", date), text = fs.readFileSync(path.join(dir, "post.md"), "utf8"), { meta } = frontmatter(text);
  const target = path.join(day, `${slug}.md`);
  if (fs.existsSync(target)) throw new Error(`posts/${date}/${slug}.md is already live`);
  fs.mkdirSync(path.join(day, "assets"), { recursive: true });
  for (const name of referencedAssets(text)) {
    const from = path.join(dir, "assets", name), to = path.join(day, "assets", name);
    if (fs.existsSync(to) && !fs.readFileSync(to).equals(fs.readFileSync(from))) throw new Error(`a different picture called ${name} is already live that day`);
    fs.copyFileSync(from, to);
  }
  fs.writeFileSync(target, text);
  const overview = path.join(day, "index.md");
  if (!fs.existsSync(overview)) fs.writeFileSync(overview, `${meta.summary.replace(/\s+$/, "").replace(/([^.!?])$/, "$1.")}\n`);
}

// The mini rewrites the same branch and site just after midnight. Stay out of its way.
export function overnightBusy(repo, now = new Date()) {
  const minutes = now.getHours() * 60 + now.getMinutes();
  if (minutes >= 23 * 60 + 15 || minutes < 3 * 60) return "the overnight diary has the site between 23:15 and 03:00";
  const open = run("gh", ["pr", "list", "--state", "open", "--json", "headRefName", "--jq", ".[].headRefName"], { cwd: repo }).out;
  return open.split("\n").some((b) => b.startsWith("diary/")) ? "an overnight diary pull request is still open" : "";
}

async function waitForChecks(repo, branch) {
  for (let i = 0; i < 60; i += 1) {
    const state = run("gh", ["pr", "view", branch, "--json", "statusCheckRollup"], { cwd: repo, allow: true });
    const checks = state.ok ? JSON.parse(state.out).statusCheckRollup || [] : [];
    const verify = checks.filter((c) => c.name === "verify");
    if (verify.some((c) => c.conclusion && c.conclusion !== "SUCCESS")) throw new Error("the required check failed on the pull request");
    if (verify.length && verify.every((c) => c.conclusion === "SUCCESS")) return;
    await wait(15000);
  }
  throw new Error("the required check did not finish in 15 minutes");
}

const status = (url) => run("curl", ["-s", "-o", "/dev/null", "-m", "30", "-w", "%{http_code}", url], { allow: true }).out;
export async function isLive(item, tries = 1) {
  const urls = [item.url, ...(item.assets || []).map((a) => `${SITE}/assets/${item.date}/${a}`)];
  for (let i = 0; i < tries; i += 1) {
    if (urls.every((u) => status(`${u}?check=${Date.now()}`) === "200")) return true;
    if (i + 1 < tries) await wait(15000);
  }
  return false;
}

// Build from merged main and make sure main did not move while deploying; the other Mac deploys too.
export function deploy(repo) {
  for (let i = 0; i < 3; i += 1) {
    freshClone(repo);
    const head = run("git", ["rev-parse", "HEAD"], { cwd: repo }).out;
    run("git", ["update-ref", `refs/backup/gh-pages/${new Date().toISOString().replace(/[:.]/g, "-")}`, "origin/gh-pages"], { cwd: repo });
    const done = run("bash", ["deploy.sh"], { cwd: repo, allow: true });
    run("git", ["fetch", "-q", "origin"], { cwd: repo });
    if (done.ok && run("git", ["rev-parse", "origin/main"], { cwd: repo }).out === head) return head;
  }
  throw new Error("the site could not be deployed from the latest main after three tries");
}

export async function publish({ repo, dir, hash, date, folder, dryRun = false, log = () => {} }) {
  if (contentHash(dir) !== hash) throw new Error("the post changed after it was approved");
  const { meta } = frontmatter(fs.readFileSync(path.join(dir, "post.md"), "utf8"));
  const slug = pageSlug(folder, meta), branch = `autopilot/${date}-${slug}`;
  freshClone(repo);
  place(repo, dir, { date, slug });
  const listed = run("node", ["bin/list-new-projects.mjs", date], { cwd: repo }).out;
  run("node", ["bin/validate-entries.mjs", date], { cwd: repo, env: { DIARY_NO_SURVEY: "1" } });
  run("node", ["build.mjs"], { cwd: repo });
  if (!fs.existsSync(path.join(repo, "dist", slug, date, "index.html"))) throw new Error("the page was not built");
  const assets = referencedAssets(fs.readFileSync(path.join(dir, "post.md"), "utf8"));
  const item = { url: `${SITE}/${slug}/${date}/`, slug, date, title: meta.title, assets };
  if (dryRun) return { ...item, dryRun: true };
  run("bash", ["bin/attest-day.sh", "sign", date], { cwd: repo });
  run("bash", ["bin/attest-day.sh", "verify", date], { cwd: repo });
  run("git", ["checkout", "-q", "-B", branch], { cwd: repo });
  run("git", ["add", "-A", "--", `posts/${date}`, "categories.json", "tags.json"], { cwd: repo });
  run("git", ["commit", "-q", "-m", commitTitle(date, meta.title)], { cwd: repo });
  run("git", ["push", "-q", "-f", "origin", branch], { cwd: repo });
  const body = `What changed: a project draft dated ${date}, published by bin/diary-autopilot.mjs.\n\nChecks run on this exact content (${hash.slice(0, 12)}): the blog checker, fixed privacy and repeat-picture rules, and two independent reviews of every picture and claim. Day validated, built and signed locally.${listed ? `\n\nNew project listed: ${listed}` : ""}`;
  if (!run("gh", ["pr", "list", "--head", branch, "--state", "open", "--json", "number", "--jq", ".[0].number"], { cwd: repo }).out) {
    run("gh", ["pr", "create", "--head", branch, "--base", "main", "--title", commitTitle(date, meta.title), "--body", body], { cwd: repo });
  }
  log(`pull request open for ${slug}; waiting for the required check`);
  await waitForChecks(repo, branch);
  run("gh", ["pr", "merge", branch, "--squash", "--delete-branch"], { cwd: repo });
  item.merged = true;
  try { item.commit = deploy(repo); item.live = await isLive(item, 16); } catch (error) { item.live = false; item.deployError = error.message; }
  return item;
}
