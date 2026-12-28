import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DAY = '2026-12-02';
const EARLIER = '2026-11-30';

const LEAD = "Alpha now checks every internal link before a build finishes, so a broken page can't reach the site. I ran it across four projects this afternoon and it caught two dead links that had been live for weeks.";
const SECOND = 'The check runs as part of the normal build, and it stops the build when a link points at a page that does not exist. That saved me from publishing a dead download page tonight.';
const THIRD = 'I also added a small report that lists every link it checked, which made it obvious that one of my older posts pointed at a folder I had renamed in October.';
const TITLE = 'Alpha Build Checks Now Catch Broken Links Early';
const SUMMARY = 'Alpha now verifies every internal link before a build finishes, so broken pages never reach the site.';
const STORY_TITLE = 'Alpha Build Checks Catch Two Dead Links Before Release';
const STORY_SUMMARY = 'The new link check stopped a release twice this week, and this story covers what changed in the build pipeline and what still needs work.';
const ASSETS = ['alpha-link-report.png', 'beta-verification-output.png', 'gamma-link-checker.png'];
const FILLER = "The report didn't stop at the first failure. It listed every link it checked, grouped by project, and marked the ones that pointed at pages which no longer exist. I read the list twice before deciding what to fix first, and the two dead links turned out to share a folder I had renamed in October. Fixing the folder name fixed both, and the next build passed without a single warning. I also kept the report in the build log so I can see next week whether the same folders break again, which is the part I care about most.";
const CAPTIONS = [
  ['![Alpha link report window on my Mac](alpha-link-report.png)', '*Alpha link report captured on 2 December 2026.*'],
  ['![Beta verification output on my Mac laptop](beta-verification-output.png)', '*Beta verification output captured on 2 December 2026.*'],
  ['![Gamma link checker window on my Mac](gamma-link-checker.png)', '*Gamma link checker captured on 2 December 2026.*'],
];

function bodyFor(project) {
  return [LEAD, SECOND, THIRD].map((p) => p.replace(/Alpha/g, project)).join('\n\n');
}

function entryFile({ project = 'Alpha', title = TITLE, summary = SUMMARY, extra = [], body, omit = [] } = {}) {
  const lines = ['---'];
  if (!omit.includes('project')) lines.push('project: ' + project);
  if (!omit.includes('title')) lines.push('title: ' + title);
  if (!omit.includes('summary')) lines.push('summary: ' + summary);
  lines.push(...extra, '---');
  return lines.join('\n') + '\n' + (body ?? bodyFor(project)) + '\n';
}

function makeRoot(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'diary-quality-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'posts', DAY, 'assets'), { recursive: true });
  fs.mkdirSync(path.join(root, 'posts', EARLIER), { recursive: true });
  fs.copyFileSync(path.join(repo, 'categories.json'), path.join(root, 'categories.json'));
  fs.copyFileSync(path.join(repo, 'tags.json'), path.join(root, 'tags.json'));
  fs.writeFileSync(path.join(root, 'posts', DAY, 'index.md'), 'Alpha and Beta both moved today, and the story ties them together.\n');
  for (const asset of ASSETS) fs.writeFileSync(path.join(root, 'posts', DAY, 'assets', asset), 'png');
  for (const slug of ['alpha', 'beta', 'gamma']) {
    fs.writeFileSync(path.join(root, 'posts', EARLIER, slug + '.md'), '---\nproject: Alpha\n---\nEarlier entry.\n');
  }
  return root;
}

function run(root) {
  return spawnSync(process.execPath, [path.join(repo, 'bin/validate-entries.mjs'), DAY], {
    encoding: 'utf8',
    env: { ...process.env, DIARY_NO_SURVEY: '1', DIARY_ROOT: root },
  });
}

function expectFail(root, pattern, label) {
  const res = run(root);
  assert.notEqual(res.status, 0, label + ' should have failed');
  assert.match(res.stdout, pattern, label + ' -> ' + res.stdout);
}

function seedEntries(root) {
  for (const [slug, project] of [['alpha', 'Alpha'], ['beta', 'Beta'], ['gamma', 'Gamma']]) {
    fs.writeFileSync(
      path.join(root, 'posts', DAY, slug + '.md'),
      entryFile({ project, title: project + ' Build Checks Now Catch Broken Links Early' }),
    );
  }
}

function storyBody(o = {}) {
  const lead = o.lead ?? LEAD;
  const headings = o.headings ?? ['## Alpha link report', '## Beta build timing', '## Gamma link checker'];
  const images = o.images ?? CAPTIONS;
  const links = o.links ?? ['/alpha/' + DAY + '/', '/beta/' + DAY + '/', '/gamma/' + DAY + '/'];
  const filler = Array.from({ length: o.fillerCount ?? 8 }, () => FILLER);
  const parts = [lead];
  const sections = Math.max(headings.length, images.length);
  for (let i = 0; i < sections; i += 1) {
    if (headings[i]) parts.push(headings[i]);
    parts.push(i === 0 ? SECOND : filler[i - 1] ?? FILLER);
    if (links[i]) parts.push('[' + links[i].split('/')[1] + '](' + links[i] + ') ran the same check today.');
    if (images[i]) parts.push(images[i][0], images[i][1]);
  }
  parts.push(...filler.slice(sections));
  return parts.join('\n\n');
}

function storyFile(o = {}) {
  const sources = o.sources ?? ['- [Alpha notes](https://example.com/alpha)', '- [Beta notes](https://example.com/beta)'];
  const body = (o.body ?? storyBody(o)) + (sources ? '\n\n## Sources\n\n' + sources.join('\n') : '');
  return entryFile({
    project: 'Daily Story',
    title: o.title ?? STORY_TITLE,
    summary: o.summary ?? STORY_SUMMARY,
    extra: o.extra ?? ['format: longform'],
    body,
  });
}

function longformFile({ body, sources } = {}) {
  const src = sources === undefined ? ['- [Alpha notes](https://example.com/alpha)', '- [Beta notes](https://example.com/beta)'] : sources;
  const full = body + (src ? '\n\n## Sources\n\n' + src.join('\n') : '');
  return entryFile({ extra: ['format: longform'], body: full });
}

const IMAGE = CAPTIONS[0][0] + '\n\n' + CAPTIONS[0][1];

test('a conforming entry and day overview pass the quality gate', t => {
  const root = makeRoot(t);
  fs.writeFileSync(path.join(root, 'posts', DAY, 'alpha.md'), entryFile());
  const res = run(root);
  assert.equal(res.status, 0, res.stdout + res.stderr);
});

test('frontmatter rules reject missing, malformed and unknown fields', t => {
  const cases = [
    ['missing summary', /frontmatter is missing summary/, entryFile({ summary: '' })],
    ['short summary', /summary is \d+ chars, contract says 40-160/, entryFile({ summary: 'Too short.' })],
    ['summary without end punctuation', /summary must end in/, entryFile({ summary: 'Alpha now verifies every internal link before a build finishes so broken pages never reach the site' })],
    ['missing project', /frontmatter is missing project/, entryFile({ omit: ['project'] })],
    ['unknown frontmatter key', /unexpected frontmatter key "author"/, entryFile({ extra: ['author: Ian'] })],
    ['unknown category', /is not in categories\.json/, entryFile({ extra: ['category: not-a-real-category'] })],
    ['unknown tag', /is not in tags\.json/, entryFile({ extra: ['tags: not-a-real-tag'] })],
    ['malformed stats', /is not "Label = value \| Label = value"/, entryFile({ extra: ['stats: fast'] })],
    ['unknown format', /is not a known value \(only "longform"\)/, entryFile({ extra: ['format: essay'] })],
  ];
  for (const [label, pattern, contents] of cases) {
    const root = makeRoot(t);
    fs.writeFileSync(path.join(root, 'posts', DAY, 'alpha.md'), contents);
    expectFail(root, pattern, label);
  }
});

test('body shape rules reject thin, bloated, headed, fenced and dash-heavy entries', t => {
  const fence = '```\n' + Array.from({ length: 14 }, (_, i) => 'line ' + i).join('\n') + '\n```';
  const cases = [
    ['too few words', /body is \d+ words, contract says 80-450/, entryFile({ body: 'Short note.\n\nSecond short note.' })],
    ['too many paragraphs', /\d+ paragraphs, contract says 2-6/, entryFile({ body: Array.from({ length: 7 }, () => SECOND).join('\n\n') })],
    ['heading in a diary entry', /contains a heading; the page supplies the heading/, entryFile({ body: bodyFor('Alpha') + '\n\n## Extra section\n\n' + SECOND })],
    ['oversized code fence', /a code block is \d+ lines, contract caps it at 12/, entryFile({ body: bodyFor('Alpha') + '\n\n' + fence })],
    ['em dashes in one paragraph', /a paragraph uses 2 em dashes, contract allows 1/, entryFile({ body: bodyFor('Alpha') + '\n\n' + 'Alpha — Beta — Gamma all moved today, and the report lists every link so nothing ships broken.' })],
  ];
  for (const [label, pattern, contents] of cases) {
    const root = makeRoot(t);
    fs.writeFileSync(path.join(root, 'posts', DAY, 'alpha.md'), contents);
    expectFail(root, pattern, label);
  }
});

test('every picture needs real alt text and an italic caption', t => {
  const withImage = (alt, caption) =>
    entryFile({ body: bodyFor('Alpha') + '\n\n![' + alt + '](alpha-link-report.png)\n\n' + caption });
  const cases = [
    ['alt text under three words', /image alt text "two words" needs at least 3 words/, withImage('two words', CAPTIONS[0][1])],
    ['caption missing', /needs an italic caption line right after it/, withImage('Alpha link report window on my Mac', 'A plain paragraph instead of a caption.')],
    ['caption too short', /the caption under .* is too short/, withImage('Alpha link report window on my Mac', '*Short caption.*')],
  ];
  for (const [label, pattern, contents] of cases) {
    const root = makeRoot(t);
    fs.writeFileSync(path.join(root, 'posts', DAY, 'alpha.md'), contents);
    expectFail(root, pattern, label);
  }
});

test('titles must name what happened, not a date or a stub', t => {
  const cases = [
    ['missing title', /an entry needs a title in the frontmatter/, entryFile({ omit: ['title'] })],
    ['short title', /title is \d+ chars, the entry spec says 30-62/, entryFile({ title: 'Alpha ships' })],
    ['long title', /title is \d+ chars, the entry spec says 30-62/, entryFile({ title: 'Alpha Build Checks Now Catch Every Broken Internal Link Before Anything Reaches The Live Site' })],
    ['date title', /the title must name what happened/, entryFile({ title: 'Alpha — 2026-12-02' })],
  ];
  for (const [label, pattern, contents] of cases) {
    const root = makeRoot(t);
    fs.writeFileSync(path.join(root, 'posts', DAY, 'alpha.md'), contents);
    expectFail(root, pattern, label);
  }
});

test('running text rules reject hashes, apologies, banned words and templated closers', t => {
  const base = bodyFor('Alpha');
  const cases = [
    ['commit hash', /commit hash "1a2b3c4" in running text/, entryFile({ body: base + '\n\nThe fix landed in commit 1a2b3c4 before the release went out.' })],
    ['apology for a missing picture', /do not apologise for a missing picture/, entryFile({ body: base + '\n\nThere is no screenshot tonight because the capture tool was busy.' })],
    ['banned word', /banned word "robust"/, entryFile({ body: base + '\n\nThe robust check caught everything.' })],
    ['banned construction', /banned construction/, entryFile({ body: base + "\n\nIt's not just fast, it's reliable." })],
    ['templated closer', /templated "## What I would tell you" closer/, entryFile({ body: base + '\n\n## What I would tell you\n\nMeasure twice.' })],
    ['stamped checklist', /stamped "Not verified:"/, entryFile({ body: base + '\n\n- Not verified: older laptops.' })],
    ['hollow sources', /padded\/hollow Sources disclaimer/, entryFile({ body: base + '\n\nI opened the page to confirm the product exists.' })],
  ];
  for (const [label, pattern, contents] of cases) {
    const root = makeRoot(t);
    fs.writeFileSync(path.join(root, 'posts', DAY, 'alpha.md'), contents);
    expectFail(root, pattern, label);
  }
});

test('leak rules reject internal addresses, home paths, keys and private projects', t => {
  const base = bodyFor('Alpha');
  const cases = [
    ['internal IP', /contains internal IP/, entryFile({ body: base + '\n\nThe box answers at 192.168.1.42 over ssh.' })],
    ['home directory path', /contains home directory path/, entryFile({ body: base + '\n\nThe script lives at /Users/ian/projects/alpha.' })],
    ['API key', /looks like a API-key-shaped string/, entryFile({ body: base + '\n\nThe token was sk-abcdefghijklmnop1234567890.' })],
    ['private project', /mentions private\/do-not-promote project/, entryFile({ body: base + '\n\nI skipped leaving_kentucky from this run.' })],
  ];
  for (const [label, pattern, contents] of cases) {
    const root = makeRoot(t);
    fs.writeFileSync(path.join(root, 'posts', DAY, 'alpha.md'), contents);
    expectFail(root, pattern, label);
  }
});

test('the lead paragraph and the summary must read for a non-technical reader', t => {
  const tail = '\n\n' + SECOND + '\n\n' + THIRD;
  const cases = [
    ['inline code in the lead', /it contains inline code/, entryFile({ body: 'Alpha runs `verifyLinks()` before a build finishes, so a broken page cannot reach the site. I ran it across four projects this afternoon and it caught two dead links.' + tail })],
    ['acronym in the lead', /it contains a technical acronym or keyword/, entryFile({ body: 'The API now checks every internal link before a build finishes, so a broken page cannot reach the site. I ran it across four projects and it caught two dead links.' + tail })],
    ['camelCase in the summary', /summary must be plain language/, entryFile({ summary: 'Alpha runs verifyLinks before a build finishes, so broken pages never reach the live site.' })],
  ];
  for (const [label, pattern, contents] of cases) {
    const root = makeRoot(t);
    fs.writeFileSync(path.join(root, 'posts', DAY, 'alpha.md'), contents);
    expectFail(root, pattern, label);
  }
});

test('long form requires a captioned screenshot and sources a reader can open', t => {
  const ok = makeRoot(t);
  fs.writeFileSync(path.join(ok, 'posts', DAY, 'alpha.md'), longformFile({ body: bodyFor('Alpha') + '\n\n' + IMAGE }));
  const pass = run(ok);
  assert.equal(pass.status, 0, pass.stdout + pass.stderr);

  const cases = [
    ['no screenshot', /long form needs at least one real screenshot/, longformFile({ body: bodyFor('Alpha') })],
    ['image without caption', /needs an italic caption line right after it/, longformFile({ body: bodyFor('Alpha') + '\n\n' + CAPTIONS[0][0] + '\n\nA plain line instead of a caption.' })],
    ['no sources', /long form needs a "Sources" section/, longformFile({ body: bodyFor('Alpha') + '\n\n' + IMAGE, sources: null })],
    ['one source', /"Sources" has 1 distinct https links; needs at least 2/, longformFile({ body: bodyFor('Alpha') + '\n\n' + IMAGE, sources: ['- [Alpha notes](https://example.com/alpha)'] })],
  ];
  for (const [label, pattern, contents] of cases) {
    const root = makeRoot(t);
    fs.writeFileSync(path.join(root, 'posts', DAY, 'alpha.md'), contents);
    expectFail(root, pattern, label);
  }
});

test('the daily story is held to the SEO and evidence spec', t => {
  const ok = makeRoot(t);
  seedEntries(ok);
  fs.writeFileSync(path.join(ok, 'posts', DAY, 'alpha-build-checks-catch-dead-links.md'), storyFile());
  const pass = run(ok);
  assert.equal(pass.status, 0, pass.stdout + pass.stderr);

  const write = (root, name, contents) => fs.writeFileSync(path.join(root, 'posts', DAY, name), contents);
  const storyName = 'alpha-build-checks-catch-dead-links.md';
  const cases = [
    ['story without longform', /a Daily Story must be format: longform/, storyName, storyFile({ extra: [] })],
    ['generic filename', /story filename "story" is the page address/, 'story.md', storyFile()],
    ['short story title', /title is \d+ chars, SEO spec says 30-62/, storyName, storyFile({ title: 'Alpha ships' })],
    ['too few screenshots', /\d+ screenshots; the story needs at least 3/, storyName, storyFile({ images: CAPTIONS.slice(0, 2) })],
    ['thin alt text', /alt text ".*" needs at least 6 words/, storyName, storyFile({ images: [['![Alpha report](alpha-link-report.png)', CAPTIONS[0][1]], CAPTIONS[1], CAPTIONS[2]] })],
    ['generic image name', /image file ".*" needs a descriptive name/, storyName, storyFile({ images: [['![Alpha link report window on my Mac](screenshot.png)', CAPTIONS[0][1]], CAPTIONS[1], CAPTIONS[2]] })],
    ['too few headings', /\d+ section headings; the story needs at least 3/, storyName, storyFile({ headings: ['## Alpha link report', '## Beta build timing'] })],
    ['too few internal links', /\d+ distinct internal links; link at least 3/, storyName, storyFile({ links: ['/alpha/' + DAY + '/', '/beta/' + DAY + '/'] })],
    ['short lead', /first paragraph is \d+ words; it becomes the search snippet/, storyName, storyFile({ lead: 'Alpha shipped a fix today.' })],
    ['thin story', /story is \d+ words, SEO spec says 700-2500/, storyName, storyFile({ fillerCount: 0 })],
    ['no link to a day entry', /link at least one of the day's project entries/, storyName, storyFile({ links: ['/alpha/' + EARLIER + '/', '/beta/' + EARLIER + '/', '/gamma/' + EARLIER + '/'] })],
  ];
  for (const [label, pattern, name, contents] of cases) {
    const root = makeRoot(t);
    seedEntries(root);
    if (label === 'generic image name') fs.writeFileSync(path.join(root, 'posts', DAY, 'assets', 'screenshot.png'), 'png');
    write(root, name, contents);
    expectFail(root, pattern, label);
  }
});

test('the day overview and project pages have their own shape rules', t => {
  const hub = (text) => path.join('projects', 'alpha', 'index.md');
  const withHub = (t, text) => {
    const root = makeRoot(t);
    fs.writeFileSync(path.join(root, 'posts', DAY, 'alpha.md'), entryFile());
    fs.mkdirSync(path.join(root, 'projects', 'alpha'), { recursive: true });
    fs.writeFileSync(path.join(root, hub()), text);
    return root;
  };
  const goodHub = 'Alpha is a native Mac utility for testing local builds before release. It tracks build timing across Xcode and SwiftPM.\n\nStart with the [latest Alpha run](/alpha/' + DAY + '/) or compare with an earlier baseline. Both chapters stay current as tests evolve.\n';
  const ok = withHub(t, goodHub);
  assert.equal(run(ok).status, 0, run(ok).stdout);

  const cases = [
    ['overview with frontmatter', /must not have frontmatter/, (root) => fs.writeFileSync(path.join(root, 'posts', DAY, 'index.md'), '---\nproject: Alpha\n---\nAlpha moved today.\n')],
    ['overview with too many sentences', /sentences, contract says 1-6/, (root) => fs.writeFileSync(path.join(root, 'posts', DAY, 'index.md'), 'Alpha moved. Beta moved. Gamma moved. Delta moved. Epsilon moved. Zeta moved. Eta moved. Theta moved.\n')],
    ['hub with a heading', /must not have a heading/, (root) => fs.writeFileSync(path.join(root, hub()), '# Alpha\n\n' + goodHub)],
    ['hub that is too short', /words, contract says 25-240/, (root) => fs.writeFileSync(path.join(root, hub()), 'Alpha is a Mac utility.\n\nIt tracks build timing across Xcode and SwiftPM.\n')],
    ['hub with a banned word', /banned word/, (root) => fs.writeFileSync(path.join(root, hub()), goodHub.replace('tracks', 'robustly tracks'))],
  ];
  for (const [label, pattern, mutate] of cases) {
    const root = withHub(t, goodHub);
    mutate(root);
    expectFail(root, pattern, label);
  }
});

test('policy documents and the code that enforces them cannot drift apart', () => {
  const playbook = fs.readFileSync(path.join(repo, 'docs/X-PLAYBOOK.md'), 'utf8');
  const publish = fs.readFileSync(path.join(repo, 'bin/x-publish.mjs'), 'utf8');
  const style = fs.readFileSync(path.join(repo, 'STYLE-GUIDE.md'), 'utf8');
  const gates = publish.match(/^\s*\/\/ Gate \d+:/gm) || [];
  assert.equal(gates.length, 7, 'x-publish.mjs should enforce seven gates');
  assert.match(playbook, /seven checks/);
  assert.match(playbook, /takeaway/);
  assert.match(style, /Stealable Takeaway/);
  assert.match(publish, /takeaway/);
  const checker = path.join(os.homedir(), '.agents/skills/product-diary-blog/scripts/blog-check.sh');
  if (fs.existsSync(checker)) {
    assert.match(fs.readFileSync(checker, 'utf8'), /html_imgs/, 'blog-check.sh must count HTML images');
  }
});

test('every writing prompt says to keep only the numbers that matter, without hiding any', () => {
  const read = (f) => fs.readFileSync(path.join(repo, f), 'utf8').replace(/\s+/g, ' ');
  const style = read('STYLE-GUIDE.md');
  assert.match(style, /Keep the number that changes what the reader thinks and drop the rest/);
  assert.match(style, /Never hide or round away a figure the story depends on/);
  for (const f of ['bin/diary-prompt.md', 'bin/story-prompt.md', 'bin/spawn-diary-draft.sh']) {
    assert.match(read(f), /Keep a number only if it changes what the reader thinks/, `${f} must ask for fewer numbers`);
    assert.match(read(f), /never hide (one|a figure) the story depends on/i, `${f} must protect the numbers that matter`);
  }
  assert.match(read('bin/ENTRY-CONTRACT.md'), /the few numbers that matter/);
  assert.match(read('bin/review-prompt.md'), /never ask to drop a result the story depends on/);
  assert.doesNotMatch(read('bin/diary-prompt.md'), /Put the numbers in running text/, 'the old advice to fill the text with numbers must not come back');
});

test('every writing prompt keeps the narrator honest', () => {
  const read = (f) => fs.readFileSync(path.join(repo, f), 'utf8');
  const style = read('STYLE-GUIDE.md');
  assert.match(style, /^## 1\. Who Is Talking/m);
  assert.match(style, /"I" means Ian, and only what Ian did/);
  assert.match(style, /need Ian's own words/);
  for (const f of ['bin/diary-prompt.md', 'bin/story-prompt.md', 'bin/spawn-diary-draft.sh', 'bin/ENTRY-CONTRACT.md']) {
    assert.match(read(f), /Who Is Talking/, `${f} must point at the narrator rule`);
    assert.match(read(f), /Never invent his\s+(actions, )?feelings/, `${f} must forbid invented feelings`);
  }
  assert.match(read('bin/sync-editor-rules.py'), /Who Is Talking[\s\S]*never invent his feelings/, 'every coding tool gets the same rule');
  assert.match(read('bin/review-prompt.md'), /puts words or work in Ian's mouth/, 'the last reader must block a fake narrator');
  assert.match(read('bin/repair-prompt.md'), /Never swap in a different feeling/);
  assert.doesNotMatch(read('bin/story-prompt.md'), /End with a real closing section/, 'the closing-section template must not come back');
});
