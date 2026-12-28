#!/usr/bin/env node
// Decide whether a finished draft may be published without anyone looking at it.
//
//   node bin/draft-gate.mjs <draft-folder> [--no-repair] [--project=<folder>]      prints the verdict; publishes nothing
//
// Works on a frozen copy. Fixed rules run first, then two independent reviewers with read-only tools. Problems get up
// to two repair passes, each judged again from scratch. Anything that cannot be judged is held, never waved through.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { wordsFor } from "./ian-words.mjs";
import { marked } from "marked";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { resolveProject, slugify } from "./project-root.mjs";

const BIN = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(BIN, "..");
const RASTER = /\.(png|jpe?g|webp|gif)$/i, VIDEO = /\.(mp4|webm|mov)$/i;
const CHECKER = process.env.DIARY_BLOG_CHECKER || path.join(os.homedir(), ".agents/skills/product-diary-blog/scripts/blog-check.sh");
const CATALOG = path.join(os.homedir(), "projects/site-templates/docs/CATALOG.md");
const sha = (data) => crypto.createHash("sha256").update(data).digest("hex");
const block = (kind, quote, why, fix, unfixable = false) => ({ severity: "block", kind, quote, why, fix, unfixable });

export class Unavailable extends Error {}

export function frontmatter(text) {
  const meta = {};
  const found = text.match(/^---\n([\s\S]*?)\n---\n?/);
  for (const line of found ? found[1].split("\n") : []) {
    const at = line.indexOf(":");
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim().replace(/^["']|["']$/g, "");
  }
  return { meta, body: found ? text.slice(found[0].length) : text };
}

export function referencedAssets(text) {
  const names = new Set();
  for (const m of text.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)) names.add(m[1]);
  for (const m of text.matchAll(/(?:src|poster|href)=["']([^"']+)["']/g)) names.add(m[1]);
  return [...names].filter((n) => !/^(https?:|#|mailto:)/.test(n) && /\.[a-z0-9]{2,5}$/i.test(n)).map((n) => path.basename(n)).sort();
}

// The hash a verdict is bound to: the post plus exactly the files it shows.
export function contentHash(dir) {
  const text = fs.readFileSync(path.join(dir, "post.md"), "utf8");
  const parts = [sha(text)];
  for (const name of referencedAssets(text)) {
    const file = path.join(dir, "assets", name);
    parts.push(`${name}:${fs.existsSync(file) ? sha(fs.readFileSync(file)) : "missing"}`);
  }
  return sha(parts.join("\n"));
}

// Copy the post and only the files it shows. Links are refused: a draft must not be able to pull in other files.
export function snapshot(source, dest) {
  fs.mkdirSync(path.join(dest, "assets"), { recursive: true });
  const post = path.join(source, "post.md"), assets = fs.lstatSync(path.join(source, "assets"), { throwIfNoEntry: false });
  if (fs.lstatSync(source).isSymbolicLink() || (assets && !assets.isDirectory())) throw new Error("the draft folder or its assets folder is a link");
  if (!fs.lstatSync(post).isFile()) throw new Error("post.md is not a plain file");
  const text = fs.readFileSync(post, "utf8");
  fs.writeFileSync(path.join(dest, "post.md"), text);
  for (const name of referencedAssets(text)) {
    const file = path.join(source, "assets", name);
    if (fs.existsSync(file) && fs.lstatSync(file).isFile()) fs.copyFileSync(file, path.join(dest, "assets", name));
  }
  return dest;
}

function machineNames() {
  const names = [os.hostname().replace(/\.local$/, "")];
  for (const key of ["ComputerName", "LocalHostName"]) names.push(spawnSync("scutil", ["--get", key], { encoding: "utf8" }).stdout?.trim());
  const extra = path.join(os.homedir(), ".config/product-diary/private-terms");
  if (fs.existsSync(extra)) names.push(...fs.readFileSync(extra, "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")));
  return [...new Set(names.filter((n) => n && n.length > 3))];
}
export function privateText(text, names = machineNames()) {
  const rules = [
    ["an email address", /[A-Za-z0-9._%+-]{2,}@(?!example\.)[A-Za-z0-9-]{2,}\.(?:com|net|org|io|dev|edu|me|co)\b/],
    // The author's own short name is public. Anyone else's is not. (In text, the blog's validator rejects both.)
    ["someone else's home folder", new RegExp(`/(?:Users|home)/(?!(?:ian|${os.userInfo().username}|runner|shared|linuxbrew|dev|sample|demo|example|user|you)\\b)[a-z][a-z0-9_-]+`, "i")],
    ["an internal address", /\b(?:192\.168|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7]))\.\d{1,3}\.\d{1,3}\b/],
    ["an internal host name", /\b[A-Za-z0-9-]+\.(?:local|ts\.net)\b/],
    ["a key or token", /\b(?:sk-[A-Za-z0-9_-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|xox[bp]-[A-Za-z0-9-]{10,})/],
    ...names.map((n) => ["a computer's name", new RegExp(`(?<![\\w-])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/-/g, "-?")}(?![\\w-])`, "i")]),
  ];
  return rules.flatMap(([what, re]) => { const m = text.match(re); return m ? [{ what, found: m[0] }] : []; });
}

// An inactive window's title is grey on grey, and a plain scan reads nothing there. That is where a computer's name
// sits, and one reached the live site that way. Each setting below reads titles the others miss.
const TOP = ["-crop", "x110+0+0", "+repage"], GREY = ["-colorspace", "Gray", "-resize", "300%"];
const LOOKS = [[...TOP, ...GREY, "-normalize"], [...TOP, ...GREY, "-level", "60%,100%"], [...TOP, ...GREY, "-level", "0%,50%"],
  ["-colorspace", "Gray", "-resize", "200%", "-resize", "30000x30000>", "-level", "0%,50%"]];  // Tesseract stops at 32767 pixels
export function ocr(file) {
  const read = (input) => {
    const run = spawnSync("tesseract", ["stdin", "stdout", "--psm", "11"], { input, timeout: 120000, maxBuffer: 1 << 26 });
    if (run.status !== 0) throw new Unavailable(`could not read the text in ${path.basename(file)}`);
    return run.stdout.toString();
  };
  const looks = LOOKS.map((look) => {
    const run = spawnSync("magick", [`${file}[0]`, ...look, "png:-"], { timeout: 60000, maxBuffer: 1 << 28 });
    if (run.status !== 0) throw new Unavailable(`could not enlarge ${path.basename(file)}`);
    return run.stdout;
  });
  return [fs.readFileSync(file), ...looks].map(read).join("\n");
}
// A terminal's title or prompt names the machine, whichever machine it is.
const pictureText = (words, names) => [...privateText(words, names),
  ...(/(?:^|\s)[a-z][a-z0-9_-]+@[A-Za-z][A-Za-z0-9-]{2,}\s*(?:[—:~]|-\s)/m.test(words) ? [{ what: "a computer's name in a terminal title or prompt" }] : [])];

// PNG copies of charts and three frames of each video, so a reviewer that only opens pictures can judge them.
function renderForReview(dir, names) {
  const out = path.join(dir, "_review");
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out);
  const shown = [];
  for (const name of names) {
    const file = path.join(dir, "assets", name);
    if (!fs.existsSync(file)) continue;
    if (RASTER.test(name)) shown.push(`assets/${name}`);
    else if (/\.svg$/i.test(name)) {
      const run = spawnSync("rsvg-convert", ["-w", "1400", "-o", path.join(out, `${name}.png`), file], { timeout: 60000 });
      if (run.status !== 0) throw new Unavailable(`could not draw ${name}`);
      shown.push(`_review/${name}.png`);
    } else if (VIDEO.test(name)) {
      const seconds = Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { encoding: "utf8" }).stdout) || 0;
      if (!seconds) throw new Unavailable(`could not open ${name}`);
      for (const part of [0.05, 0.5, 0.95]) {
        const frame = `${name}-${Math.round(part * 100)}.png`;
        spawnSync("ffmpeg", ["-y", "-v", "error", "-ss", String(seconds * part), "-i", file, "-frames:v", "1", path.join(out, frame)], { timeout: 60000 });
        if (!fs.existsSync(path.join(out, frame))) throw new Unavailable(`could not take a frame from ${name}`);
        shown.push(`_review/${frame}`);
      }
    } else throw new Unavailable(`${name} cannot be shown to the reviewer`);
  }
  return shown;
}

// Git's own hash of every picture already live, so a reused one is found without opening any of them.
function livePictures(repo) {
  const list = spawnSync("git", ["-C", repo, "ls-tree", "-r", "origin/main", "posts/"], { encoding: "utf8", maxBuffer: 1 << 26 });
  if (list.status !== 0) throw new Unavailable("could not list the pictures already published");
  return new Map(list.stdout.split("\n").filter(Boolean).map((l) => l.match(/^\S+ \S+ (\S+)\t(.*)$/)).filter(Boolean).map((m) => [m[1], m[2]]));
}
const gitHash = (file) => { const d = fs.readFileSync(file); return crypto.createHash("sha1").update(`blob ${d.length}\0`).update(d).digest("hex"); };

// Judged on the page as it will be built, so code samples do not count. Anything that is not plainly written HTML is
// refused: a browser repairs broken markup in its own way, and a guess at how is where a script gets past a filter.
const words = (text) => new Set(text.trim().split(/\s+/));
const TAGS = words(`p h1 h2 h3 h4 h5 h6 a em strong b i u s del code pre ul ol li table thead tbody tr th td hr br blockquote img input figure
  figcaption video source div span sup sub kbd mark small details summary section time`);
const CHART_TAGS = words(`svg g path rect circle ellipse line polyline polygon text tspan defs lineargradient radialgradient stop clippath mask
  pattern marker symbol use title desc filter fegaussianblur feoffset feflood fecomposite femerge femergenode fedropshadow`);
// Attributes are listed too. No post or chart has ever used styling, and it is the quietest way to load something.
const ATTRIBUTES = /^(?:href|src|poster|alt|title|class|id|align|width|height|type|controls|preload|playsinline|muted|loop|open|start|checked|disabled|colspan|rowspan|datetime|loading|decoding|rel|target|role|aria-[a-z]+|data-[a-z-]+)$/;
const CHART_ATTRIBUTES = /^(?:xmlns|xmlns:xlink|xlink:href|href|version|viewbox|width|height|role|aria-[a-z]+|id|class|[xyrd]|[xy][12]|[cdrf][xy]|points|transform|offset|orient|ref[xy]|markerwidth|markerheight|markerunits|marker-(?:start|mid|end)|fill(?:-opacity|-rule)?|stroke(?:-[a-z]+)?|opacity|stop-(?:color|opacity)|font-[a-z]+|letter-spacing|text-anchor|dominant-baseline|dx|dy|clip-path|mask|filter|stddeviation|in2?|result|flood-(?:color|opacity)|operator|gradientunits|gradienttransform|patternunits|preserveaspectratio|xml:space|textlength|lengthadjust)$/;
const CHART_VALUE = /^(?:url\(#[\w-]+\)|[^&\\()]*|(?:(?:translate|rotate|scale|matrix|skewX|skewY|rgba?|hsla?)\([\d\s.,%-]*\)\s*)+)$/;
const TAG = /<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[a-zA-Z_][\w:.-]*(?:\s*=\s*(?:"[^"<]*"|'[^'<]*'|[^\s"'=<>`]+))?)*)\s*\/?>/g;
function* elements(html, tags, allowed, stop) {
  const rest = html.replace(TAG, " ").match(/<[\s\S]{0,80}/);
  if (rest) stop(rest[0], "Part of this is not plainly written HTML, so nobody can say how a browser would read it.");
  for (const [whole, closing, tag, attributes] of html.matchAll(TAG)) {
    if (!tags.has((closing || tag).toLowerCase())) stop(whole, `It contains a <${closing || tag}> element, which is not allowed.`);
    for (const [, name, raw = ""] of (attributes || "").matchAll(/([a-zA-Z_][\w:.-]*)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g)) {
      const key = name.toLowerCase(), value = raw.replace(/^["']|["']$/g, "").trim();
      if (!allowed.test(key)) stop(whole, `It uses ${key}, which is not allowed because it could run code or load something unseen.`);
      yield { whole, key, value };
    }
  }
}
const stopper = (problems, name) => (quote, why) => problems.push({ ...block("structure", name || quote.slice(0, 120), why, "A person has to look at this."), unfixable: true });
export function pageRules(body, assets, date) {
  const problems = [], stop = stopper(problems);
  for (const { whole, key, value } of elements(marked.parse(body), TAGS, ATTRIBUTES, stop)) {
    if (key === "href" && !/^(?:https?:\/\/|mailto:|#|\/(?!\/)|[\w.-]+(?:[/?#]|$))/i.test(value)) stop(whole, "This link does not go to an ordinary web page.");
    if (key !== "src" && key !== "poster") continue;
    const local = value.match(/^(?:\/assets\/(\d{4}-\d{2}-\d{2})\/)?([^/:?#&]+)$/);
    if (!local || (local[1] && date && local[1] !== date) || !assets.includes(local[2])) stop(whole, "The post shows something that is not one of its own checked files.");
  }
  return problems;
}
// A chart opened by its own address is a page too.
export function chartRules(name, source) {
  const problems = [], stop = stopper(problems, name);
  const svg = source.toString("utf8");
  if (Buffer.compare(Buffer.from(svg), source) !== 0) stop(name, "This chart is not plain UTF-8 text.");
  const plain = svg.replace(/^\uFEFF?\s*<\?xml version="1\.[01]"(?: encoding="utf-8")?(?: standalone="(?:yes|no)")?\s*\?>/i, "").replace(/<!--(?:(?!--)[\s\S])*-->/g, "");
  for (const { whole, key, value } of elements(plain, CHART_TAGS, CHART_ATTRIBUTES, stop)) {
    if (/(?:^|:)href$/.test(key) ? !/^#[\w-]+$/.test(value) : !key.startsWith("aria-") && !CHART_VALUE.test(value)) stop(whole, "This chart points at something outside itself.");
  }
  return problems;
}

export function fixedRules(dir, { live = new Map(), siblings = new Map(), date = "", names } = {}) {
  const text = fs.readFileSync(path.join(dir, "post.md"), "utf8");
  const { meta, body } = frontmatter(text);
  const problems = [], seen = new Map();
  for (const key of ["project", "title", "summary"]) if (!meta[key]) problems.push(block("structure", key, `The post has no ${key}.`, `Add a ${key} line to the header.`));
  for (const hit of privateText(text, names)) problems.push(block("privacy", hit.found, `The text contains ${hit.what}.`, "Remove it or replace it with a general description."));
  // The header is copied into the day's overview and the page's own tags.
  for (const [key, value] of Object.entries(meta)) if (/<|\]\(|\]:/.test(value)) problems.push(block("structure", `${key}: ${value}`.slice(0, 120), "The header may hold plain words only, no page code or links.", "Say it in plain words."));
  problems.push(...pageRules(body, referencedAssets(text), date));
  const sources = body.search(/^##+\s*Sources/m);
  for (const name of referencedAssets(text)) {
    const file = path.join(dir, "assets", name);
    if (!fs.existsSync(file)) { problems.push(block("picture", name, "The post shows a file that is not there.", "Remove the reference.")); continue; }
    if (![RASTER, VIDEO, /\.svg$/i].some((type) => type.test(name))) { problems.push({ ...block("picture", name, "Nothing here can look inside this kind of file.", "A person has to check it."), unfixable: true }); continue; }
    if (sources >= 0 && body.lastIndexOf(name) > sources) problems.push(block("structure", name, "This picture comes after the Sources section, where nobody will connect it to the story.", "Move it, with its caption, beside the paragraph it proves."));
    const hash = gitHash(file), before = live.get(hash), sibling = siblings.get(hash);
    if (before && !before.startsWith(`posts/${date}/`)) problems.push(block("repeat", name, `The same picture is already live in ${before}.`, "Remove it, or use one that shows this post's work."));
    else if (sibling) problems.push(block("repeat", name, `The same picture is used in an earlier draft, ${sibling}.`, "Remove it, or use one that shows this post's work."));
    if (seen.has(hash)) problems.push(block("repeat", name, `This is the same picture as ${seen.get(hash)}.`, "Keep one of them."));
    seen.set(hash, name);
    const words = RASTER.test(name) ? ocr(file) : /\.svg$/i.test(name) ? fs.readFileSync(file, "utf8") : "";
    if (/\.svg$/i.test(name)) problems.push(...chartRules(name, fs.readFileSync(file)));
    for (const hit of pictureText(words, names)) problems.push(block("privacy", name, `The picture shows ${hit.what}.`, "Remove this picture and its caption."));
  }
  return problems;
}

// Pictures in drafts dated before this one, in the same project.
function siblingPictures(draftDir) {
  const found = new Map(), parent = path.dirname(draftDir), self = path.basename(draftDir);
  for (const folder of fs.readdirSync(parent).filter((n) => /^\d{4}-\d{2}-\d{2}-/.test(n) && n < self)) {
    const post = path.join(parent, folder, "post.md");
    if (!fs.existsSync(post)) continue;
    for (const name of referencedAssets(fs.readFileSync(post, "utf8"))) {
      const file = path.join(parent, folder, "assets", name);
      if (fs.existsSync(file)) found.set(gitHash(file), folder);
    }
  }
  return found;
}

export const childEnv = () => ({ ...process.env, DIARY_SCRIBE: "0", DIARY_DISABLE_STOP_HOOK: "1", DIARY_SCRIBE_PUBLISH: "0" });
const SCHEMA = JSON.stringify({ type: "object", required: ["problems", "pictures"], properties: {
  problems: { type: "array", items: { type: "object", required: ["severity", "kind", "quote", "why", "fix", "unfixable"], properties: {
    severity: { enum: ["block", "minor"] }, kind: { enum: ["privacy", "wrong", "stale", "picture", "repeat", "structure", "style", "not-ready"] },
    quote: { type: "string" }, why: { type: "string" }, fix: { type: "string" }, unfixable: { type: "boolean" } } } },
  pictures: { type: "array", items: { type: "object", required: ["file", "shows", "private"], properties: {
    file: { type: "string" }, shows: { type: "string" }, private: { type: "array", items: { type: "string" } } } } } } });

// No shell, no network, no connectors, and none of this Mac's own instructions or hooks.
function askClaude(prompt, { cwd, project, words, repo = REPO, tools, model, schema, minutes = 15 }) {
  const args = ["-p", prompt, "--model", model, "--output-format", "json", "--setting-sources", "", "--strict-mcp-config",
    "--no-session-persistence", "--tools", tools, ...(tools.includes("Edit") ? ["--allowedTools", "Edit(./post.md)"] : []),  // reading is allowed in these folders only
    "--disallowedTools", "Read(**/.env*)", "Read(**/auth.json)", "Read(**/*.pem)", "--add-dir", project, path.dirname(CATALOG), REPO, repo, ...(words ? [words.dir] : [])];
  if (schema) args.push("--json-schema", schema);
  return new Promise((resolve, reject) => {
    const child = spawn(process.env.DIARY_CLAUDE_BIN || "claude", args, { cwd, env: childEnv(), stdio: ["ignore", "pipe", "pipe"], detached: true });
    let out = "", err = "";
    const timer = setTimeout(() => { try { process.kill(-child.pid, "SIGKILL"); } catch {} }, minutes * 60000);
    child.stdout.on("data", (d) => { out += d; });
    child.stderr.on("data", (d) => { err += d; });
    child.on("error", (e) => { clearTimeout(timer); reject(new Unavailable(e.message)); });
    child.on("close", (code) => {
      clearTimeout(timer);
      let reply;
      try { reply = JSON.parse(out); } catch { return reject(new Unavailable(`no usable answer (exit ${code}): ${(out || err).trim().slice(-200)}`)); }
      if (code !== 0 || reply.is_error) return reject(new Unavailable(String(reply.result || err).slice(0, 200)));
      resolve(reply);
    });
  });
}

const fill = (text, values) => text.replace(/\{\{([A-Z]+)\}\}/g, (_, key) => { if (!(key in values)) throw new Error(`no value for ${key}`); return values[key]; });
const today = () => new Date().toLocaleDateString("en-CA");

const said = (words) => words ? `\`${words.file}\`` : "(no record for this day)";

async function review(dir, context, shown) {
  const [head, pictures, words] = fs.readFileSync(path.join(BIN, "review-prompt.md"), "utf8").split(/<<(?:PICTURES|WORDS)>>\n/);
  const values = { TODAY: today(), DATE: context.date, PROJECT: context.project, CATALOG, SAID: said(context.words), LIVE: context.livePosts || "(none)", PICTURES: shown.map((f) => `- ${f}`).join("\n") };
  const ask = async (focus) => {
    const reply = await askClaude(fill(head, { ...values, FOCUS: fill(focus, values) }), { cwd: dir, project: context.project, words: context.words, repo: context.repo, tools: "Read,Glob,Grep", model: context.model, schema: SCHEMA });
    const answer = reply.structured_output;
    if (!answer || !Array.isArray(answer.problems) || !Array.isArray(answer.pictures)) throw new Unavailable("the reviewer's answer was incomplete");
    return answer;
  };
  const [a, b] = await Promise.all([ask(pictures), ask(words)]);
  const opened = new Set(a.pictures.map((p) => path.basename(p.file)));
  const missed = shown.filter((f) => !opened.has(path.basename(f)));
  if (missed.length) throw new Unavailable(`the reviewer did not report on ${missed.join(", ")}`);
  const problems = [...a.problems, ...b.problems];
  for (const p of a.pictures) if (p.private.length && !problems.some((x) => x.severity === "block" && x.quote.includes(path.basename(p.file)))) {
    problems.push(block("privacy", path.basename(p.file), `The picture shows ${p.private.join(", ")}.`, "Remove this picture and its caption."));
  }
  return problems;
}

function runChecker(dir, date, tries = 3) {
  const run = spawnSync("bash", [CHECKER, path.join(dir, "post.md"), path.join(dir, "assets"), date], { encoding: "utf8", timeout: 600000, env: { ...process.env, BLOG_REPO: process.env.BLOG_REPO || REPO } });
  if (run.status === 0 && /^PASS:/m.test(run.stdout)) return [];
  const lines = (run.stdout || "").split("\n").filter((l) => /FAIL|MISSING|not resolve|does not/.test(l) && !/^FAIL: fix the above/.test(l));
  // Another run updating the same clone at that moment is not the draft's fault.
  if (!lines.length && tries > 1 && /cannot lock ref|index\.lock|unable to update local ref/.test(run.stderr || "")) {
    spawnSync("sleep", ["5"]);
    return runChecker(dir, date, tries - 1);
  }
  if (!lines.length) throw new Unavailable(`the blog checker did not finish: ${(run.stderr || run.stdout || "").trim().slice(-200)}`);
  return lines.map((l) => block("structure", l.slice(0, 300), "The blog's own rules reject this.", "Change the post so the rule passes."));
}

function livePostsFor(repo, meta, project, skip) {
  const wanted = new Set([slugify(meta.project || ""), slugify(path.basename(project))]), rows = [];
  for (const day of fs.readdirSync(path.join(repo, "posts")).filter((d) => /^\d{4}-/.test(d)).sort().reverse().slice(0, 45)) {
    for (const file of fs.readdirSync(path.join(repo, "posts", day)).filter((f) => f.endsWith(".md") && f !== "index.md")) {
      const { meta: live } = frontmatter(fs.readFileSync(path.join(repo, "posts", day, file), "utf8"));
      if (live.title !== skip && wanted.has(slugify(live.project || ""))) rows.push(`  - ${path.join(repo, "posts", day, file)}: ${live.title || ""}. ${live.summary || ""}`);
    }
  }
  return rows.slice(0, 12).join("\n");
}

// Returns { verdict: "pass"|"hold", problems, minor, repairs, dir, hash }. Throws Unavailable when it cannot judge.
export async function judge(draftDir, { workRoot, repo = REPO, repairs = 2, model = process.env.DIARY_REVIEW_MODEL || "claude-opus-5-5", log = () => {}, skipTitle, projectDir } = {}) {
  const date = path.basename(draftDir).slice(0, 10);
  const project = projectDir || resolveProject(draftDir) || path.resolve(draftDir, "../../..");
  const dir = snapshot(draftDir, fs.mkdtempSync(path.join(workRoot, "review-")));
  const original = fs.readFileSync(path.join(dir, "post.md"), "utf8");
  const { meta } = frontmatter(original);
  const words = await wordsFor(project, date, { warn: (m) => log(`skipped ${m}`) }).catch((e) => { log(`no record of what Ian typed: ${e.message}`); return null; });
  const context = { date, project, words, repo, model, livePosts: livePostsFor(repo, meta, project, skipTitle) };
  const rules = { live: livePictures(repo), siblings: siblingPictures(draftDir), date };
  for (let round = 0; ; round += 1) {
    let problems = fixedRules(dir, rules);
    problems.push(...runChecker(dir, date));
    // A picture that must go makes a paid review of the same copy pointless; repair first.
    if (!problems.length || round >= repairs) {
      const text = fs.readFileSync(path.join(dir, "post.md"), "utf8");
      const shown = renderForReview(dir, referencedAssets(text));
      for (const frame of shown.filter((f) => VIDEO.test(f.replace(/-\d+\.png$/, "")))) {
        for (const hit of pictureText(ocr(path.join(dir, frame)), rules.names)) problems.push(block("privacy", frame, `The video shows ${hit.what}.`, "Remove this video and its caption."));
      }
      problems.push(...await review(dir, context, shown));
    }
    const blocking = problems.filter((p) => p.severity === "block");
    log(`round ${round + 1}: ${blocking.length} blocking, ${problems.length - blocking.length} minor`);
    const result = { problems: blocking, minor: problems.filter((p) => p.severity !== "block"), repairs: round, dir, hash: contentHash(dir), model };
    if (!blocking.length) return { verdict: "pass", ...result };
    if (round >= repairs || blocking.some((p) => p.unfixable)) return { verdict: "hold", ...result };
    const before = contentHash(dir);
    const values = { TODAY: today(), DATE: date, PROJECT: project, SAID: said(words), CONTRACT: path.join(REPO, "bin/ENTRY-CONTRACT.md"), STYLE: path.join(REPO, "STYLE-GUIDE.md"),
      PROBLEMS: blocking.map((p, i) => `${i + 1}. [${p.kind}] ${p.quote}\n   Why: ${p.why}\n   Fix: ${p.fix}`).join("\n") };
    await askClaude(fill(fs.readFileSync(path.join(BIN, "repair-prompt.md"), "utf8"), values), { cwd: dir, project, words, tools: "Read,Glob,Grep,Edit", model });
    if (contentHash(dir) === before) return { verdict: "hold", ...result };
  }
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const draft = process.argv[2] && path.resolve(process.argv[2]);
  if (!draft || !fs.existsSync(path.join(draft, "post.md"))) { console.error("usage: draft-gate.mjs <draft-folder> [--no-repair] [--project=<folder>]"); process.exit(2); }
  const workRoot = fs.mkdtempSync(path.join(os.tmpdir(), "draft-gate-"));
  const { meta } = frontmatter(fs.readFileSync(path.join(draft, "post.md"), "utf8"));
  try {
    const result = await judge(draft, { workRoot, repairs: process.argv.includes("--no-repair") ? 0 : 2, log: (l) => console.error(l), skipTitle: meta.title,
      projectDir: process.argv.find((a) => a.startsWith("--project="))?.slice(10) });
    console.log(JSON.stringify(result, null, 2));
    process.exit(result.verdict === "pass" ? 0 : 1);
  } catch (error) { console.error(`held, could not judge: ${error.message}`); process.exit(3); }
}
