---
project: Daily Story
title: Epochs of Power Research Lands as SnapDog Gets a Slide
summary: A paperwork day: my Epochs of Power game research was saved to git, SnapDog got a one-slide story, and Lectern's ads were corrected.
format: longform
---
Epochs of Power, my research toward a touch-first strategy game, got its first real version-controlled home on Thursday. Nothing playable shipped. Instead, the reverse-engineering notes hit git cleanly, SnapDog gained a single origin slide, and Lectern's ad copy was checked against store facts. It was a day of putting records in order instead of shipping builds.

## Epochs of Power finally has its research under version control

The centerpiece was [Epochs of Power](/civclone/2026-10-29/). Three commits landed in one evening after days of living in an untracked folder: first the baseline prototype import, then 13 files totaling 2,217 lines of Call to Power II reverse-engineering notes (source map, turn trace, economy study, combat/diplomacy study and a 90-round four-era adaptation target meant to play inside an hour on mobile — strictly a design plan nobody's playtested yet).

The sharpest technical find inside those notes tracks determinism across replayed sessions. Two runs stay identical for dozens of turns, then split for three distinct reasons:

| Where it split | Cause |
|---|---|
| Production | A rush purchase of 545 gold buying the last 90 production |
| Movement | A goody-hut reward of 246 gold |
| Round 72 | Two goals tie and the game's own code breaks the tie by memory address |

Settling a tie by pointer address guarantees two runs won't match across different launches, so full deterministic replay clearly needs more work.

![A grid of seven small low-poly city and terrain models on a dark background, each labelled with a triangle count](epochs-of-power-mesh-kit-review.png)

*The original mesh kit for Epochs of Power as rendered in an offline review sheet. I captured nothing new today: this image was made on 23 October 2026, six days before this entry, and the sheet's own caption says it is geometry review, not runtime proof.*

The third commit dropped in 1,278 lines of diagnostic probes for combat, map editing, save files and goal ordering, plus fixed image prompts, seed configs and an SDXL Turbo loader that verifies SHA256 before trusting weights. None of those new scripts ran Thursday — an app build check tripped three errors and art/Meshy directories stay untracked — building on [my October 23 reference notes](/civclone/2026-10-23/).

![A grid of ten small low-poly terrain and city improvement models: farms, a mine, roads and a channel](epochs-of-power-terrain-research-kit.png)

*The terrain and city research kit, another offline geometry sheet from 23 October 2026. The caption on the image says it is not integrated into the game or proof that anything runs.*

## SnapDog gets a one-slide story

[SnapDog](/snapdog/2026-10-29/) didn't touch app code either. Instead I checked in a standalone 136-line dark web slide tracing the 1.0.0 review timeline: submitted July 12, an entitlement question from Apple July 13, approved July 17, paired with counters for 13 languages, 19 upload destinations, one review cycle and roughly 40 hands-on hours. Two discrepancies stay flagged: those 19 destinations aren't all backed on the live listing per [Wednesday's ad audit](/dead-signal-ad-tracking-snapdog-notes-fixed/2026-10-28/), and the store already sits on version 1.2.1. Even the automated screenshot script tripped on an unavailable iOS simulator, leaving the website's September settings capture standing in below.

![The SnapDog settings window open on the Capture pane, showing display, window capture, region capture and image format options](snapdog-capture-settings-window.png)

*SnapDog's Capture settings, from the product website's media folder, captured on 29 September 2026. It shows the preview-style choice for region capture and the PNG, JPEG, TIFF and HEIC format switch. It is a month old and was not taken for this entry.*

## Lectern's ads get fixed before they ship

[Lectern](/slideprocessor/2026-10-29/) stayed untouched in code while getting a 202-line ad brief that exposed contradictions inside its own docs. The shipped store build is version 1.2 from August 18 while the README still reads 1.1; the README quotes both 48 and 16 tests while the registry tracks 115 across local-only macOS 14+ Apple Silicon imports (Word, classic PowerPoint, Excel, OpenDocument, RTF, EPUB and CSV in 12 languages). The brief enforces clean claims: zero store-rating promises yet, and zero mentions of an unreleased presenter mode surfaced in August notes. I also skipped publishing any Lectern screenshot because the available candidate framed a customer course deck, which stays private.

## Hermes Fleet misses the same laptop for a sixth morning

The [Hermes Fleet note](/hermes-fleet/2026-10-29/) brought another repeat miss at 3 AM (three of five hosts reachable, `neo` down on name lookup since October 23, [after Wednesday's fifth miss](/hermes-fleet/2026-10-28/)) and another 8 AM `FAIL: ollama unreachable` line. Meanwhile the NAS free-memory trend ticked down again without logging into any host directly:

| Date | Free memory (MB) |
|---|---|
| 23 October | 3,855 |
| 28 October | 3,423 |
| 29 October | 3,317 of 7,685 |

That's the lowest margin yet, while two podcast toggles added the day before stay uncommitted and untested.

## Grok Bot and the folders I left out

Over in [Grok Bot](/grokbot/2026-10-29/), all 27 bots (26 active, one retired) stayed unchanged while noting the Mac mini reconnected after dropping Wednesday night, the MacBook Pro answered, and `neo` stayed silent (though I didn't open individual profiles). Four minor workspace changes stayed out of today's scope: Dead Signal tracking already covered Wednesday, an untracked `threat_intel_hunter` scaffold, a single `podai-platform` ad draft, and noisy preview caches.

## Putting the notes in order

Saving Epochs of Power's 2,217 lines of Call to Power II notes before trusting them was overdue, especially after catching a tie-breaker wired to raw memory addresses. Just as useful was checking Lectern's ad copy against shipped releases so stale README counts don't leak into paid ads — while six consecutive `neo` misses and a steadily shrinking NAS bar show why quiet infrastructure days still need attention.

## Sources

- [SnapDog product site](https://snapdog.remnantsecurity.com/): Mac screenshot, recording and annotation overview.
- [Lectern AI site](https://lectern.remnantsecurity.com/): Mac lecture-notes importer capabilities and requirements.
- [Lectern AI on the App Store](https://apps.apple.com/us/app/lectern-ai/id6761786041): live Mac App Store product listing.
- Thursday project logs linked above: [Epochs of Power](/civclone/2026-10-29/), [SnapDog](/snapdog/2026-10-29/), [Lectern](/slideprocessor/2026-10-29/), [Hermes Fleet](/hermes-fleet/2026-10-29/) and [Grok Bot](/grokbot/2026-10-29/).
