import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
import { zstdCompressSync } from "node:zlib";
import { fileURLToPath } from "node:url";

// Every message here is made up. Never paste a real one: this repository is public.
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "ian-words-")));
const home = path.join(root, "home"), projects = path.join(root, "projects"), out = path.join(root, "words");
Object.assign(process.env, { DIARY_WORDS_HOME: home, DIARY_PROJECTS_ROOT: projects, DIARY_WORDS_DIR: out });
test.after(() => fs.rmSync(root, { recursive: true, force: true }));
const { clean, collect, render, soundsLikeAnAgent, withoutBursts, wordsFor } = await import("../bin/ian-words.mjs");

const DAY = "2026-12-02", at = (h, m = 0) => new Date(2026, 11, 2, h, m).getTime(), iso = (h, m) => new Date(at(h, m)).toISOString();
const kite = path.join(projects, "kite"), other = path.join(projects, "other"), secret = path.join(projects, "hush");
const put = (file, data) => { const full = path.join(home, file); fs.mkdirSync(path.dirname(full), { recursive: true }); fs.writeFileSync(full, data); };
const jsonl = (...rows) => rows.map((r) => JSON.stringify(r)).join("\n") + "\n";
for (const dir of [kite, other, secret]) { fs.mkdirSync(path.join(dir, "src"), { recursive: true }); fs.writeFileSync(path.join(dir, "README.md"), "x"); }
fs.writeFileSync(path.join(projects, "PROJECTS.md"), "## do not promote\nhush\n");

const typed = (text, h, more = {}) => ({ type: "user", isSidechain: false, origin: { kind: "human" }, promptSource: "typed", timestamp: iso(h), cwd: path.join(kite, "src"), message: { content: text }, ...more });
const waiting = (prompt, h, m, more = {}) => ({ type: "attachment", isSidechain: false, timestamp: iso(h, m), cwd: kite, attachment: { type: "queued_command", commandMode: "prompt", humanTurn: true, origin: { kind: "human" }, timestamp: iso(h, m), prompt, ...more } });
put(".claude/projects/kite/a.jsonl", jsonl(
  typed("the kite string still looks like spagetti", 9),
  typed("yes, ship the red kite", 10, { promptSource: "suggestion_accepted" }),
  typed("the blue one wont turn left", 10, { promptSource: "queued", timestamp: iso(10, 10) }), typed("a script waited", 10, { promptSource: "queued", origin: undefined }),
  waiting("when i pull the string nothing happens", 10, 20), waiting("The user wants a longer tail. Keep the current reel running.", 10, 25),
  waiting("a task finished", 10, 30, { commandMode: "task-notification" }), waiting("another session wrote", 10, 35, { origin: { kind: "peer" } }),
  waiting("nobody typed this", 10, 40, { humanTurn: false }), waiting("a reminder", 10, 45, { isMeta: true }), { ...waiting("a helper waited", 10, 50), isSidechain: true },
  waiting("the kite string still looks like spagetti", 11, 0),
  typed("scripted run", 10, { promptSource: "sdk" }), typed("a helper wrote this", 10, { isSidechain: true }),
  typed("summary of earlier work", 10, { isCompactSummary: true }), typed("reminder from a hook", 10, { isMeta: true }),
  typed("wrong project", 11, { cwd: other }), typed("private project", 11, { cwd: secret }),
  { ...typed("the day before", 9), timestamp: new Date(2026, 11, 1, 9).toISOString() }));
fs.mkdirSync(path.join(home, ".codex"), { recursive: true });
for (const [n, cwd] of [[9, other], [12, kite]]) {
  const db = new DatabaseSync(path.join(home, `.codex/state_${n}.sqlite`));
  db.exec("create table threads (id text, cwd text)"); db.prepare("insert into threads values (?, ?)").run("s1", cwd); db.close();
}
put(".codex/history.jsonl", jsonl({ session_id: "s1", ts: at(12) / 1000, text: "make the tail longer" }, { session_id: "gone", ts: at(12) / 1000, text: "no folder known" }));
put(`.grok/sessions/${encodeURIComponent(kite)}/prompt_history.jsonl`, jsonl({ timestamp: iso(13), prompt: "it wont fly in the rain", is_bash: false }, { timestamp: iso(13, 5), prompt: "ls", is_bash: true }));
put(".gemini/antigravity-cli/history.jsonl", jsonl({ display: "is the reel fixed ?", timestamp: at(14), workspace: kite }));
const session = (more, text, source = "user") => zstdCompressSync(Buffer.from(jsonl({ type: "session", cwd: kite, ...more }, { type: "user/message", time: at(15), data: { content: [{ type: "text", text }], source: { kind: source } } })));
put(".dsh/sessions/kite/1/session.v4.jsonl.zstd", session({ delegationDepth: 0 }, "the wind is too strong"));
put(".dsh/sessions/kite/2/session.v4.jsonl.zstd", session({ parentSession: "1", delegationDepth: 1 }, "helper brief"));

test("collects only what Ian typed, about this project, on this day, from every tool", async () => {
  const rows = await collect(kite, DAY);
  assert.deepEqual(rows.map((r) => [r.tool, r.text]), [
    ["Claude Code", "the kite string still looks like spagetti"], ["Claude Code", "yes, ship the red kite"], ["Claude Code", "the blue one wont turn left"], ["Claude Code", "when i pull the string nothing happens"], ["Codex", "make the tail longer"],
    ["Grok", "it wont fly in the rain"], ["Gemini (Antigravity)", "is the reel fixed ?"], ["DeepSeek", "the wind is too strong"]]);
  assert.deepEqual(rows.filter((r) => r.accepted).map((r) => r.text), ["yes, ship the red kite"]);
});

test("the record says it is sorted by folder, and every reader of it is told to skip other subjects", async () => {
  const record = render(await collect(kite, DAY), "kite", DAY);
  assert.match(record, /^# What Ian typed in the kite folder on 2026-12-02\n/);
  assert.match(record, /by the folder he was working in, not by subject\. Use only the lines that are clearly about kite;/);
  for (const file of ["STYLE-GUIDE.md", "bin/review-prompt.md", "bin/repair-prompt.md"]) {
    assert.match(fs.readFileSync(path.join(repo, file), "utf8").replace(/\s+/g, " "), /sorted by folder, not by subject/, file);
  }
});

test("a project that must stay private gives nothing", async () => {
  assert.deepEqual(await collect(secret, DAY), []);
  assert.equal(await wordsFor(secret, DAY), null);
});

test("a repository that belongs to someone else gives nothing", async () => {
  const theirs = path.join(projects, "theirs");
  fs.mkdirSync(theirs);
  const source = { async *any() { yield { tool: "X", at: at(9), cwd: theirs, text: "look at this" }; } };
  spawnSync("git", ["init", "-q"], { cwd: theirs });
  assert.equal((await collect(theirs, DAY, { sources: source })).length, 1);
  spawnSync("git", ["remote", "add", "origin", "https://github.com/someone/theirs.git"], { cwd: theirs });
  assert.deepEqual(await collect(theirs, DAY, { sources: source }), []);
});

test("wording Ian only accepted is kept apart from wording Ian typed", async () => {
  const [mine, claudes] = render(await collect(kite, DAY), "kite", DAY).split("## Written by Claude, accepted by Ian");
  assert.match(mine, /spagetti/);
  assert.doesNotMatch(mine, /red kite/);
  assert.match(claudes, /red kite/);
});

test("what Ian sent while Claude was busy is kept, but never as his exact words", async () => {
  const text = render(await collect(kite, DAY), "kite", DAY), [mine, rest] = text.split("## Sent by Ian while Claude was busy"), queued = rest.split("## Written by Claude")[0];
  assert.match(queued, /do not quote them/);
  for (const line of [/wont turn left/, /nothing happens/]) { assert.match(queued, line); assert.doesNotMatch(mine, line); }
  assert.match(mine, /spagetti/);
  assert.doesNotMatch(queued, /spagetti/, "a line known to be typed stays quotable when a waiting copy exists");
  assert.match(fs.readFileSync(path.join(repo, "STYLE-GUIDE.md"), "utf8").replace(/\s+/g, " "), /sent while an AI was busy: use what he asked for or noticed, but don't quote it/);
});

test("the file is private and lands only in the state folder", async () => {
  const found = await wordsFor(kite, DAY);
  assert.ok(found.file.startsWith(out + path.sep));
  assert.equal(fs.statSync(found.file).mode & 0o777, 0o600);
  assert.equal(fs.statSync(found.dir).mode & 0o777, 0o700);
  assert.deepEqual(fs.readdirSync(kite).sort(), ["README.md", "src"]);
});

test("old files are cleared away", async () => {
  const old = path.join(out, "2026-01-01-kite-x"), then = new Date(Date.now() - 20 * 86400000);
  fs.mkdirSync(old, { recursive: true }); fs.utimesSync(old, then, then);
  await wordsFor(kite, DAY);
  assert.equal(fs.existsSync(old), false);
});

test("text written by another agent or pasted in is not Ian's", () => {
  const machine = ["The user wants a longer tail. Please add one after the render.", "Reply with exactly: READY.", "Read only: do not edit the kite.",
    "Leave every remaining kite untouched and do not replace any of them. Please continue with the read-only assessment and report back.",
    "The reel **must** hold", "That’s the renderer’s job", "[sudo] password for someone:"];
  for (const text of machine) { assert.equal(soundsLikeAnAgent(text), true, text); assert.equal(clean(text), "", text); }
  for (const text of ["i thought we fixed the string, it looks like spagetti again, same with the reel", "Is it done?"]) assert.equal(soundsLikeAnAgent(text), false, text);
  const burst = [0, 300, 700].map((ms) => ({ tool: "Gemini", at: at(9) + ms, text: `line ${ms}` }));
  assert.deepEqual(withoutBursts([...burst, { tool: "Gemini", at: at(10), text: "real" }]).map((r) => r.text), ["real"]);
});

test("secrets, addresses, pastes and commands are removed", () => {
  for (const text of ["my password is kite123", "the wifi password kite123", "use pwd kite123", "here is the api key", "github token below", "ghs_abcdefgh1234", "glpat-abcdefgh12", "clone https://ian:kite@example.com/x", "sk-abcdefghijklmnop1234", "/settings", "❯ ls", '<pasted_content id="1">log</pasted_content>', "[Image #3]"]) assert.equal(clean(text), "", text);
  assert.equal(clean("how many tokens per second on qwen4-35b"), "how many tokens per second on qwen4-35b");
  assert.equal(clean("try a8f3k2m9x7q1 now"), "try [code] now");
  assert.equal(clean("mail a.b@example.com about 10.1.2.3 [Image #2]"), "mail [email] about [address]");
  assert.equal(clean("/Users/someone/Downloads/kite\\ 2.png the kite is upside down"), "the kite is upside down");
});

test("one unreadable log does not lose the others", async () => {
  const warned = [];
  const rows = await collect(kite, DAY, { warn: (m) => warned.push(m), sources: {
    async *broken() { throw new Error("new format"); }, async *fine() { yield { tool: "X", at: at(9), cwd: kite, text: "still here" }; } } });
  assert.deepEqual(rows.map((r) => r.text), ["still here"]);
  assert.match(warned[0], /broken: new format/);
});

test("only the Claude drafter is pointed at the record, and its text never enters the prompt", () => {
  const bin = path.join(root, "bin");
  fs.mkdirSync(bin, { recursive: true });
  for (const name of ["claude", "codex"]) fs.writeFileSync(path.join(bin, name), "#!/bin/sh\n", { mode: 0o755 });
  const promptFor = (backend) => {
    const run = spawnSync("bash", [path.join(repo, "bin/spawn-diary-draft.sh"), "--project", kite, "--date", DAY, "--dry-run", "--backend", backend],
      { encoding: "utf8", env: { ...process.env, PATH: `${bin}:${process.env.PATH}`, ANTHROPIC_API_KEY: "fixture", XDG_CACHE_HOME: path.join(root, "cache"), DIARY_SCRIBE_PUBLISH: "" } });
    assert.equal(run.status, 0, run.stdout + run.stderr);
    return fs.readFileSync(run.stdout.match(/^  prompt: +(.+)$/m)[1], "utf8");
  };
  const withWords = promptFor("claude");
  assert.match(withWords, /words\.md` before drafting/);
  assert.doesNotMatch(withWords, /spagetti/);
  assert.match(withWords, /DIARY_SCRIBE_PUBLISH is 0 for this run/, "a drafter that read the record must not post to X");
  const without = promptFor("codex");
  assert.match(without, /no record for this day/);
  assert.match(without, /DIARY_SCRIBE_PUBLISH is 1 for this run/);
});

test("the last reader and the repair step check the same record", () => {
  for (const file of ["review-prompt.md", "repair-prompt.md"]) assert.match(fs.readFileSync(path.join(repo, "bin", file), "utf8"), /\{\{SAID\}\}/, file);
  assert.match(fs.readFileSync(path.join(repo, "bin/review-prompt.md"), "utf8"), /repeats something private/);
});
