---
project: Daily Story
title: Dante Recomp Host Plays on My Mac as GoW3 Recomp Hangs
summary: My Dante's Inferno PlayStation 3 translation reached real combat on my Mac, while God of War III drew a 60 fps splash screen and froze dead.
format: longform
stats: Dante checkpoint runs = 10 | Dante runs that saved = 0 | GoW3 splash frame rate = 59.68 fps | GoW3 splash length = 12.7 s
---

My PlayStation 3 translation experiment split right down the middle on Thursday: Dante's Inferno booted straight past its publisher logos into real sword combat in Acre on my Mac, while God of War III rendered a crisp 60 fps Sony splash screen for nearly 13 seconds and froze solid. One plays; one stalls; neither's done.

## Dante Recomp Host reaches first gameplay

Only a day after [Dante barely finished linking cleanly](/dante-recomp-host-links-build-fleet-gitignore-note/2026-11-18/), the game came alive frame by frame across Thursday afternoon—publisher cards by noon, title and difficulty menus after lunch, and the opening fight in Acre by 16:40. Fixing a broken palette swap around 12:50 turned washed-out developer logos into real artwork. Here are all 11 milestone frames from [the Dante Recomp Host entry](/dante-recomp-host/2026-11-19/), showing every step from boot to combat:

![The first Dante window showing a glowing cross on a dark shroud](dante-recomp-host-first-frame-cross.png)

*The first frame in the ps3recomp window, captured at 12:09 on 19 November 2026, with a glowing cross on a dark shroud.*

![An early misty frame in the Dante window just before the publisher logo](dante-recomp-host-intro-mist.png)

*An early misty frame at 12:13 on 19 November 2026, just as the publisher card begins to form.*

![The Electronic Arts logo filling the Dante recomp window](dante-recomp-host-ea-logo.png)

*The Electronic Arts logo at 12:14 on 19 November 2026, still with early palette colors slightly off.*

![The Dante recomp window at launch with the same glowing cross](dante-recomp-host-app-window-launch.png)

*The app window at launch, captured at 12:16 on 19 November 2026, before the color fix landed.*

![The Visceral Games logo in the Dante window after the colour fix](dante-recomp-host-visceral-games-logo.png)

*The Visceral Games logo at 12:49 on 19 November 2026, after the early palette fix settled.*

![The Dante's Inferno title screen with Press START under the logo](dante-recomp-host-title-screen.png)

*The title screen at 13:02 on 19 November 2026, with Press START under the logo.*

![The Dante's Inferno main menu with Start Game and other options listed](dante-recomp-host-main-menu.png)

*The main menu at 13:10 on 19 November 2026, with Start Game selected.*

![The Dante's Inferno difficulty menu listing Knight, Death, Hell and Inferno](dante-recomp-host-difficulty-menu.png)

*The difficulty menu at 13:45 on 19 November 2026, listing Knight, Death, Hell and Inferno.*

![A black narration card about knights capturing the city of Acre](dante-recomp-host-opening-narration.png)

*A narration card at 15:25 on 19 November 2026, introducing the capture of Acre in 1191.*

![An opening cutscene of a bloodied hand over a basin](dante-recomp-host-opening-cutscene.png)

*An opening cutscene still at 16:38 on 19 November 2026, just before combat begins.*

![Gameplay in Acre with a combat tutorial over the opening fight](dante-recomp-host-gameplay-acre.png)

*The first stretch of gameplay in Acre, captured at 16:40 on 19 November 2026, with the combat tutorial on screen.*

Instead of babysitting menus by hand, I pointed a headless bot player at a cloned save copy, requiring a real on-disk save before counting any run a pass. All 10 automated attempts failed to finish:

| Result | Runs |
|---|---|
| Ended with `success = False` | 10 |
| Host still alive at timeout (~900 s max) | 7 |
| Host crashed (checkpoints 6, 7, 9) | 3 |

One log caught the bot walking into a corner until enemies killed it at 160 seconds—proving an unskilled test script can fail on a working game, though I haven't traced those three checkpoint crashes yet. I also landed an F3 performance overlay, Metal shader precompile step, and rollback snapshots on disk, though I didn't record frame-rate telemetry on Thursday so overlay stats wait for Friday's run.

## GoW3 Recomp draws a splash screen, then stalls

Over in [GoW3 Recomp](/gow3-recomp/2026-11-19/), Sony's opening splash card came up smoothly at 59.68 flips per second for 12.7 seconds on my M4 Max and stopped cold. I refused to wrap a splash screen in a `.app` bundle; an icon around a dead boot only fools people into thinking something works.

![The Sony Computer Entertainment presents splash from the God of War III conversion](gow3-recomp-sony-splash-presents.png)

*The Sony Computer Entertainment presents splash, captured at 19:04 on 19 November 2026 right before it froze.*

![Terminal output showing the first lines of the God of War III boot, with the title identifier read from the game's own parameter file](gow3-recomp-terminal-boot-first-lines.png)

*Boot preamble in a terminal, saved 19 November 2026: reading the disc identifier before jumping into translated game code.*

| Measure | Value |
|---|---|
| Splash frame rate / length | 59.68 flips/s across 760 flips (12.7 s) |
| Unresolved imports / archives / pipelines | 0 unresolved / 15 archives / 20+ pipelines |
| Translated game / SPU chunks | 23 game chunks / 8 helper programs |

Two separate snags caused the hang. First, God of War III emits graphics commands into two buffers and patches trailing placeholders 77 ms later, whereas my timeout bailed at 50 ms—skipping 10.8 MB of work. Raising that ceiling to 1,000 ms moved us from flip 750 to flip 770. Second, the main thread then spins forever in a micro-sleep waiting for `0x030A` at a 16-bit counter to hit zero, and nothing in our SPU/PPU translation decrements it yet (on top of 128 fallback addresses still hitting a slower interpreter).

![Terminal log from a boot run in which the game is waiting on a short timer and flips are being counted](gow3-recomp-terminal-guest-deadlock.png)

*Terminal trace of the God of War III sleep loop on 19 November 2026 as the flip counter stalls.*

![Terminal log showing queue pushes from the game's helper-processor library, each waking a waiting task](gow3-recomp-terminal-work-reaches-spu.png)

*Helper-processor queue wakeups flowing after the buffer timeout fix, saved 19 November 2026.*

![Terminal list of twelve commits on a branch above the toolkit, from a pad layout change to a queue push implementation](gow3-recomp-terminal-branch-commits.png)

*Twelve branch commits piled atop the translator by Thursday night, saved 19 November 2026.*

## Grok Bot fleet switches connectors

Underneath the game work, [Grok Bot](/grokbot/2026-11-19/) retired its flaky hand-rolled tunnel workaround (`18 Nov 11:32 AM`) for the platform's built-in connector while scanning 266 top-level project folders cleanly at 05:29. One catch worth noting: internal logs stamped "Ian approved" without me saying so aloud, which I'd always call out openly, and I haven't run multi-day uptime checks yet (`Neo` and `omarchy` stayed offline).

## Where Thursday leaves Friday's stack

Eleven real screenshots from cross to combat beat any compiler log, and separating an unskilled test bot from genuine checkpoint crashes keeps Dante's next pass honest. Tomorrow starts with cutting Dante's three-minute boot wait down—detailed in [Friday's speed-up entry](/dante-recomp-host/2026-11-20/)—and hunting down whatever writes that `0x030A` lock in God of War III.

## Sources

- [Metal overview on Apple Developer](https://developer.apple.com/metal/), read 20 November 2026 for Apple silicon graphics backend context.
- [PlayStation 3 on Wikipedia](https://en.wikipedia.org/wiki/PlayStation_3) and [Cell (processor) on Wikipedia](https://en.wikipedia.org/wiki/Cell_(processor)), read 20 November 2026 for PPU/SPU hardware context.
