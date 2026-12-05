#!/usr/bin/env node
/**
 * Unified visual-pack orchestrator for blog posts + X/Reels/Shorts/TikTok.
 *
 * Usage:
 *   node bin/visual-pack.mjs --project aibenchmarksuite --date 2026-12-03 --slug my-slug \
 *     --facts facts.json --out content/blog/2026-12-03-my-slug/assets \
 *     [--x-out ~/.local/state/product-diary/x-media/2026-12-03-my-slug] \
 *     --takeaway "Measure prompt processing and generation separately." \
 *     [--evolution evo.json] [--poster-only] [--dry-run]
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { takeawayProblem } from "./x-publish.mjs";
import { generateChartSvg, renderSvgToPng } from "./chart-svg.mjs";
import { buildEvolutionEmbeds, buildIterationFacts, renderEvolutionGridPng } from "./build-evolution.mjs";

const BIN_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.dirname(BIN_DIR);

export function inferLane(project) {
  const s = String(project || "").toLowerCase();
  if (/(bench|bosgame|aimodel|local-ai|omarchy|hermes|grok)/.test(s)) return "local-ai";
  if (/(recomp|butcher-bay|eternal-darkness|dante|gow3)/.test(s)) return "retro-recomp";
  if (/(golf|pipe-flow|prism|chorus|sprout|civ|epoch)/.test(s)) return "indie-games";
  return "tools";
}

export function buildXDraftSpec({ date, slug, project, lane, summary, headline, hook, bullets = [], mediaPath, altText, takeaway }) {
  const problem = takeawayProblem(takeaway);
  if (problem) throw new Error(problem);
  const safeTakeaway = takeaway.trim();
  const safeHook = String(hook || headline || `${project} shipped a measurable update.`).replace(/https?:\/\/\S+/g, "").trim().slice(0, 220);
  const replyLines = (bullets.length ? bullets : [summary || `${project} milestone verified on ${date}.`]).slice(0, 3);
  const blogUrl = `https://blog.remnantsecurity.com/${slug}/${date}/`;
  const media = mediaPath ? [{ path: mediaPath, alt: altText || `${project} milestone visual captured ${date}` }] : undefined;
  const posts = [
    {
      text: `${safeHook}\n\n${replyLines.join(" · ")}`.slice(0, 275),
      ...(media ? { media } : {}),
    },
  ];
  // Gate 7 requires the takeaway to be stated inside the thread, not merely declared.
  const firstText = posts[0].text;
  if (`${firstText}\n\n${safeTakeaway}`.length <= 280) {
    posts[0] = { ...posts[0], text: `${firstText}\n\n${safeTakeaway}` };
  } else {
    posts.push({ text: safeTakeaway.slice(0, 280) });
  }
  return {
    id: `${date}-${slug}`,
    lane: lane || inferLane(project),
    date,
    slug,
    project,
    blog_url: blogUrl,
    link_reply: `Full breakdown and measurements: ${blogUrl}`.slice(0, 278),
    takeaway: safeTakeaway,
    posts,
  };
}

export async function runVisualPack(opts) {
  const problem = takeawayProblem(opts.takeaway);
  if (problem) throw new Error(problem);
  const date = opts.date || new Date().toISOString().slice(0, 10);
  const project = opts.project || "project";
  const slug = String(opts.slug || project).toLowerCase().replace(/[^a-z0-9-]+/g, "-");
  const outDir = path.resolve(opts.out);
  const xOutDir = path.resolve(opts.xOut || path.join(os.homedir(), ".local", "state", "product-diary", "x-media", `${date}-${slug}`));

  const artifacts = {
    svg: null,
    chartPng: null,
    evoGrid: null,
    remotionManifest: null,
    blogVideo: null,
    blogPoster: null,
    xMedia: [],
    embedsPath: null,
    xDraftPath: null,
  };

  if (opts.dryRun) {
    return { status: "dry-run", date, project, slug, outDir, xOutDir, hasFacts: Boolean(opts.facts), hasEvolution: Boolean(opts.evolution) };
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(xOutDir, { recursive: true });
  const embeds = [];
  let facts = null;

  if (opts.facts) {
    const absFacts = path.resolve(opts.facts);
    facts = JSON.parse(fs.readFileSync(absFacts, "utf8"));
    if (facts.chartType || facts.sections || facts.points || facts.nodes || (facts.rows && facts.chartType)) {
      const svgName = `${slug}-${date}.svg`;
      const svgPath = path.join(outDir, svgName);
      const svg = generateChartSvg(facts, 960);
      fs.writeFileSync(svgPath, svg + "\n");
      artifacts.svg = svgPath;

      const pngName = `${slug}-card.png`;
      const xPngPath = path.join(xOutDir, pngName);
      if (!opts.skipSvgPng) {
        try {
          await renderSvgToPng(svg, xPngPath, 1200);
          artifacts.chartPng = xPngPath;
        } catch (err) {
          if (!/Playwright not installed|Executable doesn't exist/i.test(err?.message || "")) throw err;
          artifacts.chartPng = null;
        }
      }

      embeds.push(`![${facts.title || `${project} visual chart`}](${svgName})\n*${facts.title || "Measured data"} captured and charted on ${date}.*`);
    }

    if (facts.template && !opts.skipRemotion) {
      const renderDir = path.join(xOutDir, "remotion");
      const rArgs = [
        path.join(REPO_ROOT, "remotion", "scripts", "render-all-formats.mjs"),
        "--facts",
        absFacts,
        "--out",
        renderDir,
        "--formats",
        opts.formats || "blog-square,x-landscape,universal-vertical",
      ];
      if (opts.posterOnly) rArgs.push("--poster-only");
      execFileSync("node", rArgs, { stdio: "inherit" });
      const manifest = JSON.parse(fs.readFileSync(path.join(renderDir, "render-manifest.json"), "utf8"));
      artifacts.remotionManifest = manifest;

      const sq = manifest.outputs.find((o) => o.format === "blog-square");
      if (sq) {
        const sqPosterName = `${slug}-blog-square-poster.png`;
        fs.copyFileSync(path.join(renderDir, sq.poster), path.join(outDir, sqPosterName));
        artifacts.blogPoster = path.join(outDir, sqPosterName);
        if (sq.video) {
          const sqVideoName = `${slug}-blog-square.mp4`;
          fs.copyFileSync(path.join(renderDir, sq.video), path.join(outDir, sqVideoName));
          artifacts.blogVideo = path.join(outDir, sqVideoName);
          embeds.push(
            `<video controls preload="none" playsinline aria-label="Play animated ${facts.title || slug} summary" poster="/assets/${date}/${sqPosterName}"><source src="/assets/${date}/${sqVideoName}" type="video/mp4">Your browser cannot play this video.</video>\n\n*${facts.title || slug} animation rendered ${date}; ${facts.footer || "from measured telemetry"}.*`,
          );
        }
      }
      for (const o of manifest.outputs) {
        if (o.format !== "blog-square") {
          artifacts.xMedia.push({ format: o.format, video: o.video ? path.join(renderDir, o.video) : null, poster: path.join(renderDir, o.poster) });
        }
      }
    }
  }

  if (opts.evolution) {
    const absEvo = path.resolve(opts.evolution);
    const evoBase = path.dirname(absEvo);
    const evoSpec = JSON.parse(fs.readFileSync(absEvo, "utf8"));
    const gridName = `${evoSpec.slug || slug}-evolution-grid.png`;
    const gridOut = path.join(xOutDir, gridName);
    renderEvolutionGridPng(evoSpec, evoBase, gridOut);
    artifacts.evoGrid = gridOut;
    const evEmbeds = buildEvolutionEmbeds(evoSpec, { date });
    embeds.push(evEmbeds.stripHtml, evEmbeds.compareHtml);

    if (!opts.skipRemotion) {
      const iterFacts = buildIterationFacts(evoSpec, evoBase);
      const iterPath = path.join(xOutDir, "iteration-facts.json");
      fs.writeFileSync(iterPath, JSON.stringify(iterFacts, null, 2) + "\n");
      const iterRenderDir = path.join(xOutDir, "remotion-evolution");
      const rArgs = [
        path.join(REPO_ROOT, "remotion", "scripts", "render-all-formats.mjs"),
        "--facts",
        iterPath,
        "--out",
        iterRenderDir,
        "--formats",
        opts.formats || "blog-square,x-landscape,universal-vertical",
      ];
      if (opts.posterOnly) rArgs.push("--poster-only");
      execFileSync("node", rArgs, { stdio: "inherit" });
      const manifest = JSON.parse(fs.readFileSync(path.join(iterRenderDir, "render-manifest.json"), "utf8"));
      const sq = manifest.outputs.find((o) => o.format === "blog-square");
      if (sq) {
        const posterName = `${evoSpec.slug || slug}-reel-poster.png`;
        fs.copyFileSync(path.join(iterRenderDir, sq.poster), path.join(outDir, posterName));
        if (sq.video) {
          const vidName = `${evoSpec.slug || slug}-reel.mp4`;
          fs.copyFileSync(path.join(iterRenderDir, sq.video), path.join(outDir, vidName));
          embeds.push(
            `<video controls preload="none" playsinline aria-label="Play iteration progression clip" poster="/assets/${date}/${posterName}"><source src="/assets/${date}/${vidName}" type="video/mp4">Your browser cannot play this video.</video>\n\n*Step-by-step build progression rendered ${date}.*`,
          );
        }
      }
    }
  }

  const embedsPath = path.join(outDir, "embeds.md");
  fs.writeFileSync(embedsPath, embeds.join("\n\n") + "\n");
  artifacts.embedsPath = embedsPath;

  const preferredX =
    artifacts.xMedia.find((m) => m.format === "x-landscape" && m.video)?.video ||
    artifacts.evoGrid ||
    artifacts.chartPng ||
    artifacts.blogPoster;
  const xDraft = buildXDraftSpec({
    date,
    slug,
    project,
    headline: facts?.title || `${project} visual update`,
    hook: opts.hook || facts?.title || `${project} progress on ${date}`,
    bullets: opts.bullets || [],
    takeaway: opts.takeaway,
    mediaPath: preferredX,
    altText: `${project} visual chart and build snapshot from ${date}`,
  });
  const xDraftPath = path.join(xOutDir, "x-draft.json");
  fs.writeFileSync(xDraftPath, JSON.stringify(xDraft, null, 2) + "\n");
  artifacts.xDraftPath = xDraftPath;
  return { status: "ok", ...artifacts };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const opts = { bullets: [] };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--project") opts.project = args[++i];
    else if (a === "--date") opts.date = args[++i];
    else if (a === "--slug") opts.slug = args[++i];
    else if (a === "--facts") opts.facts = args[++i];
    else if (a === "--evolution") opts.evolution = args[++i];
    else if (a === "--out") opts.out = args[++i];
    else if (a === "--x-out") opts.xOut = args[++i];
    else if (a === "--formats") opts.formats = args[++i];
    else if (a === "--hook") opts.hook = args[++i];
    else if (a === "--takeaway") opts.takeaway = args[++i];
    else if (a === "--poster-only") opts.posterOnly = true;
    else if (a === "--skip-remotion") opts.skipRemotion = true;
    else if (a === "--dry-run") opts.dryRun = true;
    else if (a === "-h" || a === "--help") {
      console.log("usage: visual-pack.mjs --project <name> --date YYYY-MM-DD --slug <slug> --out <assets-dir> [--facts path] [--evolution path] [--x-out dir] [--hook text] --takeaway text [--poster-only] [--skip-remotion] [--dry-run]");
      process.exit(0);
    }
  }
  if (!opts.out || (!opts.facts && !opts.evolution)) {
    console.error("error: --out and (--facts or --evolution) are required");
    process.exit(2);
  }
  const res = await runVisualPack(opts);
  console.log(JSON.stringify(res, null, 2));
}
