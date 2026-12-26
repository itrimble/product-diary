import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { activity, draftFolders, knownProjects, notReady, pickProjects, settled } from "../bin/diary-autopilot.mjs";
import { commitTitle, overnightBusy, pageSlug, place, publish, run } from "../bin/draft-publish.mjs";
import { excludedNames, isExcluded, isExcludedCopy, isOwnWork, projectKey, resolveProject } from "../bin/project-root.mjs";

const repo = path.resolve(import.meta.dirname, "..");
function box(t) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "autopilot-")));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
const write = (file, text = "x", minutesAgo = 0) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  const at = new Date(Date.now() - minutesAgo * 60000);
  fs.utimesSync(file, at, at);
};
const git = (dir, ...args) => execFileSync("git", ["-C", dir, "-c", "user.name=T", "-c", "user.email=t@example.com", ...args], { stdio: "pipe" });
const today = new Date().toLocaleDateString("en-CA");
const config = { since: "2020-01-01", exclude: [], quietMinutes: 45 };
const noon = () => { const d = new Date(); d.setHours(12, 0, 0, 0); return d.getTime(); };
const at = (file, ms) => { write(file); fs.utimesSync(file, new Date(ms), new Date(ms)); };

test("a session deep inside a project belongs to the project", t => {
  const root = box(t);
  for (const d of ["voice/.git", "voice/app/VoiceApp", "voice/content/blog/2026-12-11-voice", "box/exporter/static/icons", "box/notes"]) fs.mkdirSync(path.join(root, d), { recursive: true });
  write(path.join(root, "voice/app/VoiceApp/Package.swift"));
  write(path.join(root, "box/exporter/package.json"));
  const find = (d) => path.relative(root, resolveProject(path.join(root, d), [root]));
  assert.equal(find("voice/app/VoiceApp"), "voice");
  assert.equal(find("voice/content/blog/2026-12-11-voice"), "voice");
  assert.equal(find("box/exporter/static/icons"), "box/exporter");
  assert.equal(find("box/notes"), "box");
  assert.equal(resolveProject(os.tmpdir(), [root]), null);
  assert.ok(knownProjects([root], "/nonexistent").includes(path.join(root, "box/exporter")));
});

test("projects listed as infra or do not promote stay out, with everything inside them", t => {
  const root = box(t);
  write(path.join(root, "PROJECTS.md"), "## now\nfine\n## infra (x)\npihole, My Box\n## do not promote\nsecret_game");
  const names = excludedNames([root]);
  for (const p of ["pihole", "secret_game", "my-box/child", "product-diary"]) assert.equal(isExcluded(path.join(root, p), names), true, p);
  assert.equal(isExcluded(path.join(root, "fine"), names), false);
});

test("the session hook records the project without git, and leaves writing to the autopilot", t => {
  const dir = box(t), logs = path.join(dir, "logs"), projects = path.join(dir, "projects");
  write(path.join(projects, "newthing/README.md")); write(path.join(projects, "PROJECTS.md"), "## infra\nnone");
  fs.mkdirSync(path.join(projects, "newthing/src/deep"), { recursive: true });
  write(path.join(dir, "autopilot.plist"));
  const run = (plist) => spawnSync("bash", [path.join(repo, "bin/diary-session-start.sh")], { encoding: "utf8", input: JSON.stringify({ cwd: path.join(projects, "newthing/src/deep") }),
    env: { ...process.env, DIARY_SCRIBE: "", DIARY_PROJECTS_ROOT: projects, DIARY_SCRIBE_LOG_DIR: logs, DIARY_SCRIBE_DRY_RUN: "1", DIARY_AUTOPILOT_PLIST: plist } });
  assert.equal(run(path.join(dir, "autopilot.plist")).stdout, "");
  assert.match(fs.readFileSync(path.join(logs, "opened.log"), "utf8"), /\/projects\/newthing\n/);
  assert.match(fs.readFileSync(path.join(logs, "session-start.log"), "utf8"), /skip autopilot:newthing/);
  for (let i = 0; i < 5; i += 1) write(path.join(projects, `newthing/src/${i}.js`));
  assert.match(run("/nonexistent").stdout, /would launch for newthing/);
});

test("only files changed that day count as that day's work", t => {
  const root = box(t);
  git(root, "init", "-q");
  write(path.join(root, "old-edit.txt"), "never committed", 3 * 1440);
  write(path.join(root, "content/blog/x/post.md"));
  assert.deepEqual(activity(root, today), { files: 0, commits: 0, last: 0 });
  write(path.join(root, "src/new.js"));
  assert.equal(activity(root, today).files, 1);
  const boxed = path.join(root, "box");
  write(path.join(boxed, "note.txt")); write(path.join(boxed, "child/package.json"));
  assert.equal(activity(boxed, today).files, 1, "a project inside a box folder counts as itself");
});

test("a project is written up once a day, after it goes quiet, and only once per repository", t => {
  const root = box(t), a = path.join(root, "a"), clone = path.join(root, "a-copy"), now = noon() + 3600000;
  for (const dir of [a, clone]) {
    fs.mkdirSync(dir); git(dir, "init", "-q"); git(dir, "remote", "add", "origin", "git@github.com:itrimble/a.git");
    for (let i = 0; i < 6; i += 1) at(path.join(dir, `f${i}`), noon());
  }
  assert.equal(projectKey(a), projectKey(clone));
  const state = { written: {} }, none = new Set();
  const picked = pickProjects([a, clone], state, config, now, none);
  assert.equal(picked.length, 1);
  assert.equal(pickProjects([a], state, config, noon() + 600000, none).length, 0, "still busy ten minutes ago");
  state.written[picked[0].id] = { failed: true, tries: 1 };
  assert.equal(pickProjects([a], state, config, now, none).length, 1, "one retry after a failure");
  state.written[picked[0].id] = { failed: true, tries: 2 };
  assert.equal(pickProjects([a], state, config, now, none).length, 0);
  assert.equal(pickProjects([a], { written: {} }, { ...config, exclude: ["A"] }, now, none).length, 0);
  fs.mkdirSync(path.join(a, `content/blog/${today}-a/assets`), { recursive: true });
  assert.equal(pickProjects([a], { written: {} }, config, now, none).length, 1, "an empty folder is not a draft");
  write(path.join(a, `content/blog/${today}-a/post.md`));
  assert.equal(pickProjects([a], { written: {} }, config, now, none).length, 0);
});

test("a draft waits until it is finished, quiet and not held back", t => {
  const root = box(t), draft = path.join(root, "p/content/blog/2026-12-20-p"), opts = { quietMinutes: 45, locks: path.join(root, "locks") };
  write(path.join(draft, "post.md"), "x", 120);
  assert.equal(notReady(draft, opts), "still being written");
  write(path.join(draft, "manifest.json"), "{}", 10);
  assert.equal(notReady(draft, opts), "changed a moment ago");
  write(path.join(draft, "manifest.json"), "{}", 60);
  assert.equal(notReady(draft, opts), "");
  write(path.join(draft, "HOLD"), "", 60);
  assert.equal(notReady(draft, opts), "marked HOLD");
  assert.deepEqual(draftFolders(path.join(root, "p"), "2026-12-21"), [], "the backlog never publishes by itself");
  assert.deepEqual(draftFolders(path.join(root, "p"), "2026-12-20"), [draft]);
});

test("an address never collides with the overnight run, and neither does a commit title", () => {
  const meta = { project: "Flightdeck", title: "Flightdeck's phone page now survives a dead pane" };
  assert.equal(pageSlug("2026-12-19-flightdeck", meta), "flightdecks-phone-page-now-survives-dead-pane");
  assert.equal(pageSlug("2026-12-19-phone-page-without-webgl", meta), "phone-page-without-webgl");
  assert.throws(() => pageSlug("2026-12-19-flightdeck", { ...meta, title: "Flightdeck" }), /too short/);
  const guard = fs.readFileSync(path.join(repo, "bin/nightly-diary.sh"), "utf8").match(/grep -q "(\^Diary entry for )\$DATE"/)[1];
  assert.doesNotMatch(commitTitle("2026-12-19", "x"), new RegExp(guard));
});

test("nothing is published around the overnight run", () => {
  for (const [h, m] of [[23, 15], [0, 12], [2, 59]]) assert.match(overnightBusy("/nonexistent", new Date(2026, 11, 20, h, m)), /overnight/);
});

const post = (title) => `---\nproject: Flightdeck\ntitle: ${title}\nsummary: A plain summary of the work\n---\nHello.\n\n![a b c](one.svg)\n\n*A chart, 20 December 2026.*\n`;
test("placing a post never replaces a live page or picture", t => {
  const dir = box(t), day = path.join(dir, "repo/posts/2026-12-20"), draft = path.join(dir, "draft");
  write(path.join(draft, "post.md"), post("One good title here")); write(path.join(draft, "assets/one.svg"), "<svg/>");
  place(path.join(dir, "repo"), draft, { date: "2026-12-20", slug: "one-good-title" });
  assert.equal(fs.readFileSync(path.join(day, "index.md"), "utf8"), "A plain summary of the work.\n");
  assert.throws(() => place(path.join(dir, "repo"), draft, { date: "2026-12-20", slug: "one-good-title" }), /already live/);
  write(path.join(draft, "assets/one.svg"), "<svg>other</svg>");
  assert.throws(() => place(path.join(dir, "repo"), draft, { date: "2026-12-20", slug: "another-good-title" }), /different picture/);
  assert.equal(fs.existsSync(path.join(day, "another-good-title.md")), false);
});

test("a post that changed after approval is refused before anything else happens", async t => {
  const dir = box(t);
  write(path.join(dir, "post.md"), post("One good title here")); write(path.join(dir, "assets/one.svg"), "<svg/>");
  await assert.rejects(publish({ repo: "/nonexistent", dir, hash: "0".repeat(64), date: "2026-12-20", folder: "2026-12-20-x" }), /changed after it was approved/);
});

test("overnight, a page that is already live beats tonight's version", t => {
  const dir = box(t), source = fs.readFileSync(path.join(repo, "bin/nightly-diary.sh"), "utf8");
  const merge = source.slice(source.indexOf("merge_held() {"), source.indexOf("# Run one provider."));
  for (const [f, text] of [["held/hue.md", "live"], ["held/index.md", "old"], ["day/hue.md", "tonight"], ["day/index.md", "new"], ["day/other.md", "o"]]) write(path.join(dir, f), text);
  execFileSync("bash", ["-c", `HELD=${dir}/held DAYDIR=${dir}/day\n${merge}\nmerge_held`]);
  const read = (f) => fs.readFileSync(path.join(dir, "day", f), "utf8");
  assert.deepEqual([read("hue.md"), read("index.md"), read("other.md")], ["live", "new", "o"]);
});

test("only Ian's own work is written up or published unattended", t => {
  const root = box(t), repoAt = (name, origin) => { const d = path.join(root, name); fs.mkdirSync(d); git(d, "init", "-q"); if (origin) git(d, "remote", "add", "origin", origin); return d; };
  const own = (dir, opened = []) => isOwnWork(dir, { owners: ["itrimble"], opened: new Set(opened), roots: [root] });
  repoAt("other", "git@github.com:itrimble/other.git"); repoAt("theirs", "https://github.com/stranger/theirs.git");
  for (const [i, url] of ["git@github.com:itrimble/a.git", "https://github.com/ITrimble/a", "ssh://git@github.com/itrimble/a.git", path.join(root, "other")].entries()) assert.equal(own(repoAt(`yes${i}`, url)), true, url);
  for (const [i, url] of ["https://github.com/stranger/a.git", "https://github.com/stranger/itrimble/", "https://evil.example/github.com/itrimble/a", "https://github.com.evil.example/itrimble/a", "/somewhere/else", path.join(root, "theirs"), path.join(root, "..", "x")].entries()) {
    const dir = repoAt(`no${i}`, url);
    assert.equal(own(dir, [dir]), false, `${url}, even after a session opened there`);
  }
  const plain = path.join(root, "download"); fs.mkdirSync(plain);
  assert.equal(own(plain), false);
  assert.equal(own(plain, [plain]), true, "a new folder counts once a session has opened in it");
  const unsigned = repoAt("no-origin"); write(path.join(unsigned, "a")); git(unsigned, "add", "a"); git(unsigned, "commit", "-q", "-m", "x");
  assert.equal(own(unsigned), false, "an author name on a commit is not proof");
  const stranger = repoAt("stranger", "https://github.com/stranger/a.git");
  for (let i = 0; i < 6; i += 1) at(path.join(stranger, `f${i}`), noon());
  assert.equal(pickProjects([stranger], { written: {} }, config, noon() + 3600000, new Set(), new Set([stranger])).length, 0);
});

test("a private project stays private under another folder name, and without the list nothing runs", t => {
  const root = box(t), dir = path.join(root, "copy-for-testing");
  fs.mkdirSync(dir); git(dir, "init", "-q"); git(dir, "remote", "add", "origin", "git@github.com:itrimble/secret_game.git");
  assert.equal(isExcludedCopy(dir, new Set(["secret-game"])), true);
  assert.equal(isExcludedCopy(dir, new Set(["other"])), false);
  const home = process.env.HOME; process.env.HOME = root; t.after(() => { process.env.HOME = home; });
  assert.throws(() => excludedNames([root], { required: true }), /PROJECTS.md was not found/);
});

test("the drafter refuses an excluded project however its name is spelled", t => {
  const root = box(t);
  write(path.join(root, "PROJECTS.md"), "## do not promote\nSecret Game"); write(path.join(root, "secret_game/src/a.js"));
  const run = spawnSync("bash", [path.join(repo, "bin/spawn-diary-draft.sh"), "--project", path.join(root, "secret_game/src"), "--dry-run"], { encoding: "utf8", env: { ...process.env, DIARY_PROJECTS_ROOT: root } });
  assert.match(run.stdout, /excluded by PROJECTS.md/); assert.equal(run.status, 0);
});

test("a post that failed for some other reason is tried again later, a few times", () => {
  const now = Date.parse("2026-12-20T12:00:00Z"), hoursAgo = (h) => new Date(now - h * 3600000).toISOString();
  assert.equal(settled({ status: "published", hash: "a", at: hoursAgo(9) }, "b", now), true);
  assert.equal(settled({ status: "held", hash: "a", at: hoursAgo(9) }, "a", now), true);
  assert.equal(settled({ status: "held", hash: "a", at: hoursAgo(9) }, "b", now), false);
  assert.equal(settled({ status: "failed", hash: "a", attempts: 1, at: hoursAgo(1) }, "a", now), true);
  assert.equal(settled({ status: "failed", hash: "a", attempts: 1, at: hoursAgo(3) }, "a", now), false);
  assert.equal(settled({ status: "failed", hash: "a", attempts: 3, at: hoursAgo(9) }, "a", now), true);
  assert.equal(settled(undefined, "a", now), false);
});

test("a step that runs out of time says so", () => {
  assert.throws(() => run("sleep", ["5"], { minutes: 0.005 }), /sleep 5 timed out after 0\.3 s/);
});
