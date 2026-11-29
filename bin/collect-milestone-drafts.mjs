#!/usr/bin/env node
// Inventory candidate drafts only. This does not approve or publish them.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const [date, projects, survey, output, sourceReceipt] = process.argv.slice(2);
if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "") || !projects || !survey || !output) {
  console.error("usage: collect-milestone-drafts.mjs YYYY-MM-DD PROJECTS SURVEY OUTPUT");
  process.exit(2);
}
const results = [];
const warnings = [];
const root = fs.realpathSync(projects);
const rows = fs.readFileSync(survey, "utf8").split("\n").filter(Boolean);
for (const row of rows) {
  const [name, ...counters] = row.split("\t");
  if (!name || name === "." || name === ".." || name.includes("/") || name.startsWith(".")) continue;
  if (counters.some(c => c.startsWith("error:"))) warnings.push({ project: name, reason: "survey error; discovery deferred" });
  if (!counters.some(c => /^(commits|dirty|mtime|files):[1-9]\d*$/.test(c))) continue;
  const project = path.join(root, name);
  try {
    if (!fs.lstatSync(project).isDirectory() || fs.lstatSync(project).isSymbolicLink()) continue;
    for (const base of ["content/blog", "blog"]) {
      const parts = base.split("/");
      let folder = project;
      let valid = true;
      for (const part of parts) {
        folder = path.join(folder, part);
        try { if (!fs.lstatSync(folder).isDirectory() || fs.lstatSync(folder).isSymbolicLink()) valid = false; }
        catch (e) { if (e.code !== "ENOENT") throw e; valid = false; }
        if (!valid) break;
      }
      if (!valid) continue;
      for (const item of fs.readdirSync(folder, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        if (!item.isDirectory() || item.isSymbolicLink() || !item.name.startsWith(`${date}-`)) continue;
        const file = path.join(folder, item.name, "post.md");
        try {
          const stat = fs.lstatSync(file);
          if (!stat.isFile() || stat.isSymbolicLink()) continue;
          const data = fs.readFileSync(file);
          results.push({ project: name, path: file, sha256: crypto.createHash("sha256").update(data).digest("hex"), status: "discovered" });
        } catch (e) { if (e.code !== "ENOENT") throw e; }
      }
    }
  } catch (e) { if (e.code !== "ENOENT") throw e; }
}
if (sourceReceipt) {
  const source = JSON.parse(fs.readFileSync(sourceReceipt, "utf8"));
  if (source.date !== date || !source.source_host || !Array.isArray(source.roots) || source.roots.length !== 1)
    throw new Error("invalid source inventory");
  const sourceRoot = source.roots[0].root;
  for (const project of source.roots[0].projects) {
    const relative = path.relative(sourceRoot, project.path);
    if (!relative || relative === ".." || relative.startsWith(`..${path.sep}`)) throw new Error("source path outside root");
    const name = relative.split(path.sep)[0];
    if (project.error || project.status_error) warnings.push({ project: name, source: source.source_host, reason: "source checkout unreadable" });
    for (const draft of project.drafts || []) {
      const draftRelative = path.relative(project.path, draft.path || "");
      if (!draftRelative || draftRelative === ".." || draftRelative.startsWith(`..${path.sep}`)) throw new Error("source draft outside project");
      if (draft.error || !/^[a-f0-9]{64}$/.test(draft.sha256 || "")) {
        warnings.push({ project: name, source: source.source_host, reason: "source draft unreadable" });
        continue;
      }
      results.push({ project: name, source: source.source_host, path: draft.path, sha256: draft.sha256, status: "discovered" });
    }
  }
  if (source.partial) warnings.push({ source: source.source_host, reason: "source coverage incomplete; do not claim a complete quiet day" });
}
fs.mkdirSync(path.dirname(output), { recursive: true });
const temp = `${output}.${process.pid}.tmp`;
try {
  fs.writeFileSync(temp, JSON.stringify({ date, candidates: results, warnings }, null, 2) + "\n", { mode: 0o600, flag: "wx" });
  fs.renameSync(temp, output);
} catch (e) {
  try { fs.unlinkSync(temp); } catch {}
  throw e;
}
console.log(`milestone drafts: ${results.length} discovered, ${warnings.length} survey errors; inventory is not approval`);
