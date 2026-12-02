import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const remotionDir = path.join(repo, "remotion");

test("remotion kit includes package manifest, templates, examples, and self-hosted fonts", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(remotionDir, "package.json"), "utf8"));
  assert.equal(pkg.type, "module");
  assert.ok(pkg.dependencies.remotion);
  assert.ok(pkg.dependencies["@remotion/bundler"]);
  assert.ok(pkg.dependencies["@remotion/renderer"]);

  for (const font of [
    "public/fonts/public-sans-latin-wght-normal.woff2",
    "public/fonts/public-sans-latin-wght-italic.woff2",
    "public/fonts/ibm-plex-mono-latin-400-normal.woff2",
    "public/fonts/OFL-public-sans.txt",
  ]) {
    assert.equal(fs.existsSync(path.join(remotionDir, font)), true, `missing ${font}`);
  }

  for (const file of [
    "src/safeZones.ts",
    "src/FrameShell.tsx",
    "src/templates/MeasuredChart.tsx",
    "src/templates/BeforeAfter.tsx",
    "src/templates/MilestoneCard.tsx",
    "src/Root.tsx",
    "src/index.ts",
    "scripts/render-all-formats.mjs",
    "examples/sample-chart.json",
    "examples/sample-before-after.json",
  ]) {
    assert.equal(fs.existsSync(path.join(remotionDir, file)), true, `missing ${file}`);
  }
});

test("safeZones presets have positive safe areas and universal-vertical covers Reels, Shorts, and TikTok", () => {
  const src = fs.readFileSync(path.join(remotionDir, "src/safeZones.ts"), "utf8");
  const parsePreset = (id) => {
    const m = src.match(new RegExp(`"?${id}"?:\\s*\\{[\\s\\S]*?width:\\s*(\\d+),\\s*height:\\s*(\\d+),\\s*fps:\\s*(\\d+),\\s*insets:\\s*\\{\\s*top:\\s*(\\d+),\\s*bottom:\\s*(\\d+),\\s*left:\\s*(\\d+),\\s*right:\\s*(\\d+)\\s*\\}`));
    assert.ok(m, `could not parse preset ${id}`);
    return {
      width: Number(m[1]),
      height: Number(m[2]),
      fps: Number(m[3]),
      top: Number(m[4]),
      bottom: Number(m[5]),
      left: Number(m[6]),
      right: Number(m[7]),
    };
  };

  const presets = ["blog-square", "x-landscape", "reels", "shorts", "tiktok", "universal-vertical"].map(p => [p, parsePreset(p)]);
  const byId = Object.fromEntries(presets);
  for (const [id, p] of presets) {
    assert.equal(p.fps, 30, `${id} fps`);
    assert.ok(p.width - p.left - p.right >= 600, `${id} safe width too narrow`);
    assert.ok(p.height - p.top - p.bottom >= 800, `${id} safe height too short`);
  }
  for (const verticalId of ["reels", "shorts", "tiktok"]) {
    assert.ok(byId["universal-vertical"].top >= byId[verticalId].top, `universal top >= ${verticalId}`);
    assert.ok(byId["universal-vertical"].bottom >= byId[verticalId].bottom, `universal bottom >= ${verticalId}`);
    assert.ok(byId["universal-vertical"].left >= byId[verticalId].left, `universal left >= ${verticalId}`);
    assert.ok(byId["universal-vertical"].right >= byId[verticalId].right, `universal right >= ${verticalId}`);
  }
});

test("render-all-formats.mjs validates CLI options cleanly without bundling", () => {
  const script = path.join(remotionDir, "scripts/render-all-formats.mjs");
  const help = spawnSync(process.execPath, [script, "--help"], { encoding: "utf8" });
  assert.equal(help.status, 0, help.stderr);
  assert.match(help.stdout, /--facts <path>/);
  assert.match(help.stdout, /universal-vertical/);

  const missing = spawnSync(process.execPath, [script], { encoding: "utf8" });
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /--facts and --out are required/);

  const badFmt = spawnSync(process.execPath, [
    script, "--facts", path.join(remotionDir, "examples/sample-chart.json"), "--out", "/tmp/unused", "--formats", "bogus-format",
  ], { encoding: "utf8" });
  assert.notEqual(badFmt.status, 0);
  assert.match(badFmt.stderr, /invalid --formats/);
});
