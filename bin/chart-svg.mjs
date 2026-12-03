#!/usr/bin/env node
/**
 * Generate static, theme-safe SVG charts and diagrams from a JSON facts spec.
 * Zero third-party CDNs, zero <script>, zero event handlers.
 *
 * Usage:
 *   node bin/chart-svg.mjs --spec facts.json --out chart.svg [--png chart.png] [--width 960]
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const PALETTE = {
  canvas: "#101215",
  surface: "#181b20",
  surfaceAlt: "#22262d",
  ink: "#eceef2",
  muted: "#a3acba",
  line: "#2a2f37",
  primary: "#8fd3ff",
  secondary: "#f29a7e",
  good: "#7ee2b8",
  warn: "#f6c96e",
};

const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function fmtNum(v, decimals) {
  if (v === null || v === undefined || Number.isNaN(Number(v))) return "—";
  const n = Number(v);
  if (typeof decimals === "number") return n.toFixed(decimals);
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

function deltaText(a, b) {
  if (!(a > 0) || !(b > 0)) return "";
  const pct = ((a - b) / b) * 100;
  const sign = pct >= 0 ? "+" : "";
  return `${sign}${pct.toFixed(0)}%`;
}

function renderGroupedBar(spec, width) {
  const sections = Array.isArray(spec.sections) && spec.sections.length
    ? spec.sections
    : [{ title: spec.sectionTitle || "", unit: spec.unit || "", rows: spec.rows || [] }];
  const seriesA = spec.seriesA || { label: "Series A", color: PALETTE.primary };
  const seriesB = spec.seriesB || { label: "Series B", color: PALETTE.secondary };
  const padX = 28;
  const headerH = spec.subtitle ? 104 : 84;
  const legendH = 32;
  const footerH = spec.footer ? 42 : 18;
  const rowH = 58;
  const secHeadH = 34;

  let totalH = headerH + legendH + 14;
  for (const s of sections) {
    if (s.title) totalH += secHeadH;
    totalH += (s.rows?.length || 0) * rowH + 14;
  }
  totalH += footerH;

  const out = [];
  out.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${totalH}" width="${width}" height="${totalH}" role="img" aria-labelledby="chart-title chart-desc">`,
    `<title id="chart-title">${esc(spec.title || "Measured comparison")}</title>`,
    `<desc id="chart-desc">${esc(spec.subtitle || spec.footer || "Static benchmark comparison chart")}</desc>`,
    `<rect width="${width}" height="${totalH}" rx="14" fill="${PALETTE.canvas}" stroke="${PALETTE.line}"/>`,
  );

  // Header
  if (spec.kicker) {
    out.push(`<text x="${padX}" y="30" fill="${PALETTE.primary}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12" font-weight="700" letter-spacing="1.4">${esc(spec.kicker.toUpperCase())}</text>`);
  }
  out.push(`<text x="${padX}" y="58" fill="${PALETTE.ink}" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800">${esc(spec.title || "")}</text>`);
  if (spec.subtitle) {
    out.push(`<text x="${padX}" y="82" fill="${PALETTE.muted}" font-family="system-ui, -apple-system, sans-serif" font-size="14">${esc(spec.subtitle)}</text>`);
  }

  // Legend
  const ly = headerH + 6;
  out.push(
    `<rect x="${padX}" y="${ly}" width="14" height="14" rx="3" fill="${seriesA.color || PALETTE.primary}"/>`,
    `<text x="${padX + 22}" y="${ly + 12}" fill="${PALETTE.ink}" font-family="system-ui, sans-serif" font-size="13" font-weight="600">${esc(seriesA.label)}</text>`,
    `<rect x="${padX + 185}" y="${ly}" width="14" height="14" rx="3" fill="${seriesB.color || PALETTE.secondary}"/>`,
    `<text x="${padX + 207}" y="${ly + 12}" fill="${PALETTE.ink}" font-family="system-ui, sans-serif" font-size="13" font-weight="600">${esc(seriesB.label)}</text>`,
    `<line x1="${padX}" y1="${ly + 26}" x2="${width - padX}" y2="${ly + 26}" stroke="${PALETTE.line}" stroke-width="1"/>`,
  );

  const labelW = 195;
  const rightValueW = 225;
  const trackX = padX + labelW;
  const trackW = Math.max(180, width - trackX - padX - rightValueW);
  let y = headerH + legendH + 14;

  for (const sec of sections) {
    if (sec.title) {
      out.push(
        `<text x="${padX}" y="${y + 20}" fill="${PALETTE.ink}" font-family="system-ui, sans-serif" font-size="15" font-weight="700">${esc(sec.title)}</text>`,
        `<text x="${width - padX}" y="${y + 20}" text-anchor="end" fill="${PALETTE.muted}" font-family="ui-monospace, Menlo, monospace" font-size="12">${esc(sec.unit || spec.unit || "")}</text>`,
      );
      y += secHeadH;
    }
    const rows = sec.rows || [];
    const maxVal = Math.max(
      1,
      Number(sec.max) || 0,
      ...rows.flatMap((r) => [Number(r.a) || 0, Number(r.b) || 0, Number(r.bRange?.[1]) || 0, Number(r.aRange?.[1]) || 0]),
    );

    for (const r of rows) {
      const cardY = y;
      out.push(`<rect x="${padX}" y="${cardY}" width="${width - padX * 2}" height="${rowH - 8}" rx="8" fill="${PALETTE.surface}" stroke="${PALETTE.line}"/>`);
      out.push(`<text x="${padX + 12}" y="${cardY + 23}" fill="${PALETTE.ink}" font-family="system-ui, sans-serif" font-size="14" font-weight="700">${esc(r.label)}</text>`);
      if (r.note) {
        out.push(`<text x="${padX + 12}" y="${cardY + 40}" fill="${PALETTE.muted}" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(r.note)}</text>`);
      }

      const drawBar = (val, range, color, offsetY, tag) => {
        const w = Math.max(2, Math.round((Math.max(0, Number(val) || 0) / maxVal) * trackW));
        out.push(`<rect x="${trackX}" y="${cardY + offsetY}" width="${trackW}" height="12" rx="6" fill="${PALETTE.surfaceAlt}"/>`);
        out.push(`<rect x="${trackX}" y="${cardY + offsetY}" width="${w}" height="12" rx="6" fill="${color}"/>`);
        if (Array.isArray(range) && range.length === 2) {
          const x1 = trackX + Math.round((Math.max(0, Number(range[0])) / maxVal) * trackW);
          const x2 = trackX + Math.round((Math.max(0, Number(range[1])) / maxVal) * trackW);
          out.push(
            `<line x1="${x1}" y1="${cardY + offsetY + 6}" x2="${x2}" y2="${cardY + offsetY + 6}" stroke="${PALETTE.warn}" stroke-width="2.5"/>`,
            `<line x1="${x1}" y1="${cardY + offsetY + 1}" x2="${x1}" y2="${cardY + offsetY + 11}" stroke="${PALETTE.warn}" stroke-width="2"/>`,
            `<line x1="${x2}" y1="${cardY + offsetY + 1}" x2="${x2}" y2="${cardY + offsetY + 11}" stroke="${PALETTE.warn}" stroke-width="2"/>`,
          );
        }
        const label = range ? `${fmtNum(val, r.decimals)} (${range[0]}–${range[1]})` : fmtNum(val, r.decimals);
        out.push(`<text x="${trackX + trackW + 12}" y="${cardY + offsetY + 10}" fill="${PALETTE.ink}" font-family="ui-monospace, Menlo, monospace" font-size="12" font-weight="700">${esc(tag)} ${esc(label)}</text>`);
      };

      drawBar(r.a, r.aRange, seriesA.color || PALETTE.primary, 10, seriesA.short || "A");
      drawBar(r.b, r.bRange, seriesB.color || PALETTE.secondary, 29, seriesB.short || "B");

      const d = r.delta || deltaText(Number(r.a), Number(r.b));
      if (d) {
        const good = d.startsWith("+") ? (r.higherIsBetter !== false) : (r.higherIsBetter === false);
        const pillColor = good ? PALETTE.good : PALETTE.secondary;
        out.push(
          `<rect x="${width - padX - 66}" y="${cardY + 14}" width="56" height="22" rx="11" fill="${PALETTE.surfaceAlt}" stroke="${pillColor}"/>`,
          `<text x="${width - padX - 38}" y="${cardY + 29}" text-anchor="middle" fill="${pillColor}" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700">${esc(d)}</text>`,
        );
      }

      y += rowH;
    }
    y += 14;
  }

  if (spec.footer) {
    out.push(
      `<line x1="${padX}" y1="${totalH - footerH + 4}" x2="${width - padX}" y2="${totalH - footerH + 4}" stroke="${PALETTE.line}"/>`,
      `<text x="${padX}" y="${totalH - 15}" fill="${PALETTE.muted}" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(spec.footer)}</text>`,
    );
  }
  out.push("</svg>");
  return out.join("\n");
}

function renderDumbbell(spec, width) {
  const rows = spec.rows || [];
  const padX = 28;
  const headerH = spec.subtitle ? 98 : 80;
  const rowH = 56;
  const footerH = spec.footer ? 42 : 18;
  const totalH = headerH + Math.max(1, rows.length) * rowH + footerH + 16;
  const trackX = padX + 210;
  const trackW = Math.max(200, width - trackX - padX - 165);
  const maxVal = Math.max(1, Number(spec.max) || 0, ...rows.flatMap((r) => [Number(r.before) || 0, Number(r.after) || 0]));

  const out = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${totalH}" width="${width}" height="${totalH}" role="img" aria-labelledby="chart-title chart-desc">`,
    `<title id="chart-title">${esc(spec.title || "Before and after change")}</title>`,
    `<desc id="chart-desc">${esc(spec.subtitle || spec.footer || "Static dumbbell comparison chart")}</desc>`,
    `<rect width="${width}" height="${totalH}" rx="14" fill="${PALETTE.canvas}" stroke="${PALETTE.line}"/>`,
    `<text x="${padX}" y="30" fill="${PALETTE.primary}" font-family="ui-monospace, Menlo, monospace" font-size="12" font-weight="700" letter-spacing="1.4">${esc((spec.kicker || "BEFORE vs AFTER").toUpperCase())}</text>`,
    `<text x="${padX}" y="58" fill="${PALETTE.ink}" font-family="system-ui, sans-serif" font-size="22" font-weight="800">${esc(spec.title || "")}</text>`,
  ];
  if (spec.subtitle) {
    out.push(`<text x="${padX}" y="80" fill="${PALETTE.muted}" font-family="system-ui, sans-serif" font-size="14">${esc(spec.subtitle)}</text>`);
  }

  let y = headerH + 8;
  for (const r of rows) {
    const x1 = trackX + Math.round((Math.max(0, Number(r.before) || 0) / maxVal) * trackW);
    const x2 = trackX + Math.round((Math.max(0, Number(r.after) || 0) / maxVal) * trackW);
    out.push(
      `<rect x="${padX}" y="${y}" width="${width - padX * 2}" height="${rowH - 8}" rx="8" fill="${PALETTE.surface}" stroke="${PALETTE.line}"/>`,
      `<text x="${padX + 12}" y="${y + 29}" fill="${PALETTE.ink}" font-family="system-ui, sans-serif" font-size="14" font-weight="700">${esc(r.label)}</text>`,
      `<line x1="${trackX}" y1="${y + 24}" x2="${trackX + trackW}" y2="${y + 24}" stroke="${PALETTE.surfaceAlt}" stroke-width="6" stroke-linecap="round"/>`,
      `<line x1="${x1}" y1="${y + 24}" x2="${x2}" y2="${y + 24}" stroke="${PALETTE.primary}" stroke-width="4"/>`,
      `<circle cx="${x1}" cy="${y + 24}" r="6" fill="${PALETTE.secondary}"/>`,
      `<circle cx="${x2}" cy="${y + 24}" r="7" fill="${PALETTE.good}"/>`,
      `<text x="${width - padX - 12}" y="${y + 28}" text-anchor="end" fill="${PALETTE.ink}" font-family="ui-monospace, Menlo, monospace" font-size="12" font-weight="700">${esc(fmtNum(r.before, r.decimals))} -> ${esc(fmtNum(r.after, r.decimals))} ${esc(r.unit || spec.unit || "")}</text>`,
    );
    y += rowH;
  }
  if (spec.footer) {
    out.push(
      `<line x1="${padX}" y1="${totalH - footerH + 4}" x2="${width - padX}" y2="${totalH - footerH + 4}" stroke="${PALETTE.line}"/>`,
      `<text x="${padX}" y="${totalH - 15}" fill="${PALETTE.muted}" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(spec.footer)}</text>`,
    );
  }
  out.push("</svg>");
  return out.join("\n");
}

function renderSparkline(spec, width) {
  const points = (spec.points || []).map((p, i) => ({
    x: Number(p.x ?? i),
    y: Number(p.y ?? p.value ?? 0),
    label: p.label || "",
  }));
  const height = spec.height || 360;
  const padL = 62;
  const padR = 28;
  const padT = 88;
  const padB = spec.footer ? 66 : 44;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const ys = points.map((p) => p.y);
  const minY = spec.minY !== undefined ? Number(spec.minY) : Math.min(...ys, 0);
  const maxY = spec.maxY !== undefined ? Number(spec.maxY) : Math.max(...ys, minY + 1);
  const spanY = maxY - minY || 1;
  const minX = points.length ? points[0].x : 0;
  const maxX = points.length > 1 ? points[points.length - 1].x : minX + 1;
  const spanX = maxX - minX || 1;

  const coords = points.map((p) => {
    const px = padL + ((p.x - minX) / spanX) * plotW;
    const py = padT + plotH - ((p.y - minY) / spanY) * plotH;
    return [px, py, p];
  });
  const poly = coords.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ");

  const out = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="chart-title chart-desc">`,
    `<title id="chart-title">${esc(spec.title || "Telemetry series")}</title>`,
    `<desc id="chart-desc">${esc(spec.subtitle || spec.footer || "Static telemetry trend chart")}</desc>`,
    `<rect width="${width}" height="${height}" rx="14" fill="${PALETTE.canvas}" stroke="${PALETTE.line}"/>`,
    `<text x="28" y="30" fill="${PALETTE.primary}" font-family="ui-monospace, Menlo, monospace" font-size="12" font-weight="700" letter-spacing="1.4">${esc((spec.kicker || "TELEMETRY").toUpperCase())}</text>`,
    `<text x="28" y="58" fill="${PALETTE.ink}" font-family="system-ui, sans-serif" font-size="22" font-weight="800">${esc(spec.title || "")}</text>`,
    `<rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" rx="8" fill="${PALETTE.surface}" stroke="${PALETTE.line}"/>`,
  ];

  for (const frac of [0, 0.5, 1]) {
    const gy = padT + plotH * (1 - frac);
    const val = minY + spanY * frac;
    out.push(
      `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${padL + plotW}" y2="${gy.toFixed(1)}" stroke="${PALETTE.line}" stroke-dasharray="4 4"/>`,
      `<text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" fill="${PALETTE.muted}" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(fmtNum(val, 1))}</text>`,
    );
  }
  if (poly) {
    out.push(`<polyline fill="none" stroke="${PALETTE.primary}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="${poly}"/>`);
  }
  for (const [px, py, p] of coords) {
    if (p.label) {
      out.push(
        `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="${PALETTE.secondary}"/>`,
        `<text x="${px.toFixed(1)}" y="${(py - 10).toFixed(1)}" text-anchor="middle" fill="${PALETTE.ink}" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(p.label)}</text>`,
      );
    }
  }
  if (spec.footer) {
    out.push(`<text x="28" y="${height - 16}" fill="${PALETTE.muted}" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(spec.footer)}</text>`);
  }
  out.push("</svg>");
  return out.join("\n");
}

function renderFlowDiagram(spec, width) {
  const nodes = spec.nodes || [];
  const edges = spec.edges || [];
  const cols = Math.max(1, nodes.length);
  const height = spec.height || 260;
  const padX = 28;
  const gap = 28;
  const boxW = Math.floor((width - padX * 2 - gap * Math.max(0, cols - 1)) / cols);
  const boxH = 88;
  const boxY = 100;
  const positions = new Map();

  const out = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="chart-title chart-desc">`,
    `<title id="chart-title">${esc(spec.title || "System flow diagram")}</title>`,
    `<desc id="chart-desc">${esc(spec.subtitle || spec.footer || "Static pipeline architecture diagram")}</desc>`,
    `<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="${PALETTE.primary}"/></marker></defs>`,
    `<rect width="${width}" height="${height}" rx="14" fill="${PALETTE.canvas}" stroke="${PALETTE.line}"/>`,
    `<text x="${padX}" y="30" fill="${PALETTE.primary}" font-family="ui-monospace, Menlo, monospace" font-size="12" font-weight="700" letter-spacing="1.4">${esc((spec.kicker || "ARCHITECTURE").toUpperCase())}</text>`,
    `<text x="${padX}" y="58" fill="${PALETTE.ink}" font-family="system-ui, sans-serif" font-size="22" font-weight="800">${esc(spec.title || "")}</text>`,
  ];

  nodes.forEach((n, i) => {
    const x = padX + i * (boxW + gap);
    positions.set(n.id, { x, y: boxY, w: boxW, h: boxH });
    out.push(
      `<rect x="${x}" y="${boxY}" width="${boxW}" height="${boxH}" rx="10" fill="${PALETTE.surface}" stroke="${n.accent ? PALETTE.secondary : PALETTE.line}" stroke-width="1.5"/>`,
      `<text x="${x + boxW / 2}" y="${boxY + 38}" text-anchor="middle" fill="${PALETTE.ink}" font-family="system-ui, sans-serif" font-size="14" font-weight="700">${esc(n.label)}</text>`,
      `<text x="${x + boxW / 2}" y="${boxY + 60}" text-anchor="middle" fill="${PALETTE.muted}" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(n.sub || "")}</text>`,
    );
  });

  for (const e of edges) {
    const from = positions.get(e.from);
    const to = positions.get(e.to);
    if (!from || !to) continue;
    const x1 = from.x + from.w;
    const x2 = to.x - 2;
    const y = from.y + from.h / 2;
    out.push(`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${PALETTE.primary}" stroke-width="2" marker-end="url(#arrow)"/>`);
    if (e.label) {
      out.push(`<text x="${(x1 + x2) / 2}" y="${y - 10}" text-anchor="middle" fill="${PALETTE.muted}" font-family="ui-monospace, Menlo, monospace" font-size="10">${esc(e.label)}</text>`);
    }
  }
  if (spec.footer) {
    out.push(`<text x="${padX}" y="${height - 16}" fill="${PALETTE.muted}" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(spec.footer)}</text>`);
  }
  out.push("</svg>");
  return out.join("\n");
}

export function generateChartSvg(spec, width = 960) {
  const kind = spec.chartType || spec.type || "grouped-bar";
  if (kind === "grouped-bar") return renderGroupedBar(spec, width);
  if (kind === "delta-dumbbell") return renderDumbbell(spec, width);
  if (kind === "sparkline-series") return renderSparkline(spec, width);
  if (kind === "flow-diagram") return renderFlowDiagram(spec, width);
  throw new Error(`Unsupported chartType: ${kind}`);
}

export function findBrowserExecutable() {
  const candidates = [
    process.env.REMOTION_BROWSER_EXECUTABLE,
    path.join(process.cwd(), "remotion/node_modules/.remotion/chrome-headless-shell/mac-arm64/chrome-headless-shell-mac-arm64/chrome-headless-shell"),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/chromium",
    "/usr/bin/google-chrome",
  ].filter(Boolean);
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return "";
}

function loadPlaywrightChromium() {
  const req = createRequire(import.meta.url);
  const candidates = [
    "playwright",
    "playwright-core",
    path.join(os.homedir(), ".npm-global/lib/node_modules/playwright"),
  ];
  for (const mod of candidates) {
    try {
      const pw = req(mod);
      if (pw?.chromium) return pw.chromium;
    } catch {
      // Try next candidate
    }
  }
  throw new Error("Playwright not installed; cannot rasterize SVG to PNG");
}

export async function renderSvgToPng(svgContent, pngPath, width = 1200) {
  const chromium = loadPlaywrightChromium();
  const execPath = findBrowserExecutable();
  const browser = await chromium.launch(execPath ? { executablePath: execPath } : {});
  try {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2 });
    await page.setContent(`<!doctype html><html><body style="margin:0;background:#101215;display:inline-block;">${svgContent}</body></html>`);
    const box = await page.locator("svg").first();
    fs.mkdirSync(path.dirname(pngPath), { recursive: true });
    await box.screenshot({ path: pngPath });
  } finally {
    await browser.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  let specPath = "";
  let outPath = "";
  let pngPath = "";
  let width = 960;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--spec") specPath = args[++i] || "";
    else if (args[i] === "--out") outPath = args[++i] || "";
    else if (args[i] === "--png") pngPath = args[++i] || "";
    else if (args[i] === "--width") width = Number(args[++i] || 960);
    else if (args[i] === "-h" || args[i] === "--help") {
      console.log("usage: chart-svg.mjs --spec <facts.json> --out <chart.svg> [--png <chart.png>] [--width 960]");
      process.exit(0);
    }
  }
  if (!specPath || !outPath) {
    console.error("error: --spec and --out are required");
    process.exit(2);
  }
  const spec = JSON.parse(fs.readFileSync(path.resolve(specPath), "utf8"));
  const svg = generateChartSvg(spec, width);
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  fs.writeFileSync(path.resolve(outPath), svg + "\n");
  console.log(`Wrote ${outPath}`);
  if (pngPath) {
    await renderSvgToPng(svg, path.resolve(pngPath), width);
    console.log(`Wrote ${pngPath}`);
  }
}
