import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repo = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const day = "2026-12-02";

function fixture(t, lifecycle, body, tail = '') {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "diary-lifecycle-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "posts", day, "assets"), { recursive: true });
  fs.writeFileSync(path.join(root, "categories.json"), fs.readFileSync(path.join(repo, "categories.json")));
  fs.writeFileSync(path.join(root, "tags.json"), fs.readFileSync(path.join(repo, "tags.json")));
  fs.writeFileSync(path.join(root, "posts", day, "index.md"), "Alpha shipped a new camp scene today.\n");
  const pad = "I updated this Mac utility on my laptop so build checks catch broken links before deployment. ".repeat(3);
  fs.writeFileSync(
    path.join(root, "posts", day, "alpha.md"),
    `---\nproject: Alpha\ntitle: Alpha Adds a Roadside Camp Scene to the Build\nsummary: I added a roadside camp scene to Alpha so the first night on the road has a place to stop.\nlifecycle: ${lifecycle}\n---\n${body}\n\nA second paragraph with 2 concrete timings and a clean run. ${pad} ${tail}\n`,
  );
  return () => spawnSync(process.execPath, [path.join(repo, "bin/validate-entries.mjs"), day], {
    encoding: "utf8",
    env: { ...process.env, DIARY_NO_SURVEY: "1", DIARY_ROOT: root },
  });
}

test("a development entry that says the product is not available passes", t => {
  const run = fixture(
    t,
    "development",
    "I added a roadside camp scene to Alpha. The game is not yet available, and the scene is a first look at where the family sleeps.",
  );
  const result = run();
  assert.equal(result.status, 0, result.stdout + result.stderr);
});

test("a development entry must not link a live store", t => {
  const run = fixture(
    t,
    "development",
    "I added a roadside camp scene to Alpha. The game is not yet available. Wishlist it at https://gumroad.com/l/alpha today.",
  );
  const result = run();
  assert.notEqual(result.status, 0);
  assert.match(result.stdout, /must not link a live store/);
});

test("a development entry must say the product is not available", t => {
  const run = fixture(
    t,
    "development",
    "I added a roadside camp scene to Alpha, and the camp now has a working fire, a sleeping bag, and a place to cook.",
  );
  const result = run();
  assert.notEqual(result.status, 0);
  assert.match(result.stdout, /must say the product is not yet available/);
});

test("a live entry may link the store", t => {
  const run = fixture(
    t,
    "live",
    "I added a roadside camp scene to Alpha. It is out now, and the camp has a working fire, a sleeping bag, and a place to cook.",
    "You can buy it at https://gumroad.com/l/alpha today.",
  );
  const result = run();
  assert.equal(result.status, 0, result.stdout + result.stderr);
});
