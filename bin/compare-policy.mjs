// Validate static SVG assets and declarative <figure class="compare"> / <div class="evolution-strip"> blocks.
import fs from "node:fs";
import path from "node:path";

const SVG_FORBIDDEN = [
  { re: /<script\b/i, reason: "embedded <script> tag" },
  { re: /\bon[a-z]+\s*=/i, reason: "inline event handler attribute" },
  { re: /<foreignObject\b/i, reason: "<foreignObject> element" },
  { re: /javascript\s*:/i, reason: "javascript: URI" },
];

export function svgProblems(assetsDir, assets) {
  const problems = [];
  if (!assets || !assets.size || !fs.existsSync(assetsDir)) return problems;
  for (const name of assets) {
    if (!/\.svg$/i.test(name)) continue;
    const full = path.join(assetsDir, name);
    let raw = "";
    try {
      raw = fs.readFileSync(full, "utf8");
    } catch {
      problems.push(`svg "${name}" could not be read`);
      continue;
    }
    if (!/<svg\b/i.test(raw)) {
      problems.push(`svg "${name}" does not contain an <svg> root element`);
      continue;
    }
    for (const { re, reason } of SVG_FORBIDDEN) {
      if (re.test(raw)) problems.push(`svg "${name}" rejected: contains ${reason}`);
    }
  }
  return problems;
}

function checkImageSrc(src, date, assets, postsDir) {
  if (!src) return "missing img src";
  if (/^https?:\/\//i.test(src) || src.startsWith("data:")) return `must use local asset path, not "${src}"`;
  if (src.startsWith("/assets/")) {
    const m = src.match(/^\/assets\/(\d{4}-\d{2}-\d{2})\/([a-z0-9][a-z0-9._-]*)$/i);
    if (!m) return `invalid asset path "${src}"`;
    const [, refDate, file] = m;
    if (refDate === date) {
      return assets.has(file) ? null : `asset "${file}" is not in posts/${date}/assets/`;
    }
    if (!postsDir) return `cross-day asset "${src}" cannot be resolved`;
    const resolved = path.join(postsDir, refDate, "assets", file);
    return fs.existsSync(resolved) ? null : `cross-day asset "${src}" does not exist`;
  }
  if (src.includes("/")) return `relative image "${src}" must be bare filename or /assets/YYYY-MM-DD/file`;
  return assets.has(src) ? null : `image "${src}" is not in posts/${date}/assets/`;
}

export function compareProblems(body, date, assets, postsDir) {
  const problems = [];

  // 1. Validate <figure class="compare"...>...</figure> blocks.
  const compareOpens = [...body.matchAll(/<figure\b[^>]*\bclass="[^"]*\bcompare\b[^"]*"[^>]*>/gi)];
  const compareBlocks = [...body.matchAll(/<figure\b([^>]*\bclass="[^"]*\bcompare\b[^"]*"[^>]*)>([\s\S]*?)<\/figure>/gi)];
  if (compareOpens.length !== compareBlocks.length) {
    problems.push("<figure class=\"compare\"> block must be closed with </figure>");
  }
  for (const m of compareBlocks) {
    const inner = m[2];
    const imgs = [...inner.matchAll(/<img\b([^>]*)>/gi)];
    if (imgs.length !== 2) {
      problems.push(`<figure class="compare"> must contain exactly 2 <img> elements (found ${imgs.length})`);
    }
    for (const img of imgs) {
      const attrs = img[1];
      const src = attrs.match(/\bsrc="([^"]+)"/i)?.[1] || "";
      const alt = attrs.match(/\balt="([^"]*)"/i)?.[1] || "";
      const err = checkImageSrc(src, date, assets, postsDir);
      if (err) problems.push(`compare ${err}`);
      if (alt.trim().split(/\s+/).filter(Boolean).length < 3) {
        problems.push(`compare image "${src || "(missing)"}" alt text needs at least 3 words`);
      }
    }
    const cap = inner.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i)?.[1]?.replace(/<[^>]+>/g, "").trim() || "";
    if (cap.split(/\s+/).filter(Boolean).length < 4 || !/\b(?:19|20)\d{2}\b/.test(cap)) {
      problems.push('<figure class="compare"> needs a <figcaption> with 4+ words and a 4-digit year');
    }
  }

  // 2. Validate <div class="evolution-strip">...</div> blocks.
  const evoOpens = [...body.matchAll(/<div\b[^>]*\bclass="[^"]*\bevolution-strip\b[^"]*"[^>]*>/gi)];
  const evoBlocks = [...body.matchAll(/<div\b[^>]*\bclass="[^"]*\bevolution-strip\b[^"]*"[^>]*>([\s\S]*?<\/figure>\s*(?:<p\b[\s\S]*?<\/p>\s*)?)<\/div>/gi)];
  if (evoOpens.length && evoBlocks.length !== evoOpens.length) {
    problems.push('<div class="evolution-strip"> block must close cleanly with </div> after its figures');
  }
  for (const m of evoBlocks) {
    const inner = m[1];
    const figs = [...inner.matchAll(/<figure\b[^>]*>([\s\S]*?)<\/figure>/gi)];
    if (figs.length < 2) {
      problems.push(`<div class="evolution-strip"> needs at least 2 <figure> cards (found ${figs.length})`);
      continue;
    }
    let hasYear = /\b(?:19|20)\d{2}\b/.test(inner.replace(/\/assets\/\d{4}-\d{2}-\d{2}\//g, " "));
    for (const fig of figs) {
      const card = fig[1];
      const img = card.match(/<img\b([^>]*)>/i);
      if (!img) {
        problems.push("evolution-strip card missing <img>");
        continue;
      }
      const src = img[1].match(/\bsrc="([^"]+)"/i)?.[1] || "";
      const alt = img[1].match(/\balt="([^"]*)"/i)?.[1] || "";
      const err = checkImageSrc(src, date, assets, postsDir);
      if (err) problems.push(`evolution-strip ${err}`);
      if (alt.trim().split(/\s+/).filter(Boolean).length < 3) {
        problems.push(`evolution-strip image "${src || "(missing)"}" alt text needs at least 3 words`);
      }
      const cap = card.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i)?.[1]?.replace(/<[^>]+>/g, "").trim() || "";
      if (cap.split(/\s+/).filter(Boolean).length < 3) {
        problems.push("evolution-strip card needs a <figcaption> with at least 3 words");
      }
      if (/\b(?:19|20)\d{2}\b/.test(cap)) hasYear = true;
    }
    if (!hasYear) {
      problems.push("evolution-strip needs at least one 4-digit capture year in its captions");
    }
  }

  return problems;
}

export function referencedHtmlAssets(body, date) {
  const names = new Set();
  const prefix = `/assets/${date}/`;
  for (const m of body.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)) {
    const src = m[1];
    if (src.startsWith(prefix)) names.add(src.slice(prefix.length));
    else if (!src.includes("/")) names.add(src);
  }
  return names;
}
