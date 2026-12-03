---
project: Daily Story
title: OS Pi Fixes Monkey Island Speed, SnapDog Linux Tests
summary: OS Pi's Monkey Island cutscenes ran at half speed because timed chores were skipped, while SnapDog's Linux test mode learned to freeze a Mac screen.
format: longform
stats: Cutscene length before = 220 s | Cutscene length after = 104 s | Audio buffers starved = 0
---
Monkey Island's cutscenes inside my OS Pi desktop were running at roughly half speed, and on Friday I tracked down why and fixed it. SnapDog, my screenshot app, also gained a way for its Linux harness to freeze a Mac display, though I haven't watched that capture path work live yet — one fix verified cleanly, while the other waits on screen permissions.

## OS Pi: a quarter slice was never enough

Nothing looked crashed — everything just played in slow motion, which is always the slipperiest bug to catch. A Monkey Island dialogue that should finish in 104 seconds dragged on to roughly 220.

Every classic app leans on tiny timed background chores: drawing the next frame, advancing delays, waking sound buffers. My emulator executes the chip in 1-to-2-millisecond slices (16,000 to 32,000 cycles) and passed only a quarter of each slice to timer and display helpers. Because both helpers bail whenever budget falls under 10,000 instructions — and a quarter of 16,000 is 4,000 — those chores didn't run nearly often enough. Setting a 10,000-cycle floor fixed the stall immediately, and reproducing the fault without launching the game at all proved the cause cleanly: 16 slices per tick kept the screen black for 110 seconds, while 4 behaved normally, now locked down by a regression test ([OS Pi entry](/macos9port/2026-11-06/)).

| Measurement | Before | After |
|---|---|---|
| One Monkey Island conversation | about 220 s | 104 s, the intended pace |
| Slices per tick that blacked out the screen | 16 (110 s black) | 4 was fine |
| Audio buffers starved, 130 s Monkey Island 2 run | not measured | 0 of 2,816 |
| Median presenter frame rate, 190 s in the SCUMM Bar | not measured | 60.0 fps |

Two companion tweaks landed alongside it: pacing window presentation to fixed 16.667-millisecond deadlines (replacing an old 17-ms wait-after-copy loop that drifted near 50 fps) and bumping audio worker priority. Those numbers track frame presentation on this Mac instead of end-to-end input lag, and I also built a repeatable headless WAV sound probe, a desktop UI bridge driver, an instant game launch flag and keyboard folder scrolling. Since I measured everything with timers and buffer counters without saving a window grab, there's no screenshot attached here — I'd rather leave the slot empty than dress up stale art.

## SnapDog: freezing a Mac screen for a Linux app

[SnapDog](https://snapdog.remnantsecurity.com/) runs natively on Mac today, while its Qt Linux version carries a host test mode letting me exercise UI code on macOS without switching machines. On Friday I rebuilt how that harness captures screens ([SnapDog entry](/snapdog/2026-11-06/)).

It can now freeze the screen so you pick windows or drag selection rectangles straight over a locked frame just like the real product. Full-screen grabs route through Peekaboo — an automation helper that already carries Screen Recording permission — via a helper validating real PNG bytes, while the window list tracks positions and filters out my automation overlays. On Linux, pickers expand full screen under the compositor; on macOS they render as regular windows, and errors now bubble noisily instead of dropping blank images that hid an earlier wallpaper bug. New unit checks cover the Peekaboo stub with a 12-by-8 PNG plus permission failure strings. Still, I haven't granted this Mac screen-recording access for the new build, didn't commit the branch, and didn't run the suite overnight, so the Linux picker hasn't captured a live monitor yet. The three settings panes below show September's shipping Mac app for comparison only.

![SnapDog's Capture settings pane with display, window and region options](snapdog-mac-capture-settings.png)

*The Capture pane of SnapDog on the Mac, saved 29 September 2026 for the product website. Region Capture offers a zoomed-in loupe or a full-screen overview, which is the behaviour the Linux freeze-and-pick work is chasing.*

![SnapDog's recording settings showing MP4, MOV and GIF formats](snapdog-mac-recording-gif-settings.png)

*SnapDog's General pane, same 29 September 2026 capture. Recording can export a GIF after each recording, capped at 1,440 pixels and 15 frames a second.*

![SnapDog's AI settings with the built-in on-device provider ready](snapdog-mac-ai-on-device-settings.png)

*The AI pane, same date. The built-in demo provider runs on the Mac and needs no account or key, per the text in the window.*

## Notes from the SnapDog Linux test box

A companion watchdog that keeps my Omarchy Linux box awake had been reboot-chasing brief network drops; it now waits through ten minutes of silence and preserves failure markers cleanly. Meanwhile DEB and RPM packages tested cleanly inside throwaway Debian and Fedora containers at version 0.2.64, while four tangential folders — an uncommitted AI Mesh search palette, in-progress build orchestration tweaks, fleet inventory churn and paid-course billing edits — stayed out of Friday's feature notes.

## Thresholds, blanks and unverified runs

Tiny integer thresholds hide big pacing bugs: one 10,000-cycle floor underneath a quarter-slice fixed Monkey Island far faster than guessing at graphics code, and writing a non-game reproducer makes sure it stays dead. Across in SnapDog, failing loudly on invalid frames beats silently saving blank wallpapers every day of the week — though neither effort counts as finished until I listen directly to OS Pi's audio run (with [Wednesday's doubled-note glitch](/macos9port/2026-11-04/) still open from the [earlier audio breakdown](/ai-budget-build-picker-os-pi-audio-snapdog/2026-11-04/)) and watch SnapDog's Linux picker snap a real display.

## Sources

- [SnapDog product site](https://snapdog.remnantsecurity.com/): Mac screenshot, recording and annotation overview.
- [SnapDog on the Mac App Store](https://apps.apple.com/us/app/snapdog-capture-annotate/id6783121166): live Mac App Store product listing.
- Project logs cited inline: [OS Pi](/macos9port/2026-11-06/) and [SnapDog](/snapdog/2026-11-06/).
