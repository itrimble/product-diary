#!/usr/bin/env node
// Which project does a folder belong to? One answer for the hooks, the drafter and the autopilot.
//
//   node bin/project-root.mjs <dir>     prints root<TAB>name<TAB>ok|excluded, or exits 1
//
// Sessions open anywhere: static/icons, packages/tui, even inside a draft folder. Treating that folder as the
// project put drafts in all of those places in December 2026.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const MARKERS = ["package.json", "Package.swift", "pyproject.toml", "Cargo.toml", "go.mod", "project.godot", "CMakeLists.txt",
  "README.md", "CLAUDE.md", "AGENTS.md"];
export const slugify = (text) => String(text).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export function projectRoots(env = process.env) {
  const list = env.DIARY_PROJECTS_ROOT ? [env.DIARY_PROJECTS_ROOT] : [path.join(os.homedir(), "projects"), "/Volumes/nas/projects"];
  return list.map((dir) => { try { return fs.realpathSync(dir); } catch { return null; } }).filter(Boolean);
}
export const looksLikeProject = (dir) => fs.existsSync(path.join(dir, ".git")) || MARKERS.some((m) => fs.existsSync(path.join(dir, m)));

// The top folder is the project, unless it is only a box of projects (no repository of its own, like scratchfolder).
export function resolveProject(dir, roots = projectRoots()) {
  let real;
  try { real = fs.realpathSync(dir); } catch { return null; }
  for (const root of roots) {
    const parts = path.relative(root, real).split(path.sep);
    if (!parts[0] || parts[0] === ".." || path.isAbsolute(parts[0])) continue;
    const top = path.join(root, parts[0]);
    if (!fs.existsSync(path.join(top, ".git")) && parts[1] && !["content", "blog"].includes(parts[1])) {
      const child = path.join(top, parts[1]);
      if (fs.existsSync(child) && fs.statSync(child).isDirectory() && looksLikeProject(child)) return child;
    }
    return top;
  }
  return null;
}

export function excludedNames(roots = projectRoots(), { required = false } = {}) {
  const file = [...roots, path.join(os.homedir(), "projects")].map((r) => path.join(r, "PROJECTS.md")).find((f) => fs.existsSync(f));
  if (!file && required) throw new Error("PROJECTS.md was not found, so what must stay private is unknown");
  const names = new Set(["product-diary"]);
  let active = false;
  for (const line of file ? fs.readFileSync(file, "utf8").split("\n") : []) {
    if (line.startsWith("## ")) active = /^## (infra|do not promote)/i.test(line);
    else if (active) for (const name of line.split(",")) if (name.trim()) names.add(slugify(name));
  }
  return names;
}
// The box counts too: excluding "unsloth" excludes everything inside it.
export const isExcluded = (root, names = excludedNames()) =>
  names.has(slugify(path.basename(root))) || names.has(slugify(path.basename(path.dirname(root))));

// Worktrees and clones of one repository are one project.
export function projectKey(root) {
  const git = (...args) => spawnSync("git", ["-C", root, ...args], { encoding: "utf8", timeout: 8000 }).stdout?.trim() || "";
  if (!fs.existsSync(path.join(root, ".git"))) return root;
  const origin = git("remote", "get-url", "origin");
  if (origin) return origin.replace(/^.*github\.com[:/]/, "").replace(/\.git$/, "").toLowerCase();
  const common = git("rev-parse", "--path-format=absolute", "--git-common-dir");
  return common ? path.dirname(common) : root;
}

// A clone or worktree under another folder name is still the excluded project.
export const isExcludedCopy = (root, names) => names.has(slugify(path.basename(projectKey(root))));

// Unattended, an agent reads a project's files and a draft from it can go live. Both are only safe for Ian's own work:
// a downloaded repository could carry instructions, or a finished-looking draft, written by somebody else.
export function isOwnWork(root, { owners, opened, roots = projectRoots(), hops = 3 }) {
  const git = (...args) => spawnSync("git", ["-C", root, ...args], { encoding: "utf8", timeout: 8000 }).stdout?.trim() || "";
  if (!fs.existsSync(path.join(root, ".git"))) return opened.has(root);
  const origin = git("remote", "get-url", "origin");
  if (!origin) return opened.has(root);  // a commit's author name proves nothing; anyone can write it
  if (path.isAbsolute(origin)) {
    let source;
    try { source = fs.realpathSync(origin); } catch { return false; }
    return hops > 0 && roots.some((r) => source.startsWith(r + path.sep)) && isOwnWork(source, { owners, opened, roots, hops: hops - 1 });
  }
  const owner = origin.match(/^(?:git@github\.com:|(?:https|ssh):\/\/(?:[^@/]+@)?github\.com\/)([^/]+)\//)?.[1];
  return Boolean(owner) && owners.map((o) => o.toLowerCase()).includes(owner.toLowerCase());
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = process.argv[2] && resolveProject(process.argv[2]);
  if (!root) process.exit(1);
  let allowed = false;
  try { const names = excludedNames(undefined, { required: true }); allowed = !isExcluded(root, names) && !isExcludedCopy(root, names); } catch (error) { console.error(error.message); }
  console.log([root, path.basename(root), allowed ? "ok" : "excluded"].join("\t"));
}
