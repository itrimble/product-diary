import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { generateChartSvg } from "../bin/chart-svg.mjs";
import { svgProblems, compareProblems, referencedHtmlAssets } from "../bin/compare-policy.mjs";
import { recordMoment } from "../bin/capture-moment.mjs";
import { harvestData, isAiLabProject, mergeCardSweeps, sanitizeScoredRuns, sanitizeSummary } from "../bin/benchmaxxer-harvest.mjs";
import { buildEvolutionEmbeds, buildIterationFacts, renderEvolutionGridPng } from "../bin/build-evolution.mjs";
import { buildXDraftSpec, runVisualPack } from "../bin/visual-pack.mjs";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crcBuf]);
}

function makeDummyPng(filePath, colorHex = "#336699") {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const w = 160, h = 100;
  const hex = colorHex.replace(/^#/, "");
  const r = parseInt(hex.slice(0, 2), 16) || 0x33;
  const g = parseInt(hex.slice(2, 4), 16) || 0x66;
  const b = parseInt(hex.slice(4, 6), 16) || 0x99;
  const row = Buffer.alloc(1 + w * 3);
  for (let x = 0; x < w; x++) {
    row[1 + x * 3] = r;
    row[2 + x * 3] = g;
    row[3 + x * 3] = b;
  }
  const raw = Buffer.concat(Array.from({ length: h }, () => row));
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", zlib.deflateSync(raw)),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
  fs.writeFileSync(filePath, png);
}

test("chart-svg generates valid static SVG across all 4 chart types with zero script tags", () => {
  const specs = [
    {
      chartType: "grouped-bar",
      kicker: "Test",
      title: "Grouped",
      seriesA: { label: "Vulkan", short: "VK" },
      seriesB: { label: "ROCm", short: "ROCm" },
      sections: [{ title: "Decode", unit: "tok/s", rows: [{ label: "Qwen3.8", a: 30.7, b: 27.3, bRange: [25, 29] }] }],
      footer: "Measured 2 Dec 2026",
    },
    { chartType: "delta-dumbbell", title: "Jump", rows: [{ label: "Mobile FPS", before: 1, after: 76, unit: "fps" }] },
    { chartType: "sparkline-series", title: "Power", points: [{ x: 0, y: 112 }, { x: 1, y: 120, label: "peak" }] },
    { chartType: "flow-diagram", title: "Flow", nodes: [{ id: "a", label: "Capture" }, { id: "b", label: "Publish", accent: true }], edges: [{ from: "a", to: "b", label: "verified" }] },
  ];
  for (const s of specs) {
    const svg = generateChartSvg(s, 960);
    assert.match(svg, /^<svg\b[^>]*>/);
    assert.doesNotMatch(svg, /<script|<foreignObject|javascript:|\bon[a-z]+=/i);
  }
});

test("compare-policy validates static SVG, <figure class='compare'>, and .evolution-strip", t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "diary-cmp-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const assetsDir = path.join(dir, "posts/2026-12-03/assets");
  const prevDir = path.join(dir, "posts/2026-12-01/assets");
  makeDummyPng(path.join(assetsDir, "before.png"), "#222222");
  makeDummyPng(path.join(assetsDir, "after.png"), "#55aa77");
  makeDummyPng(path.join(prevDir, "day1.png"), "#aa4444");
  fs.writeFileSync(path.join(assetsDir, "chart.svg"), '<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10"/></svg>');
  fs.writeFileSync(path.join(assetsDir, "bad.svg"), '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');

  const assets = new Set(["before.png", "after.png", "chart.svg", "bad.svg"]);
  const svgErrs = svgProblems(assetsDir, assets);
  assert.equal(svgErrs.length, 1);
  assert.match(svgErrs[0], /bad\.svg/);

  const goodBody = [
    '<figure class="compare" data-before-label="Old" data-after-label="New">',
    '  <img src="before.png" alt="Old dark cellblock frame before lighting fix">',
    '  <img src="after.png" alt="Fixed courtyard frame running smoothly in 4K">',
    '  <figcaption>Side by side comparison captured in December 2026.</figcaption>',
    '</figure>',
    '',
    '<div class="evolution-strip">',
    '  <figure class="evo-card"><img src="/assets/2026-12-01/day1.png" alt="Day one test frame"><figcaption>Day one build in 2026</figcaption></figure>',
    '  <figure class="evo-card"><img src="after.png" alt="Final build test frame"><figcaption>Latest polished build in 2026</figcaption></figure>',
    '</div>',
  ].join("\n");

  assert.deepEqual(compareProblems(goodBody, "2026-12-03", assets, path.join(dir, "posts")), []);
  const refs = referencedHtmlAssets(goodBody, "2026-12-03");
  assert.ok(refs.has("before.png") && refs.has("after.png"));

  const badBody = '<figure class="compare"><img src="before.png" alt="hi"><figcaption>Too short</figcaption></figure>';
  const badErrs = compareProblems(badBody, "2026-12-03", assets, path.join(dir, "posts"));
  assert.ok(badErrs.length >= 2);
});

test("capture-moment logs centrally with scene metadata and rejects private IPs", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-moments-"));
  const srcDir = fs.mkdtempSync(path.join(os.tmpdir(), "diary-src-"));
  t.after(() => {
    fs.rmSync(root, { recursive: true, force: true });
    fs.rmSync(srcDir, { recursive: true, force: true });
  });
  process.env.DIARY_MOMENTS_ROOT = root;
  t.after(() => delete process.env.DIARY_MOMENTS_ROOT);

  const shot = path.join(srcDir, "tee.png");
  makeDummyPng(shot, "#2b6b45");

  const res = recordMoment({
    project: "Comfy Golf",
    date: "2026-12-03",
    kind: "iteration",
    scene: "hole 1 tee",
    milestone: "Added mowing stripes",
    file: shot,
    note: "Clean desktop capture of first tee",
  });
  assert.ok(fs.existsSync(res.jsonlPath));
  assert.ok(fs.existsSync(res.entry.asset));
  assert.equal(res.entry.scene, "hole-1-tee");

  assert.throws(
    () => recordMoment({ project: "Comfy Golf", kind: "metric", note: "host 100.88.1.2 failed" }),
    /private\/Tailscale IP/,
  );
});

test("benchmaxxer-harvest filters mocks, strips paths, merges card:* sweeps, and skips non-AI or offline", async t => {
  assert.equal(isAiLabProject("snapdog"), false);
  assert.equal(isAiLabProject("aibenchmarksuite"), true);

  const skippedProj = await harvestData({ baseUrl: "http://127.0.0.1:8767", project: "snapdog" });
  assert.equal(skippedProj.status, "skipped");

  const sanitizedSum = sanitizeSummary({ initialized: true, data_dir: "/Users/ian/bench-data", runs: 10 });
  assert.equal("data_dir" in sanitizedSum, false);

  const cleanRuns = sanitizeScoredRuns([
    { run_id: "r1", harness: "mock", synthetic: false, storage_dir: "/Users/ian/x" },
    { run_id: "r2", harness: "opencode", synthetic: false, storage_dir: "/Users/ian/y", score_pct: 100 },
  ]);
  assert.equal(cleanRuns.length, 1);
  assert.equal("storage_dir" in cleanRuns[0], false);

  const merged = mergeCardSweeps([
    { id: "card:1", host: "strix1", model: "Inkling-2-Mini-Q8_0.gguf", backend: "Vulkan", decode_0k: 28.9, prefill_8k: 490.5, date: "2026-12-01" },
    { id: "card:2", host: "strix1", model: "Inkling-2-Mini-Q8_0.gguf", backend: "Vulkan", prefill_512: 552.0, date: "2026-12-01" },
  ], "strix1");
  assert.equal(merged.length, 1);
  assert.equal(merged[0].decode_0k, 28.9);
  assert.equal(merged[0].prefill_512, 552.0);

  const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/store/summary") res.end(JSON.stringify({ initialized: true, data_dir: "/Users/ian/secret", runs: 2 }));
    else if (req.url === "/catalog") res.end(JSON.stringify({
      sweeps: [
        { id: "card:a", host: "strix1", model: "GLM-5.3-Flash-UD-IQ2_XXS-00001-of-00004.gguf", backend: "ROCm 10.2.0", decode_0k: 16.8, prefill_8k: 217.9, date: "2026-12-01" },
        { id: "card:b", host: "strix1", model: "GLM-5.3-Flash-UD-IQ2_XXS-00001-of-00004.gguf", backend: "Vulkan", decode_0k: 19.1, prefill_8k: 178.3, date: "2026-12-01" },
      ],
    }));
    else res.end(JSON.stringify({ rows: [] }));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const port = server.address().port;

  const live = await harvestData({ baseUrl: `http://127.0.0.1:${port}`, project: "aibenchmarksuite", preset: "rocm-vs-vulkan", host: "strix1" });
  assert.equal(live.status, "ok");
  assert.equal("data_dir" in live.summary, false);
  assert.equal(live.spec.sections[0].rows[0].label, "GLM 5.3 Flash");
});

test("build-evolution & visual-pack emit PNG grid, HTML embeds, SVG chart, and valid X draft", async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "diary-vpack-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const img1 = path.join(dir, "step1.png");
  const img2 = path.join(dir, "step2.png");
  makeDummyPng(img1, "#aa3333");
  makeDummyPng(img2, "#33aa55");

  const evoPath = path.join(dir, "evo.json");
  fs.writeFileSync(evoPath, JSON.stringify({
    slug: "golf-evo",
    project: "Golfprompt",
    kicker: "Golfprompt · Iterations",
    title: "Comfy Golf tee progression",
    frames: [
      { date: "2026-11-16", shortDate: "Nov 16", label: "Red missing-art card", image: "step1.png", blogSrc: "/assets/2026-11-16/step1.png", alt: "First build with placeholder warning card" },
      { date: "2026-12-01", shortDate: "Dec 1", label: "Deck swing meter", image: "step2.png", blogSrc: "/assets/2026-12-01/step2.png", alt: "Latest build with crisp swing meter" },
    ],
  }));

  const factsPath = path.join(dir, "facts.json");
  fs.writeFileSync(factsPath, JSON.stringify({
    chartType: "delta-dumbbell",
    kicker: "Quiet Links",
    title: "Mobile frame rate improved cleanly",
    rows: [{ label: "4x throttled phone", before: 1, after: 76, unit: "fps" }],
    footer: "Measured 17 Nov 2026",
  }));

  const outBlog = path.join(dir, "blog-assets");
  const outX = path.join(dir, "x-media");
  const res = await runVisualPack({
    project: "Golfprompt",
    date: "2026-12-03",
    slug: "golf-evo",
    facts: factsPath,
    evolution: evoPath,
    out: outBlog,
    xOut: outX,
    skipRemotion: true,
    hook: "Three weeks of Comfy Golf iterations: from a red missing-art warning card to 76 fps phone controls.",
    bullets: ["Day 1 missing-art card vs Dec 1 Steam Deck HUD", "Full interactive slider + comparison grid on the blog"],
    takeaway: "Date every capture, so a broken run cannot look like progress.",
  });

  assert.equal(res.status, "ok");
  assert.ok(fs.existsSync(res.svg));
  if (res.chartPng) assert.ok(fs.existsSync(res.chartPng));
  assert.ok(fs.existsSync(res.evoGrid));
  assert.ok(fs.existsSync(res.embedsPath));
  assert.ok(fs.existsSync(res.xDraftPath));
  const xDraft = JSON.parse(fs.readFileSync(res.xDraftPath, "utf8"));
  assert.equal(xDraft.takeaway, "Date every capture, so a broken run cannot look like progress.");
  assert.ok(xDraft.posts.some((p) => p.text.includes("Date every capture")));

  const dry = spawnSync(process.execPath, [path.join(repo, "bin/x-publish.mjs"), "--dry-run", "--skip-url-check", res.xDraftPath], {
    cwd: repo,
    encoding: "utf8",
  });
  assert.equal(dry.status, 0, dry.stdout + dry.stderr);
});

test("build.mjs emits automatic visual progression timelines on multi-day project hubs", t => {
  const outDist = fs.mkdtempSync(path.join(os.tmpdir(), "diary-hub-dist-"));
  t.after(() => fs.rmSync(outDist, { recursive: true, force: true }));
  const res = spawnSync(process.execPath, [path.join(repo, "build.mjs")], {
    cwd: repo,
    env: { ...process.env, DIARY_DIST_DIR: outDist },
    encoding: "utf8",
  });
  assert.equal(res.status, 0, res.stdout + res.stderr);
  for (const slug of ["golfprompt", "eternal-darkness", "escape-from-butcher-bay"]) {
    const html = fs.readFileSync(path.join(outDist, slug, "index.html"), "utf8");
    assert.match(html, /class="hub-evolution"/, `${slug} hub missing .hub-evolution`);
    assert.match(html, /class="evolution-strip"/, `${slug} hub missing .evolution-strip`);
  }
});

test("sync-editor-rules.py symlinks managed skills into installed CLI tool directories idempotently", t => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), "diary-sync-skills-"));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const canonical = path.join(home, ".agents/skills/product-diary-blog");
  fs.mkdirSync(canonical, { recursive: true });
  fs.writeFileSync(path.join(canonical, "SKILL.md"), "# Skill\n");
  fs.mkdirSync(path.join(home, ".config/opencode/skills/product-diary-blog"), { recursive: true });
  fs.writeFileSync(path.join(home, ".config/opencode/skills/product-diary-blog/SKILL.md"), "# Stale\n");
  fs.mkdirSync(path.join(home, ".grok"), { recursive: true });
  fs.mkdirSync(path.join(home, ".minimax"), { recursive: true });

  const first = spawnSync("python3", [path.join(repo, "bin/sync-editor-rules.py"), "--home", home], {
    encoding: "utf8",
  });
  assert.equal(first.status, 0, first.stdout + first.stderr);
  assert.match(first.stdout, /opencode:product-diary-blog\s+relinked/);
  assert.match(first.stdout, /grok:product-diary-blog\s+linked/);

  assert.equal(fs.realpathSync(path.join(home, ".minimax/skills/product-diary-blog")), fs.realpathSync(canonical));

  const openStat = fs.lstatSync(path.join(home, ".config/opencode/skills/product-diary-blog"));
  assert.equal(openStat.isSymbolicLink(), true);
  assert.equal(fs.realpathSync(path.join(home, ".config/opencode/skills/product-diary-blog")), fs.realpathSync(canonical));

  const dry = spawnSync("python3", [path.join(repo, "bin/sync-editor-rules.py"), "--home", home, "--dry-run"], {
    encoding: "utf8",
  });
  assert.equal(dry.status, 0, dry.stdout + dry.stderr);
  assert.match(dry.stdout, /opencode:product-diary-blog\s+unchanged/);
  assert.match(dry.stdout, /grok:product-diary-blog\s+unchanged/);
});
