#!/usr/bin/env node
// Print each project's lifecycle so the diary knows what is for sale.
//
//   node bin/project-lifecycle.mjs [--json]
//
// Sources, in order:
//   1. <project>/release-surfaces.toml          the project's own manifest
//   2. conductor/standards/projects/registry.toml + manifest
//   3. PROJECTS.md row, lifecycle defaulting to "live"
//
// A missing lifecycle means live: that is the long-standing state of these
// projects, and a pre-launch project has to say so explicitly.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const PROJECTS = process.env.DIARY_PROJECTS_DIR || path.join(os.homedir(), "projects");
const CONDUCTOR = process.env.DIARY_CONDUCTOR_DIR || path.join(PROJECTS, "conductor");
const LIFECYCLES = new Set(["development", "staging", "live", "archived"]);
const asJson = process.argv.includes("--json");

function readLifecycle(file) {
  let text;
  try {
    text = fs.readFileSync(file, "utf8");
  } catch {
    return null;
  }
  const match = text.match(/^\s*lifecycle\s*=\s*["']([^"']+)["']/m);
  const value = match ? match[1].toLowerCase() : "live";
  return LIFECYCLES.has(value) ? value : null;
}

function displayNames() {
  const map = new Map();
  const file = path.join(PROJECTS, "PROJECTS.md");
  if (!fs.existsSync(file)) return map;
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^\|\s*(?:nas|ext|hub)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/);
    if (m) map.set(m[1].trim(), m[2].trim());
  }
  return map;
}

// The registry is the cross-project index: one [projects."slug"] block per
// product, with its folder and manifest path.
function registryRows() {
  const rows = [];
  const file = path.join(CONDUCTOR, "standards", "projects", "registry.toml");
  if (!fs.existsSync(file)) return rows;
  const text = fs.readFileSync(file, "utf8");
  for (const block of text.split(/(?=^\[projects\.)/m)) {
    const key = block.match(/^\[projects\."([^"]+)"\]/m);
    if (!key) continue;
    const folderPath = block.match(/^path\s*=\s*"([^"]+)"/m);
    const manifest = block.match(/^manifest\s*=\s*"([^"]+)"/m);
    if (!folderPath) continue;
    const expanded = folderPath[1].replace(/^~(?=\/)/, os.homedir());
    const folder = path.basename(expanded);
    const manifestPath = manifest
      ? path.resolve(CONDUCTOR, manifest[1])
      : path.join(expanded, "release-surfaces.toml");
    rows.push({ folder, display: key[1], manifest: manifestPath });
  }
  return rows;
}

const names = displayNames();
const rows = new Map();
for (const row of registryRows()) rows.set(row.folder, row);

// A project's own manifest wins over the central registry.
const result = [];
for (const entry of fs.readdirSync(PROJECTS, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
  const folder = entry.name;
  if (folder === "conductor") continue;
  const local = path.join(PROJECTS, folder, "release-surfaces.toml");
  const registered = rows.get(folder);
  let lifecycle = null;
  let source = "";
  if (fs.existsSync(local)) {
    lifecycle = readLifecycle(local);
    source = path.relative(PROJECTS, local);
  }
  if (lifecycle === null && registered) {
    lifecycle = readLifecycle(registered.manifest);
    source = path.relative(PROJECTS, registered.manifest);
  }
  const name = names.get(folder) || registered?.display || folder;
  result.push({
    folder,
    name,
    lifecycle: lifecycle || "live",
    source: lifecycle ? source : "",
  });
}

result.sort((a, b) => a.folder.localeCompare(b.folder));
if (asJson) {
  console.log(JSON.stringify(result, null, 2));
} else {
  for (const row of result) {
    console.log(`${row.folder}\t${row.name}\t${row.lifecycle}\t${row.source}`);
  }
}
