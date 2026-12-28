import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// Stand-ins for the checker and the reviewer; nothing here reaches the network or a model.
const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "gate-")));
test.after(() => fs.rmSync(base, { recursive: true, force: true }));
const exe = (name, text) => { const f = path.join(base, name); fs.writeFileSync(f, text, { mode: 0o755 }); return f; };
process.env.DIARY_BLOG_CHECKER = exe("checker.sh", `#!/bin/bash\nif [ -n "$GATE_LOCK" ] && [ ! -e "$GATE_LOCK" ]; then touch "$GATE_LOCK"; echo "error: cannot lock ref 'refs/remotes/origin/main'" >&2; exit 1; fi\ngrep -q BROKEN "$1" && { echo "FAIL no images"; exit 1; }\necho "PASS: ok"\n`);
process.env.DIARY_WORDS_HOME = path.join(base, "no-logs");
process.env.DIARY_CLAUDE_BIN = exe("claude.mjs", `#!/usr/bin/env node
import fs from "node:fs";
const a = process.argv, prompt = a[a.indexOf("-p") + 1];
fs.appendFileSync(process.env.GATE_LOG, JSON.stringify({ args: a.slice(4), scribe: process.env.DIARY_SCRIBE }) + "\\n");
const post = fs.readFileSync("post.md", "utf8"), mode = process.env.GATE_MODE;
if (mode === "limit") { console.log("You've hit your 5-hour limit"); process.exit(1); }
const say = (o) => { console.log(JSON.stringify({ is_error: false, result: "", structured_output: o })); };
if (prompt.startsWith("Fix the problems")) { if (mode !== "stubborn") fs.writeFileSync("post.md", post.replace("WRONG", "right").replace(/BROKEN/, "")); say(null); process.exit(0); }
const files = [...prompt.matchAll(/^- ((?:assets|_review)\\/\\S+)$/gm)].map(m => m[1]);
const problems = post.includes("WRONG") ? [{ severity: "block", kind: "wrong", quote: "WRONG", why: "It is wrong.", fix: "Say right.", unfixable: mode === "unfixable" }] : [{ severity: "minor", kind: "style", quote: "x", why: "y", fix: "z", unfixable: false }];
say({ problems, pictures: mode === "lazy" ? [] : files.map(file => ({ file, shows: "a chart", private: mode === "private" ? ["a computer's name"] : [] })) });
`);
process.env.GATE_LOG = path.join(base, "calls.log");
const { chartRules, contentHash, fixedRules, judge, ocr, pageRules, privateText, referencedAssets, snapshot, Unavailable } = await import("../bin/draft-gate.mjs");

const SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>';
const post = (body) => `---\nproject: Demo\ntitle: A demo post\nsummary: A summary\n---\n${body}\n\n## Sources\n\n- [a](https://example.com/a.html)\n`;
function draft(t, body, assets = {}) {
  const root = fs.mkdtempSync(path.join(base, "p-")), dir = path.join(root, "content/blog/2026-12-20-demo");
  fs.mkdirSync(path.join(dir, "assets"), { recursive: true });
  fs.writeFileSync(path.join(dir, "post.md"), post(body));
  for (const [name, text] of Object.entries(assets)) fs.writeFileSync(path.join(dir, "assets", name), text);
  return dir;
}
function site() {
  const repo = fs.mkdtempSync(path.join(base, "site-"));
  fs.mkdirSync(path.join(repo, "posts/2026-12-01/assets"), { recursive: true });
  fs.writeFileSync(path.join(repo, "posts/2026-12-01/assets/live.svg"), SVG + "<!--live-->");
  fs.writeFileSync(path.join(repo, "posts/2026-12-01/demo.md"), "---\nproject: Demo\ntitle: Live\n---\nx\n");
  const git = (...a) => execFileSync("git", ["-C", repo, "-c", "user.name=T", "-c", "user.email=t@example.com", ...a], { stdio: "pipe" });
  git("init", "-q"); git("add", "-A"); git("commit", "-q", "-m", "x"); git("update-ref", "refs/remotes/origin/main", "HEAD");
  return repo;
}
const repo = site();
const run = (dir, mode = "ok", more = {}) => { process.env.GATE_MODE = mode; return judge(dir, { workRoot: base, repo, model: "test", ...more }); };
const kinds = (problems) => problems.map((p) => p.kind);

test("private details are caught in text and charts, and ordinary text is not", () => {
  const names = ["Studio-Nine"];
  for (const bad of ["me@gmail.com", "/Users/priya/projects", "192.168.12.66", "100.100.4.2", "nas.local", "box.tail1.ts.net", "ian@Studio-Nine", "StudioNine — zsh"]) assert.ok(privateText(bad, names).length, bad);
  for (const fine of ["~/projects/app", "/Users/ian/projects", "/home/sample/app", "@itrimble", "user@example.com", "MacBook Pro with M4 Max", "10.5.2", "CleanShot 16.59.40@2"]) assert.deepEqual(privateText(fine, names), [], fine);
});

test("fixed rules find repeats, pictures after Sources and missing files", t => {
  const dir = draft(t, "![a](one.svg)\n\n![b](two.svg)\n\n![c](gone.svg)\n\n![d](live.svg)", { "one.svg": SVG, "two.svg": SVG, "live.svg": SVG + "<!--live-->" });
  fs.appendFileSync(path.join(dir, "post.md"), "\n![late](late.svg)\n"); fs.writeFileSync(path.join(dir, "assets/late.svg"), SVG + " ");
  const live = new Map([[execFileSync("git", ["hash-object", path.join(dir, "assets/live.svg")], { encoding: "utf8" }).trim(), "posts/2026-12-01/assets/live.svg"]]);
  const found = fixedRules(dir, { live, date: "2026-12-20", names: [] }).map((p) => `${p.kind} ${p.quote}`).sort();
  assert.deepEqual(found, ["picture gone.svg", "repeat live.svg", "repeat two.svg", "structure late.svg"]);
});

test("only the files a post shows are copied, and links are refused", t => {
  const dir = draft(t, '![a](one.svg)\n<video poster="/assets/2026-12-20/still.png"><source src="/assets/2026-12-20/clip.mp4"></video>', { "one.svg": SVG, "unused-private.png": "x", "still.png": "s" });
  fs.symlinkSync("/etc/hosts", path.join(dir, "assets/clip.mp4"));
  assert.deepEqual(referencedAssets(fs.readFileSync(path.join(dir, "post.md"), "utf8")), ["clip.mp4", "one.svg", "still.png"]);
  const copy = snapshot(dir, fs.mkdtempSync(path.join(base, "s-")));
  assert.deepEqual(fs.readdirSync(path.join(copy, "assets")).sort(), ["one.svg", "still.png"]);
  const before = contentHash(copy);
  fs.writeFileSync(path.join(copy, "assets/one.svg"), "changed");
  assert.notEqual(contentHash(copy), before);
});

test("a clean draft passes; minor notes do not hold it; reviewers get no shell and start no scribe", async t => {
  fs.writeFileSync(process.env.GATE_LOG, "");
  const result = await run(draft(t, "All good."));
  assert.equal(result.verdict, "pass");
  assert.equal(result.hash, contentHash(result.dir));
  const calls = fs.readFileSync(process.env.GATE_LOG, "utf8").trim().split("\n").map((l) => JSON.parse(l));
  assert.equal(calls.length, 2);
  for (const c of calls) { assert.equal(c.scribe, "0"); assert.equal(c.args[c.args.indexOf("--tools") + 1], "Read,Glob,Grep"); assert.ok(!c.args.includes("Bash")); assert.ok(!c.args.includes("--allowedTools")); }
});

test("a fixable problem is repaired in the copy, judged again, and the project's draft is untouched", async t => {
  const dir = draft(t, "This is WRONG. BROKEN"), before = contentHash(dir);
  const result = await run(dir);
  assert.deepEqual([result.verdict, contentHash(dir)], ["pass", before]);
  assert.ok(result.repairs >= 1);
  assert.match(fs.readFileSync(path.join(result.dir, "post.md"), "utf8"), /This is right/);
});

test("problems that cannot be fixed, or are not fixed, hold the draft", async t => {
  for (const mode of ["unfixable", "stubborn"]) assert.equal((await run(draft(t, "This is WRONG."), mode)).verdict, "hold", mode);
  assert.equal((await run(draft(t, "This is WRONG."), "ok", { repairs: 0 })).verdict, "hold");
});

test("when the reviewer cannot answer, nothing is approved", async t => {
  await assert.rejects(run(draft(t, "All good."), "limit"), Unavailable);
});

test("another run updating the same clone is waited out, not held against the draft", async t => {
  process.env.GATE_LOCK = path.join(base, "locked-once");
  t.after(() => { delete process.env.GATE_LOCK; });
  assert.equal((await run(draft(t, "All good."))).verdict, "pass");
  assert.ok(fs.existsSync(process.env.GATE_LOCK));
});

const canDraw = (process.env.PATH || "").split(":").some((d) => fs.existsSync(path.join(d, "rsvg-convert")));
test("a picture the reviewer skipped, or marked private, is never approved", { skip: !canDraw && "needs rsvg-convert" }, async t => {
  await assert.rejects(run(draft(t, "![a](one.svg)", { "one.svg": SVG }), "lazy"), /did not report on/);
  const result = await run(draft(t, "![a](one.svg)", { "one.svg": SVG }), "private", { repairs: 0 });
  assert.deepEqual([result.verdict, kinds(result.problems)], ["hold", ["privacy"]]);
});

const canRead = ["magick", "tesseract"].every((tool) => (process.env.PATH || "").split(":").some((d) => fs.existsSync(path.join(d, tool))));
test("a computer's name in a faint window title is found", { skip: !canRead && "needs ImageMagick and Tesseract" }, t => {
  const font = ["/System/Library/Fonts/SFNS.ttf", "/System/Library/Fonts/Helvetica.ttc"].find((f) => fs.existsSync(f));
  if (!font) return t.skip("needs a Mac system font");
  for (const [bar, ink] of [["#24282b", "#66696c"], ["#f6f6f6", "#b4b4b4"]]) {
    const dir = draft(t, "![a](shot.png)", {}), file = path.join(dir, "assets/shot.png");
    execFileSync("magick", ["-size", "1400x300", `xc:#2b2f3c`, "-fill", bar, "-draw", "rectangle 0,0 1400,62", "-font", font, "-pointsize", "26", "-fill", ink,
      "-annotate", "+200+41", "~ — priya@Studio-Nine — ~ — -zsh — 131x24", file]);
    assert.match(ocr(file), /Studio-?Nine/, bar);
    assert.deepEqual(kinds(fixedRules(dir, { names: [] })), ["privacy"], `${bar}, a machine nobody listed`);
  }
});

test("a page may only hold ordinary elements and its own checked files", () => {
  const why = (body, assets = ["one.svg"]) => pageRules(body, assets, "2026-12-20").length;
  for (const fine of ["![a](one.svg)", '<figure><img src="/assets/2026-12-20/one.svg" alt="x > y"><figcaption>c</figcaption></figure>', "`<script>alert(1)</script>`",
    "```\n<iframe src=x>\n```", "[a](https://example.com/a) [b](/other/2026-12-01/) [c](#top)", "| a | b |\n|---|---|\n| 1 < 2 | 3 |"]) assert.equal(why(fine), 0, fine);
  for (const bad of ["<script>x()</script>", "<iframe src='https://example.com'></iframe>", "<img src=one.svg onerror=x()>", '<img src="one.svg" ONLOAD = "x()">', "[a](javascript:x)",
    "![a](https://example.com/tracker.png)", '<img src="//example.com/a.png">', "<video poster=https://example.com/a.png></video>", '<img srcset="https://example.com/a.png 2x">',
    '<img src="/assets/2026-12-01/one.svg">', "![a](two.svg)", '<div style="background:url(https://example.com/a.png)">x</div>', "<svg onload=x()>",
    "<!--><script>x()</script>-->", "<!-- a --!><script>x()</script>", `<p title='"'x="><script>x()</script>">a</p>`, '<a "><script>x()</script>">a</a>', "<div>\n<p/onclick=x()>a</p>\n</div>", "<p <script>x()</script>", "<?x?>", '<p style="color:red">x</p>', '<p style="background:u&#114;l(//example.com/a)">x</p>', '<table background="https://example.com/a.png"><tr><td>x</td></tr></table>', '<a href="https://example.com/" ping="https://example.com/p">x</a>', "<![CDATA[x]]>"]) assert.ok(why(bad) > 0, bad);
});

test("files nobody can look inside, and charts with code, always wait for a person", t => {
  const dir = draft(t, '[a](#x)\n\n<a href="notes.zip">zip</a>\n\n![c](code.svg)', { "notes.zip": "PK", "code.svg": '<svg xmlns="http://www.w3.org/2000/svg"><script>x()</script></svg>' });
  const found = fixedRules(dir, { date: "2026-12-20", names: [] });
  assert.deepEqual([...new Set(found.map((p) => `${p.quote} ${p.unfixable}`))].sort(), ["code.svg true", "notes.zip true"]);
});

test("a draft cannot reach outside its own folder through a link", t => {
  const dir = draft(t, "![a](one.svg)", { "one.svg": SVG }), into = () => fs.mkdtempSync(path.join(base, "l-"));
  const alias = path.join(path.dirname(dir), "2026-12-20-alias");
  fs.symlinkSync(dir, alias);
  assert.throws(() => snapshot(alias, into()), /is a link/);
  fs.renameSync(path.join(dir, "assets"), path.join(dir, "real"));
  fs.symlinkSync(path.join(dir, "real"), path.join(dir, "assets"));
  assert.throws(() => snapshot(dir, into()), /is a link/);
});

test("charts may hold shapes and text, never code or anything loaded from outside", () => {
  const rules = (inside, head = "") => chartRules("c.svg", Buffer.from(`${head}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9">${inside}</svg>`)).length;
  for (const fine of ['<!-- note --><rect width="9" height="9" fill="url(#g)"/><text x="1">a &lt; b</text>', '<g transform="translate(4, 5) rotate(-90)"><path d="M0 0L9 9" stroke="rgba(0, 0, 0, .5)"/></g>', '<defs><linearGradient id="g"><stop offset="0"/></linearGradient></defs><use href="#g"/>']) assert.equal(rules(fine, '<?xml version="1.0" encoding="UTF-8"?>'), 0, fine);
  for (const bad of ["<script>x()</script>", "<s:script xmlns:s='http://www.w3.org/2000/svg'>x()</s:script>", '<a href="java&#115;cript:x()"><text>a</text></a>', '<image href="https://example.com/a.png"/>', '<use href="data:x"/>',
    '<set attributeName="onload" to="x()"/>', '<rect onclick="x()"/>', "<style>@import 'x'</style>", '<rect fill="u&#114;l(https://example.com/a)"/>', '<rect fill="u\\72l(https://example.com/a)"/>', '<rect style="fill:image-set(x)"/>', '<rect cursor="url(https://example.com/a)"/>', '<rect fill="url(https://example.com/a)"/>', "<![CDATA[x]]>"]) assert.ok(rules(bad) > 0, bad);
  assert.ok(rules("", '<!DOCTYPE svg [<!ENTITY a "x">]>') > 0);
  assert.ok(chartRules("c.svg", Buffer.from("<svg></svg>", "utf16le")).length > 0);
});

test("page code in the header is stopped too, because it is copied into the day's overview", t => {
  const dir = draft(t, "![a](one.svg)", { "one.svg": SVG }), file = path.join(dir, "post.md"), text = fs.readFileSync(file, "utf8");
  fs.writeFileSync(file, text.replace("summary: A summary", "summary: A <img src=x onerror=x()> summary"));
  assert.deepEqual(kinds(fixedRules(dir, { date: "2026-12-20", names: [] })), ["structure"]);
});
