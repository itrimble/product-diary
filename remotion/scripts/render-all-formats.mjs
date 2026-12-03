#!/usr/bin/env node
/**
 * Batch-render a Product Diary Remotion template across multiple social/blog aspect ratios.
 *
 * Usage:
 *   node render-all-formats.mjs --facts <facts.json> --out <dir>
 *                               [--formats blog-square,x-landscape,universal-vertical]
 *                               [--poster-only] [--show-safe-zones]
 *                               [--browser-executable /path/to/chrome]
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const VALID_TEMPLATES = new Set([
  "MeasuredChart",
  "BeforeAfter",
  "MilestoneCard",
  "GroupedCompare",
  "TelemetryTimeline",
  "CodeToAppShowcase",
  "IterationReel",
]);
const VALID_FORMATS = new Set([
  "blog-square",
  "x-landscape",
  "reels",
  "shorts",
  "tiktok",
  "universal-vertical",
]);

function usage() {
  console.log(`usage: render-all-formats.mjs --facts <facts.json> --out <dir> [options]
  --facts <path>               JSON facts/config file (template, slug, props)
  --out <dir>                  Output directory for MP4s, stills, and render-manifest.json
  --formats <csv>              Comma-separated formats (default: blog-square,x-landscape,universal-vertical)
                               Allowed: blog-square, x-landscape, reels, shorts, tiktok, universal-vertical
  --poster-only                Render poster & mid-frame PNGs only (skip MP4 encoding)
  --show-safe-zones            Render translucent safe-zone overlay guides
  --browser-executable <path>  Path to Chrome/Chromium binary (e.g. /usr/bin/chromium on Linux)`);
}

const args = process.argv.slice(2);
let factsPath = "";
let outDir = "";
let formatsCsv = "blog-square,x-landscape,universal-vertical";
let posterOnly = false;
let showSafeZones = false;
let browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || "";

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "-h" || a === "--help") {
    usage();
    process.exit(0);
  } else if (a === "--facts") {
    factsPath = args[++i] || "";
  } else if (a === "--out") {
    outDir = args[++i] || "";
  } else if (a === "--formats") {
    formatsCsv = args[++i] || "";
  } else if (a === "--poster-only") {
    posterOnly = true;
  } else if (a === "--show-safe-zones") {
    showSafeZones = true;
  } else if (a === "--browser-executable") {
    browserExecutable = args[++i] || "";
  } else {
    console.error(`unknown option: ${a}`);
    usage();
    process.exit(2);
  }
}

if (!factsPath || !outDir) {
  console.error("error: --facts and --out are required");
  usage();
  process.exit(2);
}

const formats = formatsCsv
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
if (!formats.length || formats.some((f) => !VALID_FORMATS.has(f))) {
  console.error(`error: invalid --formats "${formatsCsv}" (allowed: ${[...VALID_FORMATS].join(", ")})`);
  process.exit(2);
}

const absFacts = path.resolve(factsPath);
if (!fs.existsSync(absFacts)) {
  console.error(`error: facts file not found: ${absFacts}`);
  process.exit(1);
}

const facts = JSON.parse(fs.readFileSync(absFacts, "utf8"));
const template = facts.template;
if (!VALID_TEMPLATES.has(template)) {
  console.error(`error: facts.template must be one of ${[...VALID_TEMPLATES].join(", ")}`);
  process.exit(1);
}
const slug = String(facts.slug || template.toLowerCase())
  .toLowerCase()
  .replace(/[^a-z0-9-]+/g, "-")
  .replace(/^-+|-+$/g, "") || "clip";

const factsDir = path.dirname(absFacts);
function inlineLocalImage(val) {
  if (typeof val !== "string" || !val) return val;
  if (/^(data:|https?:\/\/)/.test(val)) return val;
  const resolved = path.isAbsolute(val) ? val : path.resolve(factsDir, val);
  if (!fs.existsSync(resolved)) {
    throw new Error(`referenced image does not exist: ${resolved}`);
  }
  const ext = path.extname(resolved).toLowerCase();
  const mime =
    ext === ".jpg" || ext === ".jpeg"
      ? "image/jpeg"
      : ext === ".webp"
        ? "image/webp"
        : ext === ".gif"
          ? "image/gif"
          : "image/png";
  const b64 = fs.readFileSync(resolved).toString("base64");
  return `data:${mime};base64,${b64}`;
}

const baseProps = { ...facts };
delete baseProps.template;
delete baseProps.slug;
for (const key of ["beforeImage", "afterImage", "screenshot"]) {
  if (baseProps[key]) baseProps[key] = inlineLocalImage(baseProps[key]);
}
if (Array.isArray(baseProps.frames)) {
  baseProps.frames = baseProps.frames.map((fr) => ({
    ...fr,
    image: fr.image ? inlineLocalImage(fr.image) : fr.image,
  }));
}

const remotionRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const entryPoint = path.join(remotionRoot, "src", "index.ts");

const { bundle } = await import("@remotion/bundler");
const { selectComposition, renderMedia, renderStill } = await import("@remotion/renderer");

fs.mkdirSync(outDir, { recursive: true });
const absOut = path.resolve(outDir);

console.log(`Bundling ${entryPoint} ...`);
const serveUrl = await bundle({
  entryPoint,
  publicDir: path.join(remotionRoot, "public"),
});

const outputs = [];
const browserOpts = browserExecutable ? { browserExecutable } : {};

for (const format of formats) {
  const inputProps = {
    ...baseProps,
    format,
    showSafeZones,
  };
  const composition = await selectComposition({
    serveUrl,
    id: template,
    inputProps,
    ...browserOpts,
  });

  const lastFrame = Math.max(0, composition.durationInFrames - 1);
  const midFrame = Math.floor(composition.durationInFrames / 2);
  const earlyFrame = Math.min(12, Math.floor(composition.durationInFrames / 6));
  const posterPath = path.join(absOut, `${slug}-${format}-poster.png`);
  const midPath = path.join(absOut, `${slug}-${format}-mid.png`);
  const earlyPath = path.join(absOut, `${slug}-${format}-early.png`);

  await renderStill({
    composition,
    serveUrl,
    inputProps,
    frame: lastFrame,
    output: posterPath,
    ...browserOpts,
  });
  await renderStill({
    composition,
    serveUrl,
    inputProps,
    frame: midFrame,
    output: midPath,
    ...browserOpts,
  });
  await renderStill({
    composition,
    serveUrl,
    inputProps,
    frame: earlyFrame,
    output: earlyPath,
    ...browserOpts,
  });

  let videoFile = null;
  const posterHash = crypto.createHash("sha256").update(fs.readFileSync(posterPath)).digest("hex");
  const midHash = crypto.createHash("sha256").update(fs.readFileSync(midPath)).digest("hex");
  const earlyHash = crypto.createHash("sha256").update(fs.readFileSync(earlyPath)).digest("hex");
  const hasMotion = posterHash !== midHash || midHash !== earlyHash;
  if (!posterOnly && !hasMotion) {
    throw new Error(`zero frame-to-frame motion detected in ${template} (${format}); refusing to render static filler MP4`);
  }
  if (!posterOnly) {
    const mp4Path = path.join(absOut, `${slug}-${format}.mp4`);
    await renderMedia({
      composition,
      serveUrl,
      codec: "h264",
      pixelFormat: "yuv420p",
      outputLocation: mp4Path,
      inputProps,
      logLevel: "error",
      concurrency: 2,
      timeoutInMilliseconds: 60000,
      ...browserOpts,
    });
    videoFile = path.basename(mp4Path);
  }

  outputs.push({
    format,
    width: composition.width,
    height: composition.height,
    fps: composition.fps,
    durationInFrames: composition.durationInFrames,
    durationSeconds: Number((composition.durationInFrames / composition.fps).toFixed(2)),
    poster: path.basename(posterPath),
    midFrame: path.basename(midPath),
    video: videoFile,
  });
  console.log(`Rendered ${format} (${composition.width}x${composition.height}) -> ${videoFile || path.basename(posterPath)}`);
}

const today = new Date().toISOString().slice(0, 10);
const sq = outputs.find((o) => o.format === "blog-square");
const embedHtml =
  sq && sq.video
    ? `<video controls preload="none" poster="/assets/${today}/${sq.poster}" width="1080">\n<source src="/assets/${today}/${sq.video}" type="video/mp4">\n</video>\n\n*${facts.title || slug}, rendered ${today}. ${facts.footer || ""}*`
    : null;

const manifest = {
  version: 1,
  template,
  slug,
  rendered_at: new Date().toISOString(),
  poster_only: posterOnly,
  outputs,
  blog_embed_template: embedHtml,
};

const manifestPath = path.join(absOut, "render-manifest.json");
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Wrote ${manifestPath}`);
