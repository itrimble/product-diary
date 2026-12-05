---
project: Product Diary
title: Five Stale Posts Went Live, and the Rules Got Written Down
summary: Five blog posts from October and November finally reached readers, and I finally wrote down the rules the publishing process follows.
format: longform
category: web
stats: Salvaged posts = 5 | Post-quality tests = 68 | Broken internal links = 0
---

For months, five pieces I'd written for this blog sat unpublished because the drafts they lived on had drifted away from the site. This week I rebuilt them on top of the current version, fixed two numbers that contradicted the text they sat in, and got them all live. I also wrote the publishing rules down properly, which was overdue, and I broke two deploys on the way there.

## The rules were only in my head

The publishing rules for this blog have lived in three places for months: a validator that checks each day's files, a checker the writing agents run before touching anything, and my head. That last one is the weak link, because the whole point of a checker is that it doesn't depend on how tired I am at two in the morning.

So the rules got written down. The repository's own guidelines now say what "done" means for each of the three outputs: a post passes the validator, a draft prints PASS from the checker, and a social post clears all seven of the publishing gates. Four rules sit under that standard to keep it honest, and two of them are the ones I actually care about. Never weaken a gate, a validator rule or a test to make a draft pass. And prove a new test bites before you merge it.

The same session added the last of the seven gates, and it's the one I'd defend hardest. Every social draft now has to carry a takeaway: a rule the reader can steal, twelve to two hundred characters, no link in it, and it has to appear inside the post itself, not just in a metadata field. A hook earns a stop; a takeaway earns a bookmark. The eight drafts from the first week all got a pass to add theirs, and the packaging script now refuses to build a draft that doesn't have one.

The rules also got copied into the eight editor rule files every coding tool on my Mac reads, and then onto the Mac mini that runs the nightly job.

## Turning the rules into tests

The other half of the session took "the validator knows the rules" and made it checkable. `tests/post-quality.test.mjs` now pins the bar: frontmatter, body shape, captions and alt text, titles, banned words and templated closers, leak scans, plain-language leads and summaries, long-form evidence, the search-result spec, day overviews and project pages. The suite went from 49 tests to 68.

The count isn't the interesting part. The mutation check is. Two rules were deliberately broken to see whether the suite would notice: emptying the list of banned words, and turning off the rule that limits how long an entry's title can be. Each time, the fixture written for that rule flipped from failing to passing. That's the only honest way to claim a test would catch a rule being deleted rather than quietly lowered.

## Five posts that had rotted

Four stale pull requests were holding five finished pieces: the [weekly roundup from 30 October](/weekly-roundup/2026-10-30/), two [Learning to Sell](/learning-to-sell/2026-11-03/) entries on 3 and [4 November](/learning-to-sell/2026-11-04/), the [Butcher Bay longform](/butcher-bay/2026-11-20/) from 20 November, and the [two-box DeepSeek longform](/two-m5s-one-deepseek/2026-11-25/) from 25 November. Each was rebuilt on the current main branch, brought up to the voice the blog uses now, and merged.

Two of them contradicted themselves, which you only find when you read the thing again. The Butcher Bay piece carried a stats strip claiming zero audio underruns while its own body reported 377 in one windowed run and 4 at a deeper queue. The two-box piece had a summary claiming four failed model loads when its body records four attempts and three failures. Both numbers now match the text, and the Butcher Bay page on the site shows the corrected strip.

One of the five wasn't salvaged at all, and that was the right call. The story it held is already on the site, revised, on 22 November, so that pull request was closed empty. The Dante and Eternal Darkness rewrites that came along inside one of the others were dropped for the same reason: the site's versions are newer.

![A Terminal window showing five salvaged blog days re-verified against the site's own rules, the regression suite at 68 tests passing, and the internal link audit finding zero broken links](diary-salvage-verification-terminal.png)
*Terminal window on 5 December 2026 showing the five salvaged days passing the validator, 68 tests passing and the link audit reporting no broken internal links.*

## The symlink that broke two deploys

Here's the part I'd rather not have happened.

I staged the salvage work in a separate worktree, and in that worktree I made `node_modules` a symlink pointing back at the main checkout so I wouldn't install the same packages twice. The `.gitignore` file ignores `node_modules/` as a directory, and a symlink is not a directory, so `git add -A` staged the symlink itself. It landed on main, pointing at its own path.

That broke two deploy attempts. The deploy script checks whether the dependencies are present by following that path, and when it found itself, it sent `npm ci` into a loop. Both attempts failed the same confusing way, which is what finally told me it wasn't a flaky network. Removing the symlink in pull request #172 fixed it and the next deploy went through.

## What the numbers say now

The published site answers for all five salvaged addresses, and no pull requests are open. Ten social drafts are waiting to go out and all ten pass every gate; the ledger still holds one published thread, from 3 December.

The link audit reports zero broken internal links across the archive. The site builds 283 entries across 105 projects and 68 days. And the regression suite passes 68 out of 68.

One number in my own notes was stale, and the files on disk won. I had recorded 281 posts in the archive, which was true mid-session: the count went from 278 before the salvage to 281 after the three smaller pieces landed, then to 283 once the two longforms went in. The number that matters now is 283.

![A Terminal window listing the five live blog addresses for the salvaged posts, each answering with HTTP 200, plus zero open pull requests and the merges from the session](diary-salvage-live-urls-terminal.png)
*Terminal window on 5 December 2026 showing all five salvaged addresses answering with HTTP 200, no open pull requests, and the session's merges.*

![The published Butcher Bay longform on the site, headlined The Mac Draws the Cell Block at Sixty, with its stats strip showing four audio underruns at 85 ms](butcher-bay-longform-published-page.png)
*The 20 November Butcher Bay longform as the site now serves it on 5 December 2026, with the corrected audio-underrun figure in the stats strip.*

## Where this leaves the blog

The salvage was the visible part of the week, and the least interesting part. What I wanted was the standard, because a blog with 283 entries and no written-down definition of "good enough" gets worse every month. Most of the rest of that week went into the [Steam Deck roundup](/weekly-roundup/2026-12-04/) and the two-box setup the salvaged longform describes.

The scribe is running as I write this, and this entry is its first run: the tool that drafted it wasn't watching while the work happened. That's the honest test of it.

## Sources

- [Two Bosgame M5s Serve One 748B DeepSeek Model](https://blog.remnantsecurity.com/two-m5s-one-deepseek/2026-11-25/): the salvaged 25 November longform, opened on 5 December 2026 to check the load-attempt wording in its summary.
- [The Mac Draws the Cell Block at Sixty](https://blog.remnantsecurity.com/butcher-bay/2026-11-20/): the salvaged 20 November longform, opened on 5 December 2026 to confirm the site now serves the corrected stats strip.
- [Pull request #170](https://github.com/itrimble/product-diary/pull/170): the salvage of the 30 October roundup and the 3 and 4 November Learning to Sell entries, opened on 5 December 2026.
- [Pull request #172](https://github.com/itrimble/product-diary/pull/172): the removal of the symlink that broke two deploys, opened on 5 December 2026.
