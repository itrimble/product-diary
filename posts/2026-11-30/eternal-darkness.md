---
project: Eternal Darkness
title: Eternal Darkness Runs at 60 on a Steam Deck
summary: My Eternal Darkness conversion ran on a real Steam Deck for the first time, held 60 frames a second, and caught a broken release package along the way.
stats: Gamescope = 60.01 Hz | Frame present = 16.6-18.9 ms | Desktop throttle = 20 Hz | Standalone archive = 140 MB | Pad motion = 30%
---
My Eternal Darkness conversion ran on a real Steam Deck today, and it held 60 frames a second once I launched it the way the Deck actually expects. [Yesterday](/eternal-darkness/2026-11-29/) I couldn't test anything beyond the window size because I didn't have a Deck on my network. Having real hardware in front of me settled the frame rate question fast, though it also caught an ugly bug: the release download I would've handed to players wouldn't even start.

The first two builds didn't get far. Windows crashed under Proton with a graphics error, and my earlier Linux build wanted a newer system library than SteamOS ships, so I rebuilt inside an Ubuntu 24.04 container on `strix1` (continuing the [Linux work from November 20](/eternal-darkness/2026-11-20/)). That build finally launched and recognized the Deck's controls, only to crawl at a locked 20 frames a second. I blamed the renderer first, which turned out to be wrong. KDE's Desktop Mode throttles unfocused windows to 20 Hz, and the moment I ran fullscreen or under gamescope, frame presents settled into 16.6 to 18.9 ms at 60.01 Hz.

![Dumbbell chart comparing Steam Deck frame rate rising from 20 fps in throttled Desktop Mode to 60 fps under gamescope, and ED_PAD_SCRIPT motion rising from 0% to 30%](eternal-darkness-deck-fps-2026-11-30.svg)
*Gamescope focus vs. KDE Desktop Mode throttle and pad-script sync motion measured on Steam Deck on 30 November 2026.*

Unpacking the standalone 140 MB release archive (without the 7.6 GB texture pack) revealed the packaging bug right away. It refused to launch because two interface libraries were missing; the packager only copied libraries listed as explicit paths on the link line, skipping libraries linked by name. Once I fixed that rule, the unpacked launcher found the disc, loaded my slot-1 save, and held 60 under gamescope.

![The recomp launcher from the Deck package, with Continue, New game, Load game, Options and Quit](eternal-darkness-steam-deck-package-launcher.png)

*The launcher from the unpacked Deck package, captured 30 November 2026 at 1280 by 800.*

<figure class="compare" data-before-label="Mac window (20 Nov)" data-after-label="Steam Deck 1280x800 (30 Nov)">
  <img src="/assets/2026-11-20/eternal-darkness-launcher-window.png" alt="Eternal Darkness launcher inside a macOS window from 20 November 2026">
  <img src="/assets/2026-11-30/eternal-darkness-steam-deck-package-launcher.png" alt="Eternal Darkness launcher packaged at 1280x800 for Steam Deck on 30 November 2026">
  <figcaption>Drag to compare the macOS desktop launcher (20 November 2026) against the unpacked Steam Deck build (30 November 2026).</figcaption>
</figure>

Controller bindings needed three cleanups because Steam maps the Deck's B button to Escape, turning A into pause and B into the recomp's own overlay. I disabled keyboard shortcuts while a controller is active, gated the Escape handler, and stripped a redundant binding so B closes the Tome properly. I also fixed a frame-offset mismatch in `ED_PAD_SCRIPT` after quicksave loads, turning an all-still Deck clip into one with 30 percent pixel motion. Everything ran over SSH against a saved fight, though, so long hand-played sessions, memory-card saves, first-launch disc translation, and real Windows 11 hardware are still left to test.
