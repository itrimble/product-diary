#!/usr/bin/env node
// List a day's new projects in categories.json and tags.json before the day is published.
//
//   node bin/list-new-projects.mjs YYYY-MM-DD
//
// The required check rejects a project with no category and an entry with no topic, so the first entry
// about any new project used to fail overnight and wait for someone to list it by hand (9, 10 and 17
// December 2026). This files it under the category the build already fell back to and, only when no topic
// matched, the default topic. Prints one line per project it listed, for the phone alert.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const date = process.argv[2] || "";
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  console.error("usage: list-new-projects.mjs YYYY-MM-DD");
  process.exit(2);
}

// Ask the real build what it resolved, so the matching rules live in one place.
function entries() {
  const built = spawnSync(process.execPath, [path.join(root, "build.mjs")], { cwd: root, encoding: "utf8" });
  if (built.status !== 0) {
    console.error(built.stderr || built.stdout || "build.mjs failed");
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(path.join(root, "dist/search.json"), "utf8")).filter((e) => e.d === date);
}
const file = (name) => path.join(root, name);
const read = (name) => JSON.parse(fs.readFileSync(file(name), "utf8"));
const write = (name, data) => fs.writeFileSync(file(name), JSON.stringify(data, null, 2) + "\n");

const categories = read("categories.json");
const tags = read("tags.json");
const fallback = tags.tags.find((t) => t.slug === tags.default);
const listed = new Map();
const note = (project, text) => listed.set(project, [...(listed.get(project) || []), text]);

for (const entry of entries()) {
  if (!Object.hasOwn(categories.projects, entry.p)) {
    const slug = categories.categories.find((c) => c.name === entry.c)?.slug || categories.default;
    categories.projects[entry.p] = slug;
    note(entry.p, `category ${slug}`);
  }
  if (!entry.g.length && fallback && !(fallback.projects ||= []).includes(entry.p)) {
    fallback.projects.push(entry.p);
    note(entry.p, `topic ${fallback.slug}`);
  }
}

if (listed.size) {
  write("categories.json", categories);
  write("tags.json", tags);
  for (const [project, parts] of listed) console.log(`${project}: ${parts.join(", ")}`);
}
