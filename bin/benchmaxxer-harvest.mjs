#!/usr/bin/env node
/**
 * Read-only, strictly opt-in adapter for BenchmaXXer-publish (http://127.0.0.1:8767/).
 * Only harvests data/visuals when the target project is AI/lab-related (or --force)
 * and strips local filesystem paths, mock harness rows, and synthetic locks.
 *
 * Usage:
 *   node bin/benchmaxxer-harvest.mjs --project aibenchmarksuite --mode data --preset rocm-vs-vulkan --host strix1 --out facts.json
 *   node bin/benchmaxxer-harvest.mjs --project aibenchmarksuite --mode capture --view leaderboard-sweeps --out shot.png
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { findBrowserExecutable } from "./chart-svg.mjs";

export const AI_LAB_ALLOWLIST = new Set([
  "aibenchmarksuite",
  "benchmaxxer",
  "benchmaxxer-publish",
  "bosgame",
  "bosgame-m5",
  "aimodels-site",
  "ai-models",
  "local-ai-lab",
  "m5-omarchy-day-one",
  "civclone",
  "epochs-of-power",
]);

function slugify(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isAiLabProject(project) {
  return AI_LAB_ALLOWLIST.has(slugify(project));
}

async function fetchJson(baseUrl, route, timeoutMs = 2000) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), timeoutMs);
  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, "")}${route}`, { signal: ac.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status} on ${route}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export function sanitizeSummary(summary) {
  if (!summary || typeof summary !== "object") return summary;
  const copy = { ...summary };
  delete copy.data_dir;
  return copy;
}

export function sanitizeScoredRuns(rows) {
  if (!Array.isArray(rows)) return [];
  return rows
    .filter((r) => r && r.harness !== "mock" && !r.synthetic)
    .map((r) => {
      const copy = { ...r };
      delete copy.storage_dir;
      return copy;
    });
}

function normalizeModelLabel(raw) {
  const base = String(raw || "").replace(/-\d{5}-of-\d{5}\.gguf$/i, "").replace(/\.gguf$/i, "");
  if (/inkling-2-mini/i.test(base)) return { key: "inkling2", label: "Inkling 2 Mini", note: "Q8_0 (0K & 8K)" };
  if (/qwen3\.8-flash-next/i.test(base)) return { key: "qwen38", label: "Qwen3.8 Flash-Next", note: "IQ4_XS (ROCm 8K swing)" };
  if (/glm-5\.3-flash/i.test(base)) return { key: "glm53", label: "GLM 5.3 Flash", note: "IQ2_XXS" };
  return { key: slugify(base), label: base, note: "" };
}

function backendBucket(backend) {
  const b = String(backend || "").toLowerCase();
  if (b.includes("vulkan")) return "Vulkan";
  if (b.includes("rocm")) return "ROCm";
  return backend || "Unknown";
}

/** Merge split card:* sweep rows sharing (host, modelKey, backendBucket, date). */
export function mergeCardSweeps(sweeps, hostFilter = "") {
  const byKey = new Map();
  for (const s of sweeps || []) {
    if (!s || !String(s.id || "").startsWith("card:")) continue;
    if (hostFilter && s.host !== hostFilter) continue;
    const mod = normalizeModelLabel(s.model);
    const bk = backendBucket(s.backend);
    const key = `${s.host}|${mod.key}|${bk}|${s.date || ""}`;
    const cur = byKey.get(key) || {
      host: s.host,
      modelKey: mod.key,
      modelLabel: mod.label,
      note: mod.note,
      backend: bk,
      date: s.date || "",
      evidence: s.evidence || "",
      engine_detail: s.engine_detail || "",
      decode_0k: null,
      decode_8k: null,
      prefill_512: null,
      prefill_8k: null,
      prefill_32k: null,
      power_w: null,
      ids: [],
    };
    cur.ids.push(s.id);
    for (const col of ["decode_0k", "decode_8k", "prefill_512", "prefill_8k", "prefill_32k", "power_w"]) {
      if (typeof s[col] === "number" && cur[col] === null) cur[col] = s[col];
    }
    byKey.set(key, cur);
  }
  return [...byKey.values()];
}

export function buildRocmVsVulkanSpec(merged, host = "strix1") {
  const byModel = new Map();
  for (const row of merged) {
    if (!byModel.has(row.modelKey)) byModel.set(row.modelKey, { label: row.modelLabel, note: row.note });
    byModel.get(row.modelKey)[row.backend] = row;
  }
  const order = ["inkling2", "qwen38", "glm53"];
  const models = order.map((k) => byModel.get(k)).filter(Boolean);
  const decodeRows = [];
  const prefill8kRows = [];
  for (const m of models) {
    const v = m.Vulkan;
    const r = m.ROCm;
    if (v?.decode_0k && r?.decode_0k) {
      decodeRows.push({
        label: m.label,
        note: m.note,
        a: Number(v.decode_0k.toFixed(1)),
        b: Number(r.decode_0k.toFixed(1)),
        decimals: 1,
      });
    }
    if (v?.prefill_8k && r?.prefill_8k) {
      prefill8kRows.push({
        label: m.label,
        note: m.modelKey === "qwen38" ? "ROCm repeats ranged 433–650 tok/s" : "8,192-token context prompt",
        a: Math.round(v.prefill_8k),
        b: Math.round(r.prefill_8k),
        decimals: 0,
      });
    }
  }
  return {
    chartType: "grouped-bar",
    template: "GroupedCompare",
    slug: `${host}-rocm-vs-vulkan`,
    kicker: `AI Benchmark Suite · ${host} · llama-bench`,
    title: "Vulkan writes faster; prompt reading depends on context",
    subtitle: "Measured card:* sweeps on strix1 (1–2 Dec 2026, higher tokens/s is faster)",
    seriesA: { label: "Vulkan", short: "VK", color: "#8fd3ff" },
    seriesB: { label: "ROCm 10.2.0", short: "ROCm", color: "#f29a7e" },
    sections: [
      { title: "Writing / Decode Speed (0K context)", unit: "tok/s", rows: decodeRows },
      { title: "Long-Context Reading / Prefill (8K tokens)", unit: "tok/s", rows: prefill8kRows },
    ],
    footer: `Source: BenchmaXXer /catalog card:* sweeps on ${host} · Tier M measured`,
  };
}

export async function harvestData({ baseUrl = process.env.BENCHMAXXER_URL || "http://127.0.0.1:8767", project, force = false, preset = "", host = "strix1", runId = "" }) {
  if (!force && !isAiLabProject(project)) {
    return { status: "skipped", reason: `project "${project}" is not an AI/lab target (opt-in only)` };
  }
  let summary;
  try {
    summary = sanitizeSummary(await fetchJson(baseUrl, "/store/summary", 1500));
  } catch (e) {
    return { status: "skipped", reason: `BenchmaXXer unreachable at ${baseUrl}: ${e.message}` };
  }

  if (runId) {
    const telem = await fetchJson(baseUrl, `/store/telemetry?run_id=${encodeURIComponent(runId)}`, 4000);
    const pts = Array.isArray(telem) ? telem : (telem.points || telem.telemetry || []);
    return {
      status: "ok",
      summary,
      runId,
      spec: {
        chartType: "sparkline-series",
        template: "TelemetryTimeline",
        kicker: `BenchmaXXer Telemetry · ${runId}`,
        title: "Power draw & telemetry timeline",
        points: pts.map((p, i) => ({ x: i, y: Number(p.ppt_w ?? p.edge_c ?? 0) })),
        footer: `Samples: ${pts.length} points on ${pts[0]?.host || host}`,
      },
    };
  }

  const catalog = await fetchJson(baseUrl, "/catalog", 5000);
  const merged = mergeCardSweeps(catalog.sweeps, host);
  if (preset === "rocm-vs-vulkan") {
    return { status: "ok", summary, mergedSweeps: merged, spec: buildRocmVsVulkanSpec(merged, host) };
  }
  const scored = await fetchJson(baseUrl, "/store/query?offset=0", 4000);
  return {
    status: "ok",
    summary,
    mergedSweeps: merged,
    scoredRuns: sanitizeScoredRuns(scored.rows).slice(0, 25),
    vitals: await fetchJson(baseUrl, "/vitals", 4000).catch(() => null),
  };
}

export async function capturePanel({ baseUrl = process.env.BENCHMAXXER_URL || "http://127.0.0.1:8767", view = "leaderboard-sweeps", outPath, project = "aibenchmarksuite", force = false }) {
  if (!force && !isAiLabProject(project)) {
    return { status: "skipped", reason: `project "${project}" is not an AI/lab target` };
  }
  try {
    await fetchJson(baseUrl, "/store/summary", 1500);
  } catch (e) {
    return { status: "skipped", reason: `BenchmaXXer unreachable at ${baseUrl}: ${e.message}` };
  }
  const req = createRequire(import.meta.url);
  const { chromium } = req("/Users/ian/.npm-global/lib/node_modules/playwright");
  const execPath = findBrowserExecutable();
  const browser = await chromium.launch(execPath ? { executablePath: execPath } : {});
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 2 });
    const targetUrl = view === "lab-map" ? `${baseUrl}/lab-map?theme=dark` : `${baseUrl}/#leaderboard`;
    await page.goto(targetUrl, { waitUntil: "networkidle" });
    if (view === "leaderboard-sweeps") {
      await page.locator("#lbtab-sweeps").click();
      await page.waitForTimeout(450);
    } else if (view === "leaderboard-scores") {
      await page.locator("#lbtab-scores").click();
      await page.waitForTimeout(450);
    } else if (view === "breakdown") {
      await page.goto(`${baseUrl}/#breakdown`, { waitUntil: "networkidle" });
      await page.waitForTimeout(450);
    } else if (view === "showcase") {
      await page.goto(`${baseUrl}/#showcase`, { waitUntil: "networkidle" });
      await page.waitForTimeout(450);
    }
    // Scrub any /Users/... filesystem strings or private RFC1918/Tailscale IPs before shooting.
    await page.evaluate(() => {
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walk.nextNode())) {
        node.nodeValue = node.nodeValue
          .replace(/\/Users\/[A-Za-z0-9._-]+/g, "~/...")
          .replace(/\b(?:10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d+\.\d+)\b/g, "[private-ip]");
      }
    });
    const selector = view.startsWith("leaderboard")
      ? "#leaderboard"
      : view === "breakdown"
        ? "#breakdown"
        : view === "showcase"
          ? "#showcase"
          : "body";
    fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
    const loc = page.locator(selector).first();
    const box = await loc.boundingBox();
    if (box && box.height > 920 && selector !== "body") {
      await page.screenshot({
        path: path.resolve(outPath),
        clip: { x: box.x, y: box.y, width: box.width, height: 900 },
      });
    } else {
      await loc.screenshot({ path: path.resolve(outPath) });
    }
    return { status: "ok", view, outPath: path.resolve(outPath) };
  } finally {
    await browser.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  let mode = "data", project = "", preset = "", host = "strix1", runId = "", view = "leaderboard-sweeps", outPath = "", force = false;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--mode") mode = args[++i] || "data";
    else if (a === "--project") project = args[++i] || "";
    else if (a === "--preset") preset = args[++i] || "";
    else if (a === "--host") host = args[++i] || "strix1";
    else if (a === "--run-id") runId = args[++i] || "";
    else if (a === "--view") view = args[++i] || "leaderboard-sweeps";
    else if (a === "--out") outPath = args[++i] || "";
    else if (a === "--force") force = true;
    else if (a === "-h" || a === "--help") {
      console.log("usage: benchmaxxer-harvest.mjs --project <slug> --mode <data|capture> [--preset rocm-vs-vulkan] [--host strix1] [--run-id id] [--view leaderboard-sweeps|leaderboard-scores|breakdown|showcase|lab-map] [--out path] [--force]");
      process.exit(0);
    }
  }
  const result = mode === "capture"
    ? await capturePanel({ view, outPath, project, force })
    : await harvestData({ project, force, preset, host, runId });
  if (mode === "data" && outPath && result.status === "ok") {
    fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
    const payload = result.spec || result;
    fs.writeFileSync(path.resolve(outPath), JSON.stringify(payload, null, 2) + "\n");
  }
  console.log(JSON.stringify(result, null, 2));
}
