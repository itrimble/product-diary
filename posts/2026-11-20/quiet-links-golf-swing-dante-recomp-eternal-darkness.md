---
project: Daily Story
title: Quiet Links Golf Gets a Swing as Dante Recomp Speeds Up
summary: Quiet Links gained a three-press swing and second course on Friday, while Dante Recomp cut 47 seconds off boot and Eternal Darkness hit 4K and Deck.
format: longform
stats: Quiet Links unit tests = 204 | Quiet Links browser tests = 39 | Dante first battle = 128.6 s | Eternal Darkness title screen = 60 fps
---

Quiet Links, my browser golf game, finally picked up a real three-press golf swing, a caddie, and a second course on Friday. Around it, three Mac game conversions nudged forward in measurable steps—still unplayed end-to-end by hand, yet noticeably closer to something you'd actually sit down with.

## Quiet Links gets a three-press swing and Dune Ridge

Building on [earlier golfer work](/golfprompt-quiet-links-golfer-phone-controls/2026-11-17/), [today's Golfprompt entry](/golfprompt/2026-11-20/) swaps a basic click-hold meter for the classic three-press arcade swing: press once to start the backswing, once at the red marker to set power, and once back at the bottom line for accuracy (early pulls left, late pushes right).

![The Quiet Links welcome card above the first tee, explaining the three-step swing with a Play button](golfprompt-quiet-links-welcome-card.png)

*The Quiet Links welcome card on hole 1, captured in Chromium on 20 November 2026. Notice the three-step instructions and the caddie choosing a driver for a 335-yard par 4.*

The automated caddie holed 144 of 144 test putts across six greens and found clear shots to the pin from 93 of 97 spots, launching a full driver 249 yards (`227.8 m`) roughly 330 ms after the third press. That proves geometry works, not that the hole feels good in hand—I haven't played a live human round on laptop or iPhone yet. Dune Ridge (par 4, 3, 4) also joined Quiet Links (par 4, 3, 5) with a persistent scorecard, though turf textures bumped the art payload from 9.6 MB to 13 MB and GPU texture memory from 89 MB to 153 MB while holding 40.2 fps in a throttled phone viewport (`204` unit tests, `39` browser tests).

![A bird's-eye view of Dune Ridge hole 2, a short par 3, with a red pin mark on the swing meter](golfprompt-dune-ridge-par-three-overview.png)

*Dune Ridge hole 2 in Chromium on 20 November 2026, showing a 9-iron and 80 percent target mark for a 136-yard shot.*

One snag surfaced in [the Hermes Fleet audit](/hermes-fleet/2026-11-20/): automated notes conflicted over whether the backswing still looked stiff and counted `212` unit tests against my local `204`, likely due to stale public preview links and drifting checkouts I haven't reconciled yet.

## Dante speeds up to battle 47 seconds sooner

After [Dante reached Acre on Thursday](/dante-recomp-host-plays-gow3-recomp-hangs/2026-11-19/), waiting three real minutes just to reach the first fight slowed every test loop down. Doubling the game's clock during boot trimmed that wait from `175.5 s` to `128.6 s` in [today's Dante entry](/dante-recomp-host/2026-11-20/), though jumping to `4x` stalled right back at `174.7 s` because silent audio buffers still drain at wall-clock pace. Re-anchoring my bot's timers to the first confirmed gameplay frame carried runs cleanly through the jump tutorial (`242.0 s`) and Death's arena (`382.9 s`), even if Death still halted progress around 72 percent boss health without an on-disk save. I also exposed a Recomp Graphics options row (`30/40/60` fps, `1x–3x` resolution, upscalers) and verified a `2x` to `3x` swap saved properly.

![The original Options list with Recomp Graphics as a new seventh row](dante-recomp-host-options-recomp-graphics-row.png)

*The Options list on 20 November 2026 around 23:11 with Recomp Graphics added as a seventh row.*

![The Recomp Graphics page still on 2x resolution with a brown backdrop](dante-recomp-host-recomp-graphics-menu-2x.png)

*Recomp Graphics at 2x (1440p) on 20 November 2026 with title-bar telemetry active.*

![The Recomp Graphics page after 3x 4K resolution was saved](dante-recomp-host-recomp-graphics-3x-saved.png)

*After toggling Internal Resolution to 3x (4K) on 20 November 2026 and saving for restart.*

## Eternal Darkness hits 4K, Apple TV, and Steam Deck

Over in [our full Eternal Darkness deep dive](/eternal-darkness/2026-11-20/), Nintendo's horror classic stepped up to 4K internal rendering (`3840x2160` and `5040x2160` ultrawide) at a steady 60 fps on Mac titles, added a brightness slider that reaches true zero black, booted on Apple TV at `1080p/59.94 Hz`, and ran on Steam Deck under `gamescope` at 60 fps (after clearing a 20 fps Desktop Mode compositor limit and missing libraries). A `Variable` refresh option stayed hidden because every panel on my desk reported fixed steps—meaning variable-rate screens remain untested—and [yesterday's GoW3 freeze](/gow3-recomp/2026-11-20/) stayed parked right after the Sony splash (`167 ms` stalls while three firmware passes still need verification). Meanwhile, [Grok Bot housekeeping](/grokbot/2026-11-20/) confirmed two stable connector days alongside five stray folders left behind by an unquoted space in a directory name.

![The Nintendo logo in the Eternal Darkness window with a 58 FPS overlay](eternal-darkness-nintendo-logo-58fps.png)

*The Nintendo logo at 19:44 on 20 November 2026 reading 58 fps while decoding disc video.*

![The Eternal Darkness title screen with a 60 FPS overlay in the corner](eternal-darkness-title-screen-60fps.png)

*The title screen at 19:46 on 20 November 2026 locked at 60 fps.*

![The Eternal Darkness options book with Frame rate set to 60](eternal-darkness-options-frame-rate.png)

*The Options spread at 19:50 on 20 November 2026 with Frame rate pinned at 60.*

![The Sony Computer Entertainment presents splash from the God of War III conversion](gow3-recomp-sony-splash-presents.png)

*GoW3 Recomp still frozen after the Sony splash (frame originally captured 19 November 2026).*

![A terminal log where a thirty microsecond sleep repeats while a frame counter creeps from 54 to 55](weekly-roundup-gow3-terminal-deadlock-log.png)

*God of War III sleep-loop log prepared for the weekly roundup, showing the stalled flip counter.*

## Where Friday leaves the weekend

Scripted caddies and doubled intro clocks are great force multipliers right up until they mask a drifting preview link or an audio timer tied to wall clock. Before adding another course or menu row, next week needs real thumbs on a phone screen for Quiet Links and a first saved checkpoint in Dante's Inferno—which sits alongside [Friday's full week-in-review](/weekly-roundup/2026-11-20/).

## Sources

- [Eternal Darkness: Sanity's Requiem on Wikipedia](https://en.wikipedia.org/wiki/Eternal_Darkness), opened 21 November 2026 for release year, developer, and Silicon Knights/Nintendo credit.
- [Weekly roundup: Week of November 13](/weekly-roundup/2026-11-20/) and [the full Eternal Darkness Mac & Deck deep dive](/eternal-darkness/2026-11-20/), for cross-day benchmarks and weekly context.
