---
project: Daily Story
title: StatBar Fixes a 32.5 GB Promise While SnapDog Records
summary: StatBar fixed an inflated 32.5 GB cleanup estimate, SnapDog's Linux simulator learned to stop recordings, and OS Pi pushed 127 commits on Sunday.
format: longform
stats: OS Pi commits = 127 | StatBar claimed = 32.5 GB | Default cache estimate = 18.7 GB | SnapDog Linux tests = 121
---

StatBar's Free Up Space dialog used to tell me a default cleanup would reclaim 32.5 GB—and taking that number apart on Sunday proved it couldn't keep the promise. While auditing every gigabyte down to honest APFS space, I also got SnapDog's Linux simulator to finalize Mac recordings on demand and landed 127 OS Pi commits pushing older Mac games further past boot.

## StatBar stops overpromising cleanup space

Scanning a screenshot of [StatBar's Free Up Space dialog](/statbar/2026-11-08/) showed 32,482,402,304 bytes hiding three incompatible buckets:

| Part of the 32.5 GB | Estimated size | How default cleanup actually treats it |
|---|---|---|
| Default caches (uv, pip, npm, Homebrew, Xcode) | 18.7 GB | Selected by default; scan estimate only |
| Optional Hugging Face and Playwright downloads | 1.4 GB | Excluded unless checked manually |
| Whole simulator `Devices` folder | 12.3 GB | Retained by erase commands |

Counting the `Devices` folder as recoverable misled anyone reading the footer because erasing keeps simulator devices and runtimes intact. Meanwhile, total free space used macOS "important usage" capacity (`48.7 GB`) instead of real APFS space (`43.59 GB` via `diskutil`), and runtime sizes represent installed image weight, not guaranteed reclaimable bytes. I separated default totals from optional caches, fixed missing folders so they stop counting as `0`-byte successes, and picked up where [1 November's size work](/statbar-disk-map-hisense-podcasts-snapdog-bugs/2026-11-01/) left off. One caveat stays open: Build Fleet passed the cleanup suite on Mini and Neo passed syntax checks, yet a memory-headroom build lock kept the new `.app` off my screen overnight and I ran a read-only audit without deleting files. An inflated estimate is worse than a stingy one because your own utility ends up crying wolf.

## SnapDog Linux learns how to finish what it records

Until Sunday, [SnapDog's Linux test harness](/snapdog/2026-11-08/) on macOS could start capturing video without any way to stop cleanly—macOS withheld Screen Recording permissions from the underlying Python interpreter, and interrupting Peekaboo's live stream dropped the MP4. Switching Start to Peekaboo's action wrapper lets Stop plant a marker file so Peekaboo exits normally and flushes a valid MP4 (capped at 180 seconds; audio, camera, and click-ripple paths remain native).

![SnapDog's Mac settings showing recording format choices and GIF export options](snapdog-mac-recording-settings-nov6.png)

*SnapDog's Mac General settings, captured on 6 November 2026 (two days before Sunday's Linux work) to reference the recording and GIF controls.*

Measured on my Mac mini (`ffprobe` verified plus frames inspected by eye): full-screen hit `1920x1080` H.264 (`34` frames, `1,375,844` bytes), a `500x400` region hit `64` frames, Linux tests cleared `121` checks, and Arch reinstalled cleanly (`35` files, `0` altered) alongside container checks on `0.2.66` DEB (`171,500` B), RPM (`181,689` B), and Arch (`213,369` B). Note what isn't done yet: captures film the visible screen rectangle (a test Safari clip caught a dialog sitting on top), pause/resume, audio, camera, runs past 180 seconds, and GUI execution inside containers or on Neo (rejected by launch review) stay untested, and all changes sit uncommitted in my working copy.

![SnapDog's Mac capture settings with display, window and region capture options](snapdog-mac-capture-settings-nov6.png)

*SnapDog's Mac Capture settings from 6 November 2026 showing native capture layout references alongside Sunday's work.*

Two things stopped me from calling any of this shipping software on Sunday night: first, an unbuilt binary sits behind local memory rules until I actually watch its footer update on screen, and second, `ffprobe` decoding test shapes on a headless Mac isn't the same test as running Linux desktop sessions by hand.

## OS Pi puts 127 commits behind older games

Over in [OS Pi](/macos9port/2026-11-08/), 127 commits across feature branches walked missing classic Mac calls forward one fault at a time: *Glider PRO* loads saved houses cleanly through custom-item dialogs and sizes allocations from real resource bounds instead of throwing false out-of-memory alerts, while *Castle of Dr. Brain* reaches opening scenes after region, font-metric, palette-animation, low-memory clock, and regression-tested volume-info fixes. Extensions Manager, Bluetooth preferences, Font Book (read-only opt-in host font list), guarded guest heaps, private local interaction telemetry (`23:14`), and Quake III Arena menu polish landed alongside it—though real Bluetooth hardware, end-to-end test runs on the final tip, and [Wednesday's doubled-music bug](/macos9port/2026-11-04/) remain unverified.

![An OS Pi desktop with a Finder window, a shortcuts panel and a hardware keyboard below](os-pi-desktop-keyboard-tablet-render.png)

*An OS Pi tablet-layout asset modified 6 November 2026 showing desktop chrome and on-screen keyboard ergonomics.*

Elsewhere, [Build Fleet](/build-orchestration/2026-11-08/) swept multi-day changes into one giant Sunday commit—disk reclaim, mobile-app Linux builders, Mac status menus, and retry-invariant ticket hashes—despite stale test notes (`434` tests on Omarchy in `27.38 s` prior to final edits), a missing Cursor key on the Mini, six open acceptance gates, and an untested build 10.

## Where Sunday leaves Monday's test queue

High commit counts can flatter you right into forgetting nothing shipped to a store and three major pieces—StatBar's rebuilt footer, SnapDog's uncommitted pause/window recorder, and OS Pi's merged branches—still hadn't run cold from scratch. Next up: giving SnapDog Linux a proper pause button and single-window isolation without dragging stray Mac dialogs into the frame.

## Sources

- [StatBar product site](https://statbar.remnantsecurity.com) and [Gumroad storefront](https://remnantsecurity.gumroad.com/l/statbar), opened 9 November 2026 to cross-check public disk-cleanup wording against Sunday's audit.
- [SnapDog product site](https://snapdog.remnantsecurity.com/), opened 9 November 2026 while checking desktop feature parity against Linux build `0.2.66`.
