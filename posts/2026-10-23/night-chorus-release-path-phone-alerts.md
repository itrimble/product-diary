---
project: Prism Shift
title: Night Chorus Gets a Release Path, and Alerts Reach My Phone
summary: Failures now reach my phone automatically, skipped diary runs can't hide, and Night Chorus's first release preflight caught four blockers in seconds.
format: longform
category: web
stats: Shared instruction lines = 270 to 102 | Release check failures found = 4 | Days with no nightly entries = 3 | Screenshots needing captions = every one
---

Until this week, my blog cron scripts, build machines, and App Store checklists worked separately and broke silently together. On Friday I wired up automatic phone alerts when a nightly job crashes, blocked hand-written posts from skipping nightly surveys, enforced mandatory screenshot captions across the whole diary, and ran Night Chorus's brand-new release preflight—catching four submission blockers inside seconds.

## The night that skipped itself twice

Asking why a diary day vanished uncovered two separate bugs. First, a Homebrew Node update broke macOS code signing on the Mac mini's nightly runner at `00:12`—dying before writing logs while I wrote [21 October](/prism-shift-bosses-lightfence-film-shelf/2026-10-21/) and [22 October](/pipe-flow-desktop-audit-lightfence-fold-statbar/2026-10-22/) rescues to fill the hole. Second, the nightly script treated any Markdown file in a date directory as proof the entire day was done—meaning earlier standalone posts on the 16th, 17th, and 18th skipped automated entries, and [my Hisense article](/hisense-podcasts-native-library/2026-10-23/) nearly killed the 23rd too. Running alongside manual posts passed dry runs cleanly, with live overnight proof queued tonight.

![The live Daily Stories page on the blog listing the 21 and 22 October stories with thumbnails](blog-daily-stories-category-page-live.png)

*Live Daily Stories archive captured 23 October 2026 in headless browser showing the 21 and 22 October story rewrites.*

## Three instruction layers, tightened to 102 lines

Because Claude Code stacks per-machine files, a shared `~/projects` file, and repo files (`additively`), blind mirroring made no sense between an unconfigured Neo, a seven-line MBP stub, and 16 GB mini image notes. Instead, each machine opens with ten strict guardrails (MacStories/Thurrott voice, zero `Co-Authored-By` trailers, zero secrets, confirm outbound actions, caption every screenshot), while cutting disconnected swarm boilerplate trimmed the shared file from `270` lines (`12,743 B`) down to `102` lines (`6,580 B`) without touching per-project rules.

## Night Chorus fails its first release preflight four ways

Lightfence already had clean release scripts; **Night Chorus** (the renamed Prism Shift) didn't even initialize cleanly until I added read-only preflight checks, commit-pinned test gates, and confirmation-gated release scripts in `release/RELEASE.md`:

![Terminal window showing the Night Chorus preflight with four FAIL lines and a final FAIL (4)](night-chorus-release-preflight-four-failures.png)

*Night Chorus release preflight run 23 October 2026 exposing four immediate blockers cleanly alongside passing checks.*

Running preflight immediately tripped four red lights: `6` uncommitted tracked files, broken privacy and support URLs pointing at `prismshift.remnantsecurity.com` instead of live [nightchorus.remnantsecurity.com/privacy.html](https://nightchorus.remnantsecurity.com/privacy.html) (`HTTP 200`), and zero test gates recorded for `HEAD`. Three `1.0` store shells (`iPhone`, `Apple TV`, `Mac`) stay held cleanly in preparation until I run archive and upload steps interactively.

## Mandatory screenshot captions and phone monitoring

Every post image from 24 October onward now requires an italic caption of four-plus words verified directly by `bin/validate-entries.mjs`—tested immediately against an intentionally malformed draft—while dual watchdogs guard overnight runs: a `23:30` Mac mini pre-flight that reloads stale Node LaunchAgents and pings on errors (`07:30` all-clear), paired with an independent `08:30` NAS check reading the live blog in case the Mini vanishes completely.

![Terminal window listing more than a dozen reasons the validator rejected a test story, including a missing caption](product-diary-validator-rejects-bad-story.png)

*Diary validator rejecting an invalid test draft on 23 October 2026 across filename, title, headings, image count, links, and caption checks.*

![Terminal window showing the 23:30 pre-flight on the Mac mini and the 08:30 off-box check on the NAS both passing](diary-preflight-and-off-box-check-clean.png)

*Mac mini `23:30` pre-flight and NAS `08:30` off-box verifier passing cleanly by hand on 23 October 2026 (private alert endpoints redacted).*

## What plumbing buys when it stays honest

Instead of assuming scripts worked overnight, `23:30` pre-flights and commit-pinned release gates make silent failure loud within hours, cut shared session instructions in half (token savings still unmeasured), and ensure preflight stops dead URLs *before* Apple reviewers see them—leaving tonight's live overnight run and Night Chorus's first interactive upload as tomorrow's real tests.

## Sources

- [Lightfence product page](https://lightfence.remnantsecurity.com/) and [StatBar product page](https://statbar.remnantsecurity.com/), referenced 23 October 2026 for platform & pricing context in earlier release stories.
- [Night Chorus privacy page](https://nightchorus.remnantsecurity.com/privacy.html), verified `HTTP 200` on 23 October 2026 for store metadata compliance.
- [Pull request 59 (nightly story & SEO spec)](https://github.com/itrimble/product-diary/pull/59) and [Pull request 67 (skipped-day fix)](https://github.com/itrimble/product-diary/pull/67) documenting today's diary pipeline changes.
