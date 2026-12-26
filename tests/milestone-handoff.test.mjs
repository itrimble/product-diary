import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// A tiny stand-in for the site: build.mjs writes the same search.json fields the real build does.
function writeListFixture(dir, day) {
  fs.writeFileSync(path.join(dir, "categories.json"), JSON.stringify({ default: "apps",
    categories: [{ slug: "apps", name: "Apps" }, { slug: "games", name: "Games" }], projects: { Known: "apps" } }, null, 2) + "\n");
  fs.writeFileSync(path.join(dir, "tags.json"), JSON.stringify({ default: "apple-platforms",
    tags: [{ slug: "apple-platforms", projects: ["Known"] }, { slug: "game-dev", projects: [] }] }, null, 2) + "\n");
  fs.writeFileSync(path.join(dir, "build.mjs"), `import fs from "node:fs";
const tags = JSON.parse(fs.readFileSync("tags.json")).tags;
const of = (p, own = []) => [...own, ...tags.filter(t => t.projects.includes(p)).map(t => t.slug)];
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/search.json", JSON.stringify([
  { p: "Known", c: "Apps", g: of("Known"), d: "${day}" },
  { p: "Brand New", c: "Apps", g: of("Brand New"), d: "${day}" },
  { p: "Own Category", c: "Games", g: of("Own Category", ["game-dev"]), d: "${day}" },
  { p: "Another Day", c: "Apps", g: [], d: "2000-01-01" },
]));\n`);
}

const collector = path.join(repo, "bin/collect-milestone-drafts.mjs");

test("historical correction binds both receipts and discloses incomplete coverage", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-historical-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dir = path.join(root, "diary"), projects = path.join(root, "projects"), day = "2026-11-14";
  for (const p of ["bin", `posts/${day}`, "logs/surveys"]) fs.mkdirSync(path.join(dir, p), { recursive: true });
  for (const p of ["example", "created-later", "third-new"]) fs.mkdirSync(path.join(projects, p), { recursive: true });
  fs.copyFileSync(path.join(repo, "bin/validate-entries.mjs"), path.join(dir, "bin/validate-entries.mjs"));
  fs.copyFileSync(path.join(repo, "bin/video-policy.mjs"), path.join(dir, "bin/video-policy.mjs"));
  fs.copyFileSync(path.join(repo, "bin/audio-policy.mjs"), path.join(dir, "bin/audio-policy.mjs"));
  const survey = path.join(dir, "logs/surveys", `${day}.tsv`), source = path.join(root, "source.json");
  const correction = path.join(dir, "posts", day, ".correction.json"), overview = path.join(dir, "posts", day, "index.md");
  fs.writeFileSync(survey, "example\tcommits:0\ncreated-later\terror:unreadable\n");
  fs.writeFileSync(source, JSON.stringify({ date: day, source_host: "mbp", received_at: "2026-11-28T18:00:00Z", partial: true,
    roots: [{ root: "/source/projects", projects: [{ path: "/source/projects/example", day_commits: [{ commit: "abc" }] }] }] }));
  fs.writeFileSync(overview, "Source coverage was incomplete; some checkouts could not be inspected.\n");
  const paragraph = "I made a useful improvement to the project and checked 2 results. ".repeat(8);
  fs.writeFileSync(path.join(dir, "posts", day, "example-detail.md"), `---\nproject: Example Detail\ntitle: Example Project Gets a Better Daily Audit\nsummary: This project now has a more useful way to audit work across different machines.\n---\n${paragraph}\n\n${paragraph}\n`);
  const digest = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  const record = { version: 1, date: day, reviewed_at: "2026-11-28T19:00:00Z", reason: "The old survey missed independently recorded project work.",
    original_survey_sha256: digest(survey), source_receipt_sha256: digest(source), entry_folders: { "example-detail.md": "example" } };
  fs.writeFileSync(correction, JSON.stringify(record));
  const env = { ...process.env, DIARY_PROJECTS_DIR: projects, DIARY_SOURCE_RECEIPT: source }; delete env.DIARY_NO_SURVEY;
  const run = () => spawnSync(process.execPath, [path.join(dir, "bin/validate-entries.mjs"), day], { encoding: "utf8", env });
  let result = run(); assert.equal(result.status, 0, result.stdout + result.stderr);
  record.entry_folders["example-detail.md"] = "created-later"; fs.writeFileSync(correction, JSON.stringify(record));
  result = run(); assert.notEqual(result.status, 0); assert.match(result.stdout, /survey shows no change/);
  record.entry_folders["example-detail.md"] = "example"; fs.writeFileSync(correction, JSON.stringify(record));
  fs.appendFileSync(source, " "); result = run(); assert.notEqual(result.status, 0); assert.match(result.stdout, /invalid historical correction/);
  record.source_receipt_sha256 = digest(source); fs.writeFileSync(correction, JSON.stringify(record));
  fs.writeFileSync(overview, "A day with project work.\n"); result = run(); assert.notEqual(result.status, 0); assert.match(result.stdout, /source coverage was incomplete/);
  fs.writeFileSync(overview, "Source coverage was incomplete; some checkouts could not be inspected.\n");
  fs.appendFileSync(survey, "created-later\tcommits:0\n"); result = run(); assert.notEqual(result.status, 0); assert.match(result.stdout, /invalid historical correction/);
});

test("inventory selects changed dated drafts and refuses symlinks", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-collect-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const projects = path.join(root, "projects");
  const add = (project, base, name, content) => {
    const dir = path.join(projects, project, base, name);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "post.md"), content);
  };
  add("Project One", "content/blog", "2026-11-24-milestone", "First draft");
  add("Project One", "blog", "2026-11-23-old", "Old draft");
  add("quiet", "blog", "2026-11-24-quiet", "Quiet draft");
  add("error", "blog", "2026-11-24-error", "Unreadable survey");
  const escape = path.join(projects, "Project One", "blog", "2026-11-24-link");
  fs.symlinkSync(path.join(projects, "quiet", "blog", "2026-11-24-quiet"), escape);
  const survey = path.join(root, "survey.tsv");
  fs.writeFileSync(survey, "Project One\tcommits:1\nquiet\tcommits:0\nerror\terror:timeout\n");
  const out = path.join(root, "receipt.json");
  const result = spawnSync(process.execPath, [collector, "2026-11-24", projects, survey, out], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const receipt = JSON.parse(fs.readFileSync(out, "utf8"));
  assert.equal(receipt.candidates.length, 1);
  assert.equal(receipt.candidates[0].project, "Project One");
  assert.equal(receipt.candidates[0].status, "discovered");
  assert.equal(receipt.warnings[0].project, "error");
  assert.match(receipt.candidates[0].sha256, /^[a-f0-9]{64}$/);
  assert.equal(fs.statSync(out).mode & 0o077, 0);
});

test("unmarked dry run fails before creating logs or invoking commands", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-unsafe-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "bin"));
  fs.copyFileSync(path.join(repo, "bin/nightly-diary.sh"), path.join(root, "bin/nightly-diary.sh"));
  const result = spawnSync("bash", [path.join(root, "bin/nightly-diary.sh"), "2026-11-24"], {
    env: { ...process.env, DIARY_DRY_RUN: "1", DIARY_DRY_RUN_SANDBOX: "1" }, encoding: "utf8"
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /standalone clone/);
  assert.equal(fs.existsSync(path.join(root, "logs")), false);
});

test("marked standalone dry run inventories drafts and never signs or deploys", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-dry-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dir = path.join(root, "repo");
  const projects = path.join(root, "projects");
  const home = path.join(root, "home");
  fs.mkdirSync(path.join(dir, "bin"), { recursive: true });
  fs.mkdirSync(path.join(home, "bin"), { recursive: true });
  fs.mkdirSync(path.join(projects, "example", "content/blog/2099-01-01-example"), { recursive: true });
  fs.writeFileSync(path.join(projects, "PROJECTS.md"), "Example\n");
  fs.writeFileSync(path.join(projects, "example/content/blog/2099-01-01-example/post.md"), "draft\n");
  for (const file of ["nightly-diary.sh", "collect-milestone-drafts.mjs", "survey-source.mjs", "source-inventory.py", "diary-prompt.md", "ENTRY-CONTRACT.md"]) {
    fs.copyFileSync(path.join(repo, "bin", file), path.join(dir, "bin", file));
  }
  fs.writeFileSync(path.join(dir, "bin/providers.conf"), "test||test|TEST_TOKEN\n");
  fs.writeFileSync(path.join(dir, "bin/survey-day.sh"), '#!/bin/bash\nmkdir -p logs/surveys\nprintf "example\\tcommits:1\\n" > logs/surveys/"$1".tsv\n');
  fs.writeFileSync(path.join(dir, "bin/validate-entries.mjs"), 'console.log("fixture validation passed");\n');
  fs.writeFileSync(path.join(dir, "bin/attest-day.sh"), '#!/bin/bash\ntouch signed-unexpectedly\nexit 1\n');
  fs.writeFileSync(path.join(dir, "deploy.sh"), '#!/bin/bash\ntouch deployed-unexpectedly\nexit 1\n');
  fs.writeFileSync(path.join(home, "bin/ssh"), '#!/bin/bash\ncat >/dev/null\nprintf \'{"date":"2099-01-01","timezone":"America/Chicago","roots":[{"root":"/fixture/projects","projects":[],"errors":[]}]}\'\n');
  fs.chmodSync(path.join(home, "bin/ssh"), 0o755);
  const agent = path.join(root, "agent");
  fs.writeFileSync(agent, '#!/bin/bash\ncase "$2" in *"Candidate draft inventory:"*) touch prompt-has-inventory;; *) exit 3;; esac\n[ -f logs/milestone-drafts/2099-01-01.json ] || exit 4\nmkdir -p posts/2099-01-01\nprintf "Example entry\\n" > posts/2099-01-01/index.md\n');
  fs.chmodSync(agent, 0o755);
  const git = (...args) => {
    const result = spawnSync("git", args, { cwd: dir, encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
  };
  git("init", "-q", "-b", "main");
  git("add", "bin", "deploy.sh");
  git("-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "fixture");
  fs.writeFileSync(path.join(dir, ".diary-test-sandbox"), "fixture\n");
  const result = spawnSync("bash", [path.join(dir, "bin/nightly-diary.sh"), "2099-01-01"], {
    cwd: dir, encoding: "utf8", timeout: 30000,
    env: { ...process.env, HOME: home, DIARY_DRY_RUN: "1", DIARY_DRY_RUN_SANDBOX: "1", DIARY_SKIP_STORY: "1",
      DIARY_PROJECTS_DIR: projects, DIARY_CLAUDE_BIN: agent, TEST_TOKEN: "fixture", DIARY_ENV_FILE: path.join(root, "absent") }
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /dry run: skipping fetch and rebase/);
  assert.equal(fs.existsSync(path.join(dir, "signed-unexpectedly")), false);
  assert.equal(fs.existsSync(path.join(dir, "deployed-unexpectedly")), false);
  assert.equal(fs.existsSync(path.join(dir, "prompt-has-inventory")), true);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, "logs/milestone-drafts/2099-01-01.json"))).candidates.length, 1);
  fs.writeFileSync(agent, '#!/bin/bash\nprintf "tampered" >> "$DIARY_SOURCE_RECEIPT"\nmkdir -p posts/2099-01-01\nprintf "Example entry\\n" > posts/2099-01-01/index.md\n');
  const tampered = spawnSync("bash", [path.join(dir, "bin/nightly-diary.sh"), "2099-01-01"], {
    cwd: dir, encoding: "utf8", timeout: 30000,
    env: { ...process.env, HOME: home, DIARY_DRY_RUN: "1", DIARY_DRY_RUN_SANDBOX: "1", DIARY_SKIP_STORY: "1",
      DIARY_PROJECTS_DIR: projects, DIARY_CLAUDE_BIN: agent, TEST_TOKEN: "fixture", DIARY_ENV_FILE: path.join(root, "absent") }
  });
  assert.notEqual(tampered.status, 0);
  assert.match(tampered.stdout, /survey or draft inventory changed during the agent run/);
  assert.equal(fs.existsSync(path.join(dir, "signed-unexpectedly")), false);
});

for (const { name, skipDeploy = false, failures = 0, deploys = 1, ok = true, newProject = false } of [
  { name: "deploys once" },
  { name: "honors DIARY_NO_DEPLOY", skipDeploy: true, deploys: 0 },
  { name: "retries an upload that fails once", failures: 1, deploys: 2 },
  { name: "gives up after three failed uploads", failures: 9, deploys: 3, ok: false },
  { name: "lists a new project before committing", newProject: true },
]) {
  test(`publication path ${name}`, t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-publish-fixture-"));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const dir = path.join(root, "repo");
    const home = path.join(root, "home");
    const projects = path.join(root, "projects");
    fs.mkdirSync(path.join(dir, "bin"), { recursive: true });
    fs.mkdirSync(path.join(home, "bin"), { recursive: true });
    fs.mkdirSync(path.join(projects, "example"), { recursive: true });
    fs.writeFileSync(path.join(projects, "PROJECTS.md"), "Example\n");
    for (const file of ["nightly-diary.sh", "collect-milestone-drafts.mjs", "survey-source.mjs", "source-inventory.py", "diary-prompt.md", "ENTRY-CONTRACT.md"]) {
      fs.copyFileSync(path.join(repo, "bin", file), path.join(dir, "bin", file));
    }
    fs.writeFileSync(path.join(dir, "bin/providers.conf"), "test||test|TEST_TOKEN\n");
    fs.writeFileSync(path.join(dir, "bin/survey-day.sh"), '#!/bin/bash\nmkdir -p logs/surveys\nprintf "example\\tcommits:1\\n" > logs/surveys/"$1".tsv\n');
    fs.writeFileSync(path.join(dir, "bin/validate-entries.mjs"), 'console.log("fixture validation passed");\n');
    fs.writeFileSync(path.join(dir, "bin/attest-day.sh"), '#!/bin/bash\nexit 0\n');
    fs.writeFileSync(path.join(dir, "deploy.sh"), '#!/bin/bash\nprintf "deploy\\n" >> "$FIXTURE_DEPLOY_LOG"\n[ "$(wc -l < "$FIXTURE_DEPLOY_LOG")" -gt "$FIXTURE_DEPLOY_FAILURES" ]\n');
    if (newProject) {
      fs.copyFileSync(path.join(repo, "bin/list-new-projects.mjs"), path.join(dir, "bin/list-new-projects.mjs"));
      writeListFixture(dir, "2099-01-01");
    }
    fs.writeFileSync(path.join(home, "bin/ssh"), '#!/bin/bash\ncat >/dev/null\nprintf \'{"date":"2099-01-01","timezone":"America/Chicago","roots":[{"root":"/fixture/projects","projects":[],"errors":[]}]}\'\n');
    fs.chmodSync(path.join(home, "bin/ssh"), 0o755);
    const agent = path.join(root, "agent");
    fs.writeFileSync(agent, '#!/bin/bash\nmkdir -p posts/2099-01-01\nprintf "Example entry\\n" > posts/2099-01-01/index.md\n');
    fs.chmodSync(agent, 0o755);
    const git = path.join(home, "bin/git");
    fs.writeFileSync(git, '#!/bin/bash\ncase "$1" in\n add) echo "$*" >> "$FIXTURE_GIT_LOG";;\n rev-parse) if [ "$2" = "--abbrev-ref" ]; then echo main; else exit 1; fi;;\n status) echo " M posts/2099-01-01/index.md";;\n config) echo fixture;;\nesac\nexit 0\n');
    fs.chmodSync(git, 0o755);
    const gh = path.join(home, "bin/gh");
    fs.writeFileSync(gh, '#!/bin/bash\ncase "$1 $2" in "pr list"|"pr view") echo 1;; esac\nexit 0\n');
    fs.chmodSync(gh, 0o755);
    const npm = path.join(home, "bin/npm");
    fs.writeFileSync(npm, '#!/bin/bash\nprintf "npm\\n" >> "$FIXTURE_DEPLOY_LOG"\nexit 0\n');
    fs.chmodSync(npm, 0o755);
    const log = path.join(root, "deploy.log");
    const env = { ...process.env, HOME: home, DIARY_SKIP_STORY: "1", DIARY_PROJECTS_DIR: projects,
      DIARY_CLAUDE_BIN: agent, TEST_TOKEN: "fixture", DIARY_ENV_FILE: path.join(root, "absent"), FIXTURE_DEPLOY_LOG: log,
      FIXTURE_DEPLOY_FAILURES: String(failures), DIARY_DEPLOY_RETRY_DELAY: "0", FIXTURE_GIT_LOG: path.join(root, "git.log") };
    delete env.DIARY_DRY_RUN;
    if (skipDeploy) env.DIARY_NO_DEPLOY = "1"; else delete env.DIARY_NO_DEPLOY;
    const result = spawnSync("bash", [path.join(dir, "bin/nightly-diary.sh"), "2099-01-01"], {
      cwd: dir, encoding: "utf8", timeout: 30000, env
    });
    assert.equal(result.status === 0, ok, result.stdout + result.stderr);
    const lines = fs.existsSync(log) ? fs.readFileSync(log, "utf8").trim().split("\n") : [];
    assert.deepEqual(lines, Array(deploys).fill("deploy"));
    const added = fs.readFileSync(path.join(root, "git.log"), "utf8");
    assert.equal(/categories\.json tags\.json/.test(added), newProject);
    if (newProject) assert.match(result.stdout, /Brand New: category apps, topic apple-platforms/);
  });
}

test("source survey refuses an unreachable source and preserves prior evidence", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-source-fail-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const bin = path.join(root, "bin"); fs.mkdirSync(bin);
  fs.writeFileSync(path.join(bin, "ssh"), "#!/bin/sh\nexit 255\n", { mode: 0o755 });
  const receipt = path.join(root, "source.json"); fs.writeFileSync(receipt, "previous evidence\n");
  const result = spawnSync(process.execPath, [path.join(repo, "bin/survey-source.mjs"), "2026-11-14", receipt], {
    encoding: "utf8", env: { ...process.env, PATH: `${bin}:${process.env.PATH}` }
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /source survey failed/);
  assert.equal(fs.readFileSync(receipt, "utf8"), "previous evidence\n");
});

test("remote-only changed project qualifies without altering the local survey", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-source-validator-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dir = path.join(root, "repo"), projects = path.join(root, "projects"), day = "2026-11-14";
  fs.mkdirSync(path.join(dir, "bin"), { recursive: true });
  fs.mkdirSync(path.join(dir, "posts", day), { recursive: true });
  fs.mkdirSync(path.join(dir, "logs/surveys"), { recursive: true });
  fs.mkdirSync(path.join(projects, "example"), { recursive: true });
  fs.copyFileSync(path.join(repo, "bin/validate-entries.mjs"), path.join(dir, "bin/validate-entries.mjs"));
  fs.copyFileSync(path.join(repo, "bin/video-policy.mjs"), path.join(dir, "bin/video-policy.mjs"));
  fs.copyFileSync(path.join(repo, "bin/audio-policy.mjs"), path.join(dir, "bin/audio-policy.mjs"));
  const survey = path.join(dir, "logs/surveys", `${day}.tsv`);
  const original = "example\tcommits:0\n"; fs.writeFileSync(survey, original);
  fs.writeFileSync(path.join(dir, "posts", day, "index.md"), "A day with project work.\n");
  const paragraph = "I made a useful improvement to the project and checked 2 results. ".repeat(8);
  fs.writeFileSync(path.join(dir, "posts", day, "example.md"), `---\nproject: Example\ntitle: Example Project Gets a Better Daily Audit\nsummary: This project now has a more useful way to audit work across different machines.\n---\n${paragraph}\n\n${paragraph}\n`);
  const receipt = path.join(root, "source.json");
  const source = { date: day, source_host: "mbp", received_at: "2026-11-15T06:00:00Z", partial: false,
    roots: [{ root: "/source/projects", projects: [{ path: "/source/projects/example", day_commits: [{ commit: "a" }] }] }] };
  fs.writeFileSync(receipt, JSON.stringify(source));
  const env = { ...process.env, DIARY_PROJECTS_DIR: projects }; delete env.DIARY_NO_SURVEY; delete env.DIARY_SOURCE_RECEIPT;
  const run = e => spawnSync(process.execPath, [path.join(dir, "bin/validate-entries.mjs"), day], { encoding: "utf8", env: e });
  assert.notEqual(run(env).status, 0);
  const good = run({ ...env, DIARY_SOURCE_RECEIPT: receipt });
  assert.equal(good.status, 0, good.stdout + good.stderr);
  assert.equal(fs.readFileSync(survey, "utf8"), original);
  source.partial = true; fs.writeFileSync(receipt, JSON.stringify(source));
  const incomplete = run({ ...env, DIARY_SOURCE_RECEIPT: receipt });
  assert.notEqual(incomplete.status, 0);
  assert.match(incomplete.stdout, /source coverage was incomplete/);
  fs.writeFileSync(path.join(dir, "posts", day, "index.md"), "Source coverage was incomplete; some checkouts could not be inspected.\n");
  assert.equal(run({ ...env, DIARY_SOURCE_RECEIPT: receipt }).status, 0);
  fs.unlinkSync(path.join(dir, "posts", day, "example.md"));
  const quiet = run({ ...env, DIARY_SOURCE_RECEIPT: receipt });
  assert.notEqual(quiet.status, 0);
  assert.match(quiet.stdout, /cannot publish a quiet day/);
});

test("source-only milestone drafts are inventoried with their source and digest", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-source-draft-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const projects = path.join(root, "projects"); fs.mkdirSync(projects);
  const survey = path.join(root, "survey.tsv"); fs.writeFileSync(survey, "");
  const source = path.join(root, "source.json"), out = path.join(root, "out.json");
  fs.writeFileSync(source, JSON.stringify({ date: "2026-11-14", source_host: "mbp", partial: false,
    roots: [{ root: "/source/projects", projects: [{ path: "/source/projects/game/nested", drafts: [
      { path: "/source/projects/game/nested/blog/2026-11-14-update/post.md", sha256: "a".repeat(64) }
    ] }] }] }));
  const result = spawnSync(process.execPath, [collector, "2026-11-14", projects, survey, out, source], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const receipt = JSON.parse(fs.readFileSync(out, "utf8"));
  assert.equal(receipt.candidates.length, 1);
  assert.equal(receipt.candidates[0].project, "game");
  assert.equal(receipt.candidates[0].source, "mbp");
  assert.equal(receipt.candidates[0].sha256, "a".repeat(64));
});

test("survey reports a failed Git status instead of a quiet worktree", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-survey-error-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const bin = path.join(root, "bin"), project = path.join(root, "worktree");
  fs.mkdirSync(bin); fs.mkdirSync(project); fs.writeFileSync(path.join(project, ".git"), "gitdir: /fixture\n");
  fs.writeFileSync(path.join(bin, "timeout"), '#!/bin/sh\nshift\nexec "$@"\n', { mode: 0o755 });
  fs.writeFileSync(path.join(bin, "git"), '#!/bin/sh\ncase "$3" in log) exit 0;; status) exit 1;; esac\nexit 1\n', { mode: 0o755 });
  const result = spawnSync("bash", [path.join(repo, "bin/survey-day.sh"), "--one", "2026-11-14", project],
    { encoding: "utf8", env: { ...process.env, PATH: `${bin}:${process.env.PATH}` } });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /worktree\terror:git-status/);
  assert.doesNotMatch(result.stdout, /commits:0$/);
});

test("source inventory discovers named Markdown drafts in a non-Git project", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-source-markdown-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dated = path.join(root, "notes", "content/blog/2026-11-14-story");
  fs.mkdirSync(dated, { recursive: true });
  fs.writeFileSync(path.join(dated, "a-real-story.md"), "A draft\n");
  fs.writeFileSync(path.join(dated, "review.md"), "Private working notes\n");
  const result = spawnSync("python3", [path.join(repo, "bin/source-inventory.py"), "--date", "2026-11-14", "--timezone", "America/Chicago", "--root", root], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const projects = JSON.parse(result.stdout).roots[0].projects;
  const notes = projects.find(p => p.path.endsWith("/notes"));
  assert.equal(notes.drafts.length, 1);
  assert.match(notes.drafts[0].path, /a-real-story\.md$/);
  assert.match(notes.drafts[0].sha256, /^[a-f0-9]{64}$/);
});

test("inventory discovers named Markdown drafts and attaches manifest metadata", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-collect-manifest-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const projects = path.join(root, "projects");
  const dated = path.join(projects, "eternal-darkness", "content/blog/2026-12-02-deck-fix");
  fs.mkdirSync(dated, { recursive: true });
  fs.writeFileSync(path.join(dated, "deck-audio-fix.md"), "Draft article\n");
  fs.writeFileSync(path.join(dated, "review.md"), "Ignore review notes\n");
  fs.writeFileSync(path.join(dated, "manifest.json"), JSON.stringify({
    version: 1,
    date: "2026-12-02",
    project: "Eternal Darkness",
    commit: "abc1234",
    blog_check: "PASS",
  }));
  const survey = path.join(root, "survey.tsv");
  fs.writeFileSync(survey, "eternal-darkness\tcommits:1\n");
  const out = path.join(root, "receipt.json");
  const result = spawnSync(process.execPath, [collector, "2026-12-02", projects, survey, out], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const receipt = JSON.parse(fs.readFileSync(out, "utf8"));
  assert.equal(receipt.candidates.length, 1);
  assert.match(receipt.candidates[0].path, /deck-audio-fix\.md$/);
  assert.equal(receipt.candidates[0].verified, true);
  assert.equal(receipt.candidates[0].commit, "abc1234");
  assert.match(receipt.candidates[0].manifest_path, /manifest\.json$/);
});

test("new projects are listed under a category and topic, and only once", t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "diary-list-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.mkdirSync(path.join(dir, "bin"));
  fs.copyFileSync(path.join(repo, "bin/list-new-projects.mjs"), path.join(dir, "bin/list-new-projects.mjs"));
  writeListFixture(dir, "2099-01-01");
  const run = () => spawnSync(process.execPath, [path.join(dir, "bin/list-new-projects.mjs"), "2099-01-01"], { encoding: "utf8" });
  const first = run();
  assert.equal(first.status, 0, first.stderr);
  assert.deepEqual(first.stdout.trim().split("\n"),
    ["Brand New: category apps, topic apple-platforms", "Own Category: category games"]);
  const read = file => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  assert.deepEqual(read("categories.json").projects, { Known: "apps", "Brand New": "apps", "Own Category": "games" });
  assert.deepEqual(read("tags.json").tags[0].projects, ["Known", "Brand New"]);
  const second = run();
  assert.equal(second.status, 0, second.stderr);
  assert.equal(second.stdout, "");
});

for (const { name, mine, warns } of [{ name: "plenty of room", mine: 600, warns: false }, { name: "nearly full", mine: 1900, warns: true }]) {
  test(`watchdog pre-flight with ${name} for new programs`, t => {
    const home = fs.mkdtempSync(path.join(os.tmpdir(), "diary-watchdog-"));
    t.after(() => fs.rmSync(home, { recursive: true, force: true }));
    fs.mkdirSync(path.join(home, "bin"));
    const stub = (file, body) => fs.writeFileSync(path.join(home, "bin", file), `#!/bin/bash\n${body}\n`, { mode: 0o755 });
    stub("ps", `case "$*" in *comm=*) printf '/x/leaky\\n/x/leaky\\n/x/other\\n';; *-U*) seq 1 ${mine};; *) seq 1 ${mine + 300};; esac`);
    stub("sysctl", 'case "$2" in kern.maxprocperuid) echo 2666;; *) echo 4000;; esac');
    stub("launchctl", "echo 'job state = exited'");
    stub("curl", "exit 0");
    stub("notify.sh", `printf '%s\\n' "$@" >> "${home}/sent"`);
    const result = spawnSync("bash", [path.join(repo, "bin/diary-watchdog.sh"), "canary"], { encoding: "utf8", timeout: 60000,
      env: { ...process.env, HOME: home, WATCHDOG_NO_HEAL: "1", WATCHDOG_DATE: "2099-01-01", DIARY_REPO_DIR: home } });
    assert.match(result.stdout, new RegExp(`programs running: ${mine} of `));
    const sent = fs.existsSync(path.join(home, "sent")) ? fs.readFileSync(path.join(home, "sent"), "utf8") : "";
    assert.equal(/limit for running programs.*leaky \(2\)/.test(sent), warns, result.stdout + sent);
  });
}
