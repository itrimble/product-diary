import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { audioProblems } from "../bin/audio-policy.mjs";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("audio-policy accepts valid local audio and rejects autoplay, missing caption/year, and remote URLs", () => {
  const assets = new Set(["fan-test.mp3"]);
  const good = '<audio controls preload="none">\n<source src="/assets/2026-12-02/fan-test.mp3" type="audio/mpeg">\n</audio>\n\n*Fan noise recorded on 2 December 2026.*';
  assert.deepEqual(audioProblems(good, "2026-12-02", assets), []);

  const autoplay = '<audio controls autoplay preload="none">\n<source src="/assets/2026-12-02/fan-test.mp3">\n</audio>\n\n*Fan noise recorded in 2026.*';
  assert.ok(audioProblems(autoplay, "2026-12-02", assets).some(m => m.includes("autoplay")));

  const missingCap = '<audio controls preload="metadata">\n<source src="/assets/2026-12-02/fan-test.mp3">\n</audio>\n\nPlain text without caption.';
  assert.ok(audioProblems(missingCap, "2026-12-02", assets).some(m => m.includes("italic caption")));

  const noYear = '<audio controls preload="none">\n<source src="/assets/2026-12-02/fan-test.mp3">\n</audio>\n\n*Fan noise recorded yesterday afternoon.*';
  assert.ok(audioProblems(noYear, "2026-12-02", assets).some(m => m.includes("capture year")));

  const remote = '<audio controls preload="none">\n<source src="https://example.com/fan.mp3">\n</audio>\n\n*Fan noise recorded in 2026.*';
  assert.ok(audioProblems(remote, "2026-12-02", assets).some(m => m.includes("same-day")));
});

test("related-links.py skips index.md and runs --audit cleanly", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-links-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "posts/2026-11-01"), { recursive: true });
  fs.mkdirSync(path.join(root, "posts/2026-11-02"), { recursive: true });
  fs.writeFileSync(path.join(root, "posts/2026-11-01/index.md"), "Overview with thermals and voltage.\n");
  fs.writeFileSync(path.join(root, "posts/2026-11-01/alpha.md"), "---\nproject: Alpha\ntitle: Alpha Thermals Baseline Run\nsummary: Baseline thermals and voltage numbers on alpha hardware.\n---\nAlpha thermals voltage fan benchmark.\n\nSecond paragraph.\n");
  const draft = path.join(root, "posts/2026-11-02/alpha.md");
  fs.writeFileSync(draft, "---\nproject: Alpha\ntitle: Alpha Thermals Follow Up Run\nsummary: Follow up thermals and voltage numbers linking back.\n---\nFollow up to [the baseline](/alpha/2026-11-01/) covering alpha thermals voltage fan benchmark.\n\nSecond paragraph.\n");

  const rel = spawnSync("python3", [path.join(repo, "bin/related-links.py"), draft, "--repo", root, "--min", "0.01"], { encoding: "utf8" });
  assert.equal(rel.status, 0, rel.stderr);
  assert.doesNotMatch(rel.stdout, /\s\/2026-11-01\/\s/);
  assert.match(rel.stdout, /\/alpha\/2026-11-01\//);

  const audit = spawnSync("python3", [path.join(repo, "bin/related-links.py"), "--audit", "--repo", root], { encoding: "utf8" });
  assert.equal(audit.status, 0, audit.stderr);
  assert.match(audit.stdout, /Link audit: 2 posts/);
  assert.match(audit.stdout, /Broken internal links: 0/);
});

test("build.mjs renders series navigation and reciprocal backlinks", () => {
  const res = spawnSync(process.execPath, [path.join(repo, "build.mjs")], { cwd: repo, encoding: "utf8" });
  assert.equal(res.status, 0, res.stdout + res.stderr);
  assert.doesNotMatch(res.stderr, /note: no category for/);
  const olderHtml = fs.readFileSync(path.join(repo, "dist/eternal-darkness/2026-11-28/index.html"), "utf8");
  assert.match(olderHtml, /class="series-nav"/);
  assert.match(olderHtml, /Earlier in Eternal Darkness/);
  assert.match(olderHtml, /Later in Eternal Darkness/);
  assert.match(olderHtml, /Follow-ups &amp; mentions/);
});

test("build.mjs builds topic tags, /tags/, /tag/<slug>/, SEO meta tags, and search index tags with zero unmapped projects", () => {
  const res = spawnSync(process.execPath, [path.join(repo, "build.mjs")], { cwd: repo, encoding: "utf8" });
  assert.equal(res.status, 0, res.stdout + res.stderr);
  assert.doesNotMatch(res.stderr, /note: no category for/);
  assert.match(res.stdout, /14 tags/);

  const tagsIndex = fs.readFileSync(path.join(repo, "dist/tags/index.html"), "utf8");
  assert.match(tagsIndex, /<h1>Topics<\/h1>/);
  assert.match(tagsIndex, /href="\/tag\/strix-halo\/"/);

  const strixTag = fs.readFileSync(path.join(repo, "dist/tag/strix-halo/index.html"), "utf8");
  assert.match(strixTag, /<h1>#strix-halo<\/h1>/);

  const recompTag = fs.readFileSync(path.join(repo, "dist/tag/retro-recomp/index.html"), "utf8");
  assert.match(recompTag, /<h1>#retro-recomp<\/h1>/);

  const articleHtml = fs.readFileSync(path.join(repo, "dist/strix-halo-iommu/2026-11-30/index.html"), "utf8");
  assert.match(articleHtml, /<meta property="article:tag" content="Strix Halo">/);
  assert.match(articleHtml, /<ul class="tag-list"/);
  assert.match(articleHtml, /href="\/tag\/strix-halo\/">#strix-halo<\/a>/);

  const searchJson = JSON.parse(fs.readFileSync(path.join(repo, "dist/search.json"), "utf8"));
  assert.ok(searchJson.every((item) => Array.isArray(item.g) && item.g.length >= 1 && item.g.length <= 4));
});

test("sync-editor-rules.py is idempotent across installed editor configs", t => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), "diary-sync-"));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  for (const rel of [".minimax", ".claude", ".codex", ".gemini", ".config/opencode", ".pi/agent", ".hermes", ".grok", ".qwen"]) {
    fs.mkdirSync(path.join(home, rel), { recursive: true });
  }
  fs.writeFileSync(path.join(home, ".claude/CLAUDE.md"), "# Existing user header\n");
  const script = path.join(repo, "bin/sync-editor-rules.py");

  const first = spawnSync("python3", [script, "--home", home], { encoding: "utf8" });
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /claude\s+updated/);
  assert.match(first.stdout, /gemini\s+created/);
  const mcodeText = fs.readFileSync(path.join(home, ".minimax/AGENTS.md"), "utf8");
  assert.match(mcodeText, /Start \*\*one session scribe/);

  const claudeText = fs.readFileSync(path.join(home, ".claude/CLAUDE.md"), "utf8");
  assert.match(claudeText, /^# Existing user header/);
  assert.match(claudeText, /<!-- product-diary-sidecar:start -->/);

  const second = spawnSync("python3", [script, "--home", home], { encoding: "utf8" });
  assert.equal(second.status, 0, second.stderr);
  const lines = second.stdout.trim().split("\n");
  assert.equal(lines.length, 9);
  for (const line of lines) assert.match(line, /unchanged/);
});

test("spawn-diary-draft.sh handles exclusions and dry-run prompt assembly", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-spawn-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const projects = path.join(root, "projects");
  const proj = path.join(projects, "sample-app");
  const cache = path.join(root, "cache");
  fs.mkdirSync(proj, { recursive: true });
  fs.writeFileSync(path.join(projects, "PROJECTS.md"), "## infra (Foreman ignores)\nomarchy, sample-infra\n");
  fs.mkdirSync(path.join(projects, "sample-infra"), { recursive: true });

  const spawnScript = path.join(repo, "bin/spawn-diary-draft.sh");
  const selfSkip = spawnSync("bash", [spawnScript, "--project", repo, "--foreground"], { encoding: "utf8" });
  assert.equal(selfSkip.status, 0);
  assert.match(selfSkip.stdout, /skip: refusing to draft/);

  const infraSkip = spawnSync("bash", [spawnScript, "--project", path.join(projects, "sample-infra"), "--dry-run"], {
    encoding: "utf8",
    env: { ...process.env, DIARY_PROJECTS_ROOT: projects, XDG_CACHE_HOME: cache },
  });
  assert.equal(infraSkip.status, 0);
  assert.match(infraSkip.stdout, /excluded by PROJECTS\.md/);

  spawnSync("git", ["init", "-q", "-b", "main"], { cwd: proj });
  fs.writeFileSync(path.join(proj, "README.md"), "# Sample\n");
  spawnSync("git", ["add", "README.md"], { cwd: proj });
  spawnSync("git", ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "Add sample readme"], { cwd: proj });

  const dry = spawnSync("bash", [
    spawnScript, "--project", proj, "--date", "2026-12-02", "--brief", "Shipped test feature.", "--dry-run", "--backend", "codex",
  ], {
    encoding: "utf8",
    env: { ...process.env, DIARY_PROJECTS_ROOT: projects, XDG_CACHE_HOME: cache },
  });
  assert.equal(dry.status, 0, dry.stdout + dry.stderr);
  assert.match(dry.stdout, /DRY RUN OK/);
  assert.match(dry.stdout, /sample-app/);
  const promptPath = dry.stdout.match(/^  prompt: +(.+)$/m)[1];
  const prompt = fs.readFileSync(promptPath, 'utf8');
  assert.match(prompt, /visual-pack\.mjs[^\n]+--takeaway/);
  assert.match(prompt, /run --auto --id <queue-id>/);
});

test("diary-session-start.sh launches the drafter once per HEAD and stays silent otherwise", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-session-start-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const projects = path.join(root, "projects");
  const proj = path.join(projects, "sample-app");
  const quiet = path.join(projects, "quiet-app");
  const infra = path.join(projects, "sample-infra");
  const self = path.join(projects, "product-diary");
  const plain = path.join(projects, "not-a-repo");
  for (const d of [proj, quiet, infra, self, plain]) fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(projects, "PROJECTS.md"), "## infra (Foreman ignores)\nsample-infra, omarchy\n");
  for (const d of [proj, quiet, infra, self]) spawnSync("git", ["init", "-q", "-b", "main"], { cwd: d });

  fs.writeFileSync(path.join(proj, "README.md"), "# Sample\n");
  spawnSync("git", ["add", "README.md"], { cwd: proj });
  spawnSync("git", ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "Add sample readme"], { cwd: proj });
  const head = spawnSync("git", ["rev-parse", "--short", "HEAD"], { cwd: proj, encoding: "utf8" }).stdout.trim();

  const stateDir = path.join(root, "state", "launched");
  const hook = path.join(repo, "bin/diary-session-start.sh");
  const run = (cwd, env = {}) =>
    spawnSync("bash", [hook], {
      input: JSON.stringify({ hook_event_name: "SessionStart", cwd }),
      encoding: "utf8",
      env: {
        ...process.env,
        DIARY_PROJECTS_ROOT: projects,
        DIARY_SCRIBE_LOG_DIR: path.join(root, "state"),
        DIARY_SCRIBE_DRY_RUN: "1",
        DIARY_AUTOPILOT_PLIST: "/nonexistent",
        ...env,
      },
    });

  const ok = run(proj);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /drafter would launch for sample-app/);

  fs.mkdirSync(stateDir, { recursive: true });
  fs.writeFileSync(path.join(stateDir, `sample-app-${new Date().toLocaleDateString("en-CA")}.state`), head);
  const again = run(proj);
  assert.equal(again.status, 0);
  assert.equal(again.stdout.trim(), "", "a second run at the same HEAD should stay silent");

  for (const [label, res] of [
    ["kill switch", run(proj, { DIARY_SCRIBE: "0" })],
    ["quiet repo", run(quiet)],
    ["infra repo", run(infra)],
    ["product-diary itself", run(self)],
    ["a folder with no work today", run(plain)],
    ["outside the projects root", run(root)],
  ]) {
    assert.equal(res.status, 0, label + " should exit 0");
    assert.equal(res.stdout.trim(), "", label + " should print nothing");
  }

  const log = fs.readFileSync(path.join(root, "state", "session-start.log"), "utf8");
  assert.match(log, /would-launch sample-app/);
  for (const reason of ["kill-switch", "same-head:sample-app", "no-activity:quiet-app", "excluded:sample-infra", "excluded:product-diary", "no-activity:not-a-repo", "outside-projects"]) {
    assert.match(log, new RegExp("skip " + reason.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), "missing skip reason " + reason);
  }
});

test("diary-stop-hook.sh skips non-qualifying dirs and triggers dry-run on dated commits", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-hook-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const projects = path.join(root, "projects");
  const proj = path.join(projects, "demo-app");
  const cache = path.join(root, "cache");
  fs.mkdirSync(proj, { recursive: true });
  fs.writeFileSync(path.join(projects, "PROJECTS.md"), "## infra\nnone\n");
  spawnSync("git", ["init", "-q", "-b", "main"], { cwd: proj });
  fs.writeFileSync(path.join(proj, "app.txt"), "v1\n");
  spawnSync("git", ["add", "app.txt"], { cwd: proj });
  spawnSync("git", ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "Today milestone"], { cwd: proj });

  const hook = path.join(repo, "bin/diary-stop-hook.sh");
  const skip = spawnSync("bash", [hook], {
    input: JSON.stringify({ cwd: "/tmp" }),
    encoding: "utf8",
    env: { ...process.env, DIARY_PROJECTS_ROOT: projects, XDG_CACHE_HOME: cache, DIARY_STOP_HOOK_DRY_RUN: "1", DIARY_AUTOPILOT_PLIST: "/nonexistent" },
  });
  assert.equal(skip.status, 0);
  assert.equal(skip.stdout.trim(), "");

  const trig = spawnSync("bash", [hook], {
    input: JSON.stringify({ cwd: proj }),
    encoding: "utf8",
    env: { ...process.env, DIARY_PROJECTS_ROOT: projects, XDG_CACHE_HOME: cache, DIARY_STOP_HOOK_DRY_RUN: "1", DIARY_AUTOPILOT_PLIST: "/nonexistent" },
  });
  assert.equal(trig.status, 0, trig.stderr);
  assert.match(trig.stdout, /DRY RUN OK/);
});

test("attest-day.sh verifies multiple authorized signers and rejects unlisted keys", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-attest-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const binDir = path.join(root, "bin");
  const ghDir = path.join(root, ".github");
  const dayDir = path.join(root, "posts/2026-12-02");
  fs.mkdirSync(binDir, { recursive: true });
  fs.mkdirSync(ghDir, { recursive: true });
  fs.mkdirSync(dayDir, { recursive: true });
  fs.copyFileSync(path.join(repo, "bin/attest-day.sh"), path.join(binDir, "attest-day.sh"));
  fs.chmodSync(path.join(binDir, "attest-day.sh"), 0o755);
  fs.writeFileSync(path.join(dayDir, "index.md"), "Test overview.\n");

  const key1 = path.join(root, "key1");
  const key2 = path.join(root, "key2");
  const key3 = path.join(root, "key3");
  for (const [k, label] of [[key1, "mini"], [key2, "mbp"], [key3, "rogue"]]) {
    const kg = spawnSync("ssh-keygen", ["-t", "ed25519", "-f", k, "-N", "", "-C", label], { encoding: "utf8" });
    assert.equal(kg.status, 0, kg.stderr);
  }
  const pub1 = fs.readFileSync(`${key1}.pub`, "utf8").trim();
  const pub2 = fs.readFileSync(`${key2}.pub`, "utf8").trim();
  fs.writeFileSync(path.join(ghDir, "allowed_signers"), `product-diary ${pub1}\nproduct-diary ${pub2}\n`);

  const attest = path.join(binDir, "attest-day.sh");
  const sign1 = spawnSync("bash", [attest, "sign", "2026-12-02"], { encoding: "utf8", env: { ...process.env, DIARY_ATTEST_KEY: key1 } });
  assert.equal(sign1.status, 0, sign1.stderr);
  const ver1 = spawnSync("bash", [attest, "verify", "2026-12-02"], { encoding: "utf8" });
  assert.equal(ver1.status, 0, ver1.stderr);

  const sign2 = spawnSync("bash", [attest, "sign", "2026-12-02"], { encoding: "utf8", env: { ...process.env, DIARY_ATTEST_KEY: key2 } });
  assert.equal(sign2.status, 0, sign2.stderr);
  const ver2 = spawnSync("bash", [attest, "verify", "2026-12-02"], { encoding: "utf8" });
  assert.equal(ver2.status, 0, ver2.stderr);

  const sign3 = spawnSync("bash", [attest, "sign", "2026-12-02"], { encoding: "utf8", env: { ...process.env, DIARY_ATTEST_KEY: key3 } });
  assert.equal(sign3.status, 0, sign3.stderr);
  const ver3 = spawnSync("bash", [attest, "verify", "2026-12-02"], { encoding: "utf8" });
  assert.notEqual(ver3.status, 0);
});

test("validate-entries.mjs enforces editorial craft guards, private-project rules, and flexible project hubs", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-val-craft-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const day = "2026-12-02";
  fs.mkdirSync(path.join(root, "posts", day, "assets"), { recursive: true });
  fs.mkdirSync(path.join(root, "posts", "2026-11-30"), { recursive: true });
  fs.mkdirSync(path.join(root, "projects/alpha"), { recursive: true });
  fs.writeFileSync(path.join(root, "categories.json"), fs.readFileSync(path.join(repo, "categories.json")));
  fs.writeFileSync(path.join(root, "tags.json"), fs.readFileSync(path.join(repo, "tags.json")));
  fs.writeFileSync(path.join(root, "posts/2026-11-30/alpha.md"), "---\nproject: Alpha\n---\nPrev.\n");
  fs.writeFileSync(path.join(root, "posts", day, "assets/alpha-screen-mac.png"), "png");
  fs.writeFileSync(path.join(root, "posts", day, "assets/beta-screen-mac.png"), "png");
  fs.writeFileSync(path.join(root, "posts", day, "assets/gamma-screen-mac.png"), "png");
  fs.writeFileSync(path.join(root, "posts", day, "index.md"), "Alpha and Beta both moved on Mac hardware today.\n");
  for (const s of ["alpha", "beta", "gamma", "delta"]) {
    const entryPad = "I updated this Mac utility on my laptop so build checks catch broken links before deployment. ".repeat(5);
    fs.writeFileSync(
      path.join(root, "posts", day, `${s}.md`),
      `---\nproject: ${s}\ntitle: ${s} Gets Faster Build Verification Runs\nsummary: I updated ${s} so build checks catch broken links before anything goes live.\n---\nI updated ${s} on my laptop so build checks catch broken links right away. That didn't take long to verify after the patch landed.\n\nSecond paragraph has 2 concrete timings and ran cleanly. ${entryPad}\n`,
    );
  }
  fs.writeFileSync(
    path.join(root, "projects/alpha/index.md"),
    "Alpha is a native Mac utility for testing local builds before release. It tracks build timing across Xcode and SwiftPM.\n\nStart with the [latest Alpha run](/alpha/2026-12-02/) or compare with [November's baseline](/alpha/2026-11-30/). Both chapters stay current as tests evolve.\n",
  );

  const run = () => spawnSync(process.execPath, [path.join(repo, "bin/validate-entries.mjs"), day], {
    encoding: "utf8",
    env: { ...process.env, DIARY_NO_SURVEY: "1", DIARY_ROOT: root },
  });

  const makeStory = (extraBody, extraSources = "- [Alpha site](https://example.com/alpha)") => {
    const filler = "Alpha didn't stall during today's test run on my laptop. We measured 14 seconds on the build queue and verified every link across four local projects before tagging anything ready. ".repeat(24);
    return `---
project: Daily Story
title: Alpha Build Verification Runs Twice as Fast on Mac
summary: Today's local build checks ran in 14 seconds across four projects after trimming stale cache lookups and tightening link verification.
format: longform
---
Alpha finished its full local build suite in 14 seconds on my MacBook today after I stripped out a redundant cache check across four active apps.

## Alpha build timing

I linked [Alpha](/alpha/2026-12-02/), [Beta](/beta/2026-12-02/), [Gamma](/gamma/2026-12-02/), and [Delta](/delta/2026-12-02/) for the raw measurements, plus [November's Alpha run](/alpha/2026-11-30/). ${filler}

![Alpha build queue timing table captured in macOS](alpha-screen-mac.png)

*Alpha build queue captured on 2 December 2026.*

## Beta and Gamma runs

![Beta verification output captured on Mac laptop](beta-screen-mac.png)

*Beta verification output captured on 2 December 2026.*

![Gamma link checker captured on Mac laptop](gamma-screen-mac.png)

*Gamma link checker captured on 2 December 2026.*

${extraBody}

## Sources

${extraSources}
`;
  };

  const storyPath = path.join(root, "posts", day, "alpha-build-checks-get-faster.md");

  // 1. Valid self-contained story (1 real https source + 4+ internal links), PocketGenie allowed, 2-para hub allowed
  fs.writeFileSync(storyPath, makeStory("## Where this leaves tomorrow\n\nPocketGenie stays public here, and we'll test the remaining queue tomorrow."));
  let res = run();
  assert.equal(res.status, 0, res.stdout + res.stderr);

  // 2. Rejects "## What I would tell you"
  fs.writeFileSync(storyPath, makeStory("## What I would tell you\n\nAlways measure twice before shipping."));
  res = run();
  assert.notEqual(res.status, 0);
  assert.match(res.stdout, /What I would tell you/);

  // 3. Rejects stamped "Not verified:" checklist
  fs.writeFileSync(storyPath, makeStory("## Next checks\n\n- Not verified: older macOS 13 laptops."));
  res = run();
  assert.notEqual(res.status, 0);
  assert.match(res.stdout, /stamped "Not verified:"/);

  // 4. Rejects padded Sources disclaimer
  fs.writeFileSync(storyPath, makeStory("## Next checks\n\nTomorrow's run tests the queue.", "- [Steam Deck](https://store.steampowered.com/) — cited only to confirm the product exists."));
  res = run();
  assert.notEqual(res.status, 0);
  assert.match(res.stdout, /padded\/hollow Sources/);

  // 5. Rejects raw survey bookkeeping dump in Daily Story
  fs.writeFileSync(storyPath, makeStory("## Next checks\n\nThe survey flagged more folders than I wrote up today."));
  res = run();
  assert.notEqual(res.status, 0);
  assert.match(res.stdout, /raw internal survey bookkeeping dump/);

  // 6. Rejects zero contractions in >=600w longform
  const stiffBody = makeStory("## Next checks\n\nWe will test the queue tomorrow.").replace(/didn't/g, "did not");
  fs.writeFileSync(storyPath, stiffBody);
  res = run();
  assert.notEqual(res.status, 0);
  assert.match(res.stdout, /zero contractions/);

  // 7. Rejects private project leak (leaving_kentucky)
  fs.writeFileSync(storyPath, makeStory("## Next checks\n\nI skipped leaving_kentucky from this run."));
  res = run();
  assert.notEqual(res.status, 0);
  assert.match(res.stdout, /private\/do-not-promote project/);
});
