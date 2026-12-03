---
project: Daily Story
title: Hisense Podcasts, SnapDog Loom Import, Night Chorus Worlds
summary: A lost Apple sign-in exposed three bugs in my Hisense podcasts app, while SnapDog added Loom imports and Night Chorus built 15 living worlds.
format: longform
tags: apple-platforms, game-dev, homelab
stats: Hisense commits = 4 | AdGenerator commits = 4 | Night Chorus chapter images = 45 | Hisense Java tests run = 0
---

My Hisense TV podcasts app broke on Monday in the most useful way possible: the TV dropped its Apple sign-in, forcing the app to populate from my private feeds alone, and three hidden bugs surfaced immediately. The remote wouldn't stay on top tabs, OK stopped opening shows, and the front page rendered blank—and all three are now fixed alongside Loom import work in SnapDog and new worlds in Night Chorus.

Monday wasn't a store-release day; it followed straight from [my earlier Hisense control teardown](/hisense-tv/2026-10-11/) and [Sunday's Apple-style UI pass](/hisense/2026-11-01/), tying up loose ends honestly enough to flag every suite I didn't run overnight.

## Hisense podcasts: a lost sign-in uncovers three bugs

When the TV forgot my session and couldn't fall back on Apple's library, private feeds exposed every assumption baked into the happy path in [Monday's Hisense entry](/hisense/2026-11-02/):

| Symptom | Cause | Fix |
|---|---|---|
| Remote wouldn't stay on top tabs | Grid redraws stole focus ~28 ms after every move | Redraws claim focus only if the grid already held it |
| OK on a cover did nothing | Covers focused properly without click bindings | Wired explicit click handlers to covers and rows |
| Blank front-page shelves | Private feeds waited for Apple sign-in before merging | Merge private subscriptions first |

That focus theft was especially sneaky: you'd never catch it tapping a phone touchscreen, whereas on a D-pad remote it locks the top bar completely out of reach. I also swapped piling-up clock callbacks for a single-slot ticker verified across 2,880 simulated ticks (`24h` at 30-second steps), taught the companion phone keyboard to wait three seconds for TV confirmation instead of reporting `"sent"` onto a frozen screen, and restored private-feed navigation. Keep in mind I didn't run the Java tests Monday night, and memory footprints stay flagged unmeasured until real hardware profiling runs.

![The Shows grid on a Hisense television: eight podcast covers in two rows with the first cover outlined](hisense-podcasts-shows-grid-six-up.png)

*The Shows grid on the television, captured on 2 November 2026 with only private feeds loaded. The header reads "8 shows · Apple and private subscriptions", and two shows appear as separate video and audio entries.*

![Paused playback bar on the television showing an Intelligent Machines episode at 6:10 of 2:14:53](hisense-tv-playback-bar-paused-episode.png)

*The playback bar captured 2 November 2026 while paused, showing the episode header and remote hints.*

## SnapDog learns to import Loom videos

Over on [SnapDog](https://snapdog.remnantsecurity.com/), Monday brought native [Loom](https://www.loom.com/) importing in [the SnapDog entry](/snapdog/2026-11-02/): drop a `loom.com/share` or `loom.com/embed` link (strictly matching 32-character IDs, or pick a local MP4 when Loom only streams) and SnapDog saves a local clip tagged `"loom"` straight into History and the promo studio. Matching backends landed across three Swift helpers, Linux Python code (`0.2.58`, reading versions cleanly from the manifest), and bash studio scripts, plus restoring Auto-Scroll in menus and fixing README destination counts to 18.

Here's the catch: Linux unit tests passed, yet the 125-line Mac Loom test run hadn't wrapped up before I committed—so Mac importing stays written, not proven—and resolver links rely on an unofficial Loom endpoint while Omarchy installation still waits on a real host run.

## AdGenerator previews its real export

[AdGenerator](/adgenerator/2026-11-02/) crossed from scripts into an interactive dashboard across four commits: atomic revision-checked project storage, a campaign home page opening on SnapDog tutorials, live stage previews executing the exact composition the exporter renders, and muted `"Take stills"` capture frames. That third commit inflated line diffs (`~22,500` lines) via one bundled player script, though raw media and the 19.8 GB restore archive stay cleanly ignored outside Git. New storage and route tests haven't run yet, and timelines/direct exports remain deliberately deferred.

## Night Chorus adds 15 living worlds behind the board

Inside [Night Chorus](/prismshift/2026-11-02/) (formerly Prism Shift), a Mac `-mocoRoom` prototype wired 15 chapters to 45 wide/tablet/phone backdrops (`2.5–3.2 MB` each) layered behind translucent boards that breathe slowly on a four-beat loop with water caustics, heat shimmer, and circuit streams. The build fleet cleared `14` and `22` InfinityRoom tests across three aspect ratios, and I inspected chapters 2–15 by eye, though I make zero frame-rate claims until full-screen testing runs locally—and since Night Chorus audio still lacks external-distribution clearance, you get chapter stills instead of sound clips.

![Chapter 10 background art: a dark hall of purple crystals receding to a vanishing point](night-chorus-chapter-10-crystal-hall-background.png)

*Background art for chapter 10 committed 2 November 2026, showing the purple crystal hall rendered behind translucent puzzle lanes.*

## Build Fleet filters noise, Dead Signal adds a reader page

Rounding out Monday, [Build Fleet](/build-orchestration/2026-11-02/) stopped flagging deliberate local Android builds (`BUILDFLEET_LOCAL=1` stays logged cleanly while excluded from alarms, following [Sunday's watcher work](/build-orchestration/2026-11-01/)), though I haven't rerun the 319-test suite or watched alarms run cold for a week yet. Meanwhile, [Books Site](/books-site/2026-11-02/) committed its Dead Signal chapter-one reader page and PostHog funnel counters cleanly alongside [earlier tracking work](/dead-signal-ad-tracking-snapdog-notes-fixed/2026-10-28/), though browser visits, redirect behavior, and an actual mailing-list form remain unverified.

## Where Monday leaves the bench

Losing an Apple token on the TV exposed three focus and feed bugs weeks of happy-path testing missed, and by Monday night only Night Chorus InfinityRoom tests and SnapDog Linux tests actually held verified passes while Hisense Java, SnapDog Mac, AdGenerator, Build Fleet, and Books Site tests all sat in tomorrow's queue. Next up: verifying those Mac Loom parsers and rebuilding stale Linux packages cleanly from verified sources.

## Sources

- [SnapDog product site](https://snapdog.remnantsecurity.com/), opened 3 November 2026 to verify public feature framing alongside the 18 capture destinations updated in Monday's README.
- [Loom share & embed format](https://www.loom.com/), opened 3 November 2026 while checking `share/` and `embed/` link structure for SnapDog's parser.
