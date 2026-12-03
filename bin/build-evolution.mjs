#!/usr/bin/env node
/**
 * Build chronological iteration-progression packages from dated moments or assets:
 *   1. evolution-embeds.md (<div class="evolution-strip"> + Day-1-vs-Latest <figure class="compare">)
 *   2. <slug>-evolution-grid.png (1600x900 multi-panel X/OG card via Pillow)
 *   3. iteration-facts.json (ready for Remotion IterationReel composition)
 *
 * Usage:
 *   node bin/build-evolution.mjs --manifest evo.json --out <dir> [--grid-name grid.png]
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export function discoverMoments(project, scene = "", momentsRoot = "") {
  const root = momentsRoot || process.env.DIARY_MOMENTS_ROOT || path.join(os.homedir(), ".local", "state", "product-diary", "moments");
  const projDir = path.join(root, project);
  if (!fs.existsSync(projDir)) return [];
  const frames = [];
  for (const day of fs.readdirSync(projDir).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort()) {
    const jsonl = path.join(projDir, day, "moments.jsonl");
    if (!fs.existsSync(jsonl)) continue;
    for (const line of fs.readFileSync(jsonl, "utf8").split("\n").filter(Boolean)) {
      try {
        const rec = JSON.parse(line);
        if (!rec.asset || !fs.existsSync(rec.asset)) continue;
        if (scene && rec.scene !== scene) continue;
        frames.push({
          date: rec.date || day,
          label: rec.milestone || rec.label || day,
          note: rec.note || "",
          image: rec.asset,
          alt: rec.note || `${project} iteration captured on ${rec.date || day}`,
          caption: `${rec.milestone || rec.label || "Iteration"} (${rec.date || day}).`,
        });
      } catch {}
    }
  }
  return frames;
}

export function buildEvolutionEmbeds(spec, { sameDayAssets = false, date = "" } = {}) {
  const frames = spec.frames || [];
  if (frames.length < 2) throw new Error("evolution requires at least 2 frames");

  const imgSrc = (f) => {
    if (f.blogSrc) return f.blogSrc;
    if (sameDayAssets && f.localName) return f.localName;
    if (f.postDate && f.localName) return `/assets/${f.postDate}/${f.localName}`;
    return path.basename(f.image);
  };

  const stripCards = frames
    .map((f) => {
      const src = imgSrc(f);
      const year = /\b(?:19|20)\d{2}\b/.test(f.caption || "") ? "" : ` ${(f.date || date || "2026").slice(0, 4)}`;
      return [
        `  <figure class="evo-card">`,
        `    <span class="evo-date">${esc(f.shortDate || f.date)}</span>`,
        `    <img src="${esc(src)}" alt="${esc(f.alt || `${spec.project || ""} on ${f.date}`)}">`,
        `    <figcaption>${esc((f.caption || f.label) + year)}</figcaption>`,
        `  </figure>`,
      ].join("\n");
    })
    .join("\n");

  const stripHtml = `<div class="evolution-strip">\n${stripCards}\n</div>`;

  const first = frames[0];
  const last = frames[frames.length - 1];
  const compareHtml = [
    `<figure class="compare" data-before-label="${esc(first.shortDate || first.date)}" data-after-label="${esc(last.shortDate || last.date)}">`,
    `  <img src="${esc(imgSrc(first))}" alt="${esc(first.alt || first.label)}">`,
    `  <img src="${esc(imgSrc(last))}" alt="${esc(last.alt || last.label)}">`,
    `  <figcaption>${esc(spec.compareCaption || `Side-by-side comparison from ${first.date} to ${last.date} in ${new Date().getFullYear()}.`)}</figcaption>`,
    `</figure>`,
  ].join("\n");

  return { stripHtml, compareHtml };
}

export function renderEvolutionGridPng(spec, baseDir, outPng) {
  const frames = (spec.frames || []).slice(0, 4);
  if (frames.length < 2) throw new Error("grid requires at least 2 frames");
  const resolvedFrames = frames.map((f) => {
    const abs = path.isAbsolute(f.image) ? f.image : path.resolve(baseDir, f.image);
    if (!fs.existsSync(abs)) throw new Error(`evolution frame image missing: ${abs}`);
    return {
      path: abs,
      date: f.shortDate || f.date || "",
      label: f.label || f.milestone || "",
    };
  });

  fs.mkdirSync(path.dirname(path.resolve(outPng)), { recursive: true });
  const py = `
import json, struct, sys, zlib

spec = json.loads(sys.argv[1])
frames = json.loads(sys.argv[2])
out_path = sys.argv[3]
W, H = 1600, 900

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
    row = b"\\x00" + (b"\\x10\\x12\\x15" * W)
    ihdr = struct.pack(">IIBBBBB", W, H, 8, 2, 0, 0, 0)
    idat = zlib.compress(row * H, 1)
    with open(out_path, "wb") as f:
        f.write(b"\\x89PNG\\r\\n\\x1a\\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", idat) + chunk(b"IEND", b""))
    sys.exit(0)

img = Image.new("RGB", (W, H), "#101215")
draw = ImageDraw.Draw(img)

def load_font(size, bold=False):
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/SFNS.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for c in candidates:
        try:
            return ImageFont.truetype(c, size)
        except Exception:
            pass
    return ImageFont.load_default()

f_kicker = load_font(20, True)
f_title = load_font(38, True)
f_sub = load_font(22, False)
f_label = load_font(20, True)
f_date = load_font(18, True)
f_foot = load_font(18, False)

draw.text((48, 34), str(spec.get("kicker", "ITERATION PROGRESSION")).upper(), fill="#8fd3ff", font=f_kicker)
draw.text((48, 64), str(spec.get("title", "Build Progression")), fill="#eceef2", font=f_title)
if spec.get("subtitle"):
    draw.text((48, 114), str(spec["subtitle"]), fill="#a3acba", font=f_sub)

n = len(frames)
cols = 2 if n in (2, 4) else 3
rows = 2 if n == 4 else 1
pad_x = 48
top_y = 160
bot_h = 56
gap = 20
cell_w = (W - pad_x * 2 - gap * (cols - 1)) // cols
cell_h = (H - top_y - bot_h - gap * (rows - 1)) // rows

for idx, fr in enumerate(frames):
    r, c = divmod(idx, cols)
    x = pad_x + c * (cell_w + gap)
    y = top_y + r * (cell_h + gap)
    draw.rounded_rectangle([x, y, x + cell_w, y + cell_h], radius=12, fill="#181b20", outline="#2a2f37", width=2)
    cap_h = 48
    img_h = cell_h - cap_h - 14
    try:
        src = Image.open(fr["path"]).convert("RGB")
        sw, sh = src.size
        target_w, target_h = cell_w - 16, img_h - 8
        scale = min(target_w / sw, target_h / sh)
        nw, nh = max(1, int(sw * scale)), max(1, int(sh * scale))
        resized = src.resize((nw, nh), Image.Resampling.LANCZOS)
        ox = x + 8 + (target_w - nw) // 2
        oy = y + 8 + (target_h - nh) // 2
        img.paste(resized, (ox, oy))
    except Exception:
        pass
    bar_y = y + img_h + 6
    draw.rounded_rectangle([x + 12, bar_y, x + 132, bar_y + 30], radius=14, fill="#22262d", outline="#f29a7e", width=1)
    draw.text((x + 24, bar_y + 6), str(fr["date"]), fill="#f29a7e", font=f_date)
    draw.text((x + 144, bar_y + 5), str(fr["label"])[:46], fill="#eceef2", font=f_label)

if spec.get("footer"):
    draw.line([(48, H - 44), (W - 48, H - 44)], fill="#2a2f37", width=1)
    draw.text((48, H - 32), str(spec["footer"]), fill="#a3acba", font=f_foot)

img.save(out_path, format="PNG")
`;
  execFileSync("python3", ["-c", py, JSON.stringify(spec), JSON.stringify(resolvedFrames), path.resolve(outPng)]);
}

export function buildIterationFacts(spec, baseDir) {
  const frames = (spec.frames || []).slice(0, 6).map((f) => ({
    date: f.shortDate || f.date,
    label: f.label || f.milestone || f.date,
    note: f.note || f.caption || "",
    image: path.isAbsolute(f.image) ? f.image : path.resolve(baseDir, f.image),
  }));
  return {
    template: "IterationReel",
    slug: spec.slug || "iteration-reel",
    durationSeconds: Math.max(8, frames.length * 2.5),
    kicker: spec.kicker || "Build Evolution",
    title: spec.title || "How it progressed",
    subtitle: spec.subtitle || "",
    frames,
    footer: spec.footer || `Captured across ${frames.map((f) => f.date).join(" · ")}`,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  let manifestPath = "", project = "", scene = "", outDir = "", gridName = "";
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--manifest") manifestPath = args[++i] || "";
    else if (a === "--project") project = args[++i] || "";
    else if (a === "--scene") scene = args[++i] || "";
    else if (a === "--out") outDir = args[++i] || "";
    else if (a === "--grid-name") gridName = args[++i] || "";
    else if (a === "-h" || a === "--help") {
      console.log("usage: build-evolution.mjs (--manifest evo.json | --project slug [--scene view]) --out <dir> [--grid-name name.png]");
      process.exit(0);
    }
  }
  if (!outDir || (!manifestPath && !project)) {
    console.error("error: --out and (--manifest or --project) are required");
    process.exit(2);
  }
  const absOut = path.resolve(outDir);
  fs.mkdirSync(absOut, { recursive: true });

  let spec;
  let baseDir = process.cwd();
  if (manifestPath) {
    const absManifest = path.resolve(manifestPath);
    baseDir = path.dirname(absManifest);
    spec = JSON.parse(fs.readFileSync(absManifest, "utf8"));
  } else {
    const frames = discoverMoments(project, scene);
    spec = { slug: `${project}-evolution`, project, kicker: `${project} · Iterations`, title: `${project} build progression`, frames };
  }

  const slug = spec.slug || "evolution";
  const gridFile = gridName || `${slug}-grid.png`;
  renderEvolutionGridPng(spec, baseDir, path.join(absOut, gridFile));
  const embeds = buildEvolutionEmbeds(spec);
  fs.writeFileSync(path.join(absOut, "evolution-embeds.md"), `${embeds.stripHtml}\n\n${embeds.compareHtml}\n`);
  const facts = buildIterationFacts(spec, baseDir);
  fs.writeFileSync(path.join(absOut, "iteration-facts.json"), JSON.stringify(facts, null, 2) + "\n");
  console.log(JSON.stringify({ ok: true, outDir: absOut, grid: gridFile, frames: facts.frames.length }));
}
