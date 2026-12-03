---
project: Daily Story
title: Eternal Darkness Hits 60 on Steam Deck, IOMMU Tip Fails
summary: My Eternal Darkness port ran at 60 frames a second on a real Steam Deck, and a popular speed tip for local AI boxes measured as almost nothing.
format: longform
stats: Deck frame rate = 60 | Desktop Mode throttle = 20 Hz | Halogen change with IOMMU off = -0.2% to +0.9% | Published IOMMU claims = +5% to +38% | Login-listener crashes = 8576
---
Most of November 30 came down to one question: did a fix actually work, or did my tools just tell me it did? Eternal Darkness hit 60 frames a second on a real Steam Deck for the first time, while a popular local AI tuning tip turned out to be noise after warm-up and three scripts stopped reporting false greens.

## Eternal Darkness meets a real Steam Deck

Until today, all I could verify for the Deck was window geometry, because I didn't have hardware on the network. Putting the port onto a real unit settled the performance question, even if the [full project entry](/eternal-darkness/2026-11-30/) reads like an obstacle course.

Windows died under Proton with a graphics error, and my existing Linux binary wanted a newer glibc than SteamOS ships, so I rebuilt inside an Ubuntu 24.04 container on `strix1`. That build drew cleanly and picked up the Deck's built-in controls, only to stall at a flat 20 frames a second. I suspected the renderer until present timings pointed at KDE Desktop Mode throttling unfocused windows to 20 Hz. Under gamescope or fullscreen, frame presents landed every 16.6 to 18.9 ms at 60.01 Hz — right at the [Steam Deck's 1280 by 800, 60 Hz spec](https://www.steamdeck.com/en/tech).

| Way of launching | What happened |
|---|---|
| Windows build under Proton | Died with a graphics error |
| First Linux build | Refused to load, needed a newer system library |
| Rebuilt Linux build, Desktop Mode | Locked to 20 fps (unfocused window throttle) |
| Same build, fullscreen or gamescope | 60 fps, presents every 16.6 to 18.9 ms |

## The download I would've shipped was broken

Unpacking the 140 MB standalone archive (minus the 7.6 GB texture pack) caught a second trap: it wouldn't launch at all. Two interface libraries were missing because the packager only copied libraries passed as explicit paths on the link line and ignored ones linked by name. With that fixed, the launcher found the disc, read my slot-1 save, and held 60 under gamescope.

![The recomp launcher from the Deck package with Continue, New game, Load game, Options and Quit listed under the Eternal Darkness Recomp title](eternal-darkness-steam-deck-package-launcher.png)

*The launcher from the unpacked Deck package, captured 30 November 2026 at 1280 by 800, with both the disc and slot-1 save detected.*

Controller input needed three cleanups because Steam sends B as Escape, making A pause the game while B popped the recomp's own overlay; disabling keyboard shortcuts with a pad connected and cleaning up the Escape bindings restored normal Tome navigation. I also fixed `ED_PAD_SCRIPT`'s frame counter after quicksave loads, turning an all-still capture into 30 percent pixel movement. Because everything ran over SSH against a saved combat state, though, long hand-played sessions, memory-card saves, first-launch disc conversion, and real Windows 11 hardware remain untested (see [the November 20 groundwork](/eternal-darkness/2026-11-20/) for how the ports came together).

## The IOMMU tip that didn't pay

In the lab, I put a common Strix Halo recommendation to the test: turn off the IOMMU in firmware and local models supposedly jump ahead, with one guide claiming [up to a 37% speedup](https://thefrontierlab.ai/strix-halo-tuning-part-two-iommu/). I ran controlled A/B passes on `strix2` (detailed in [the full IOMMU write-up](/strix-halo-iommu/2026-11-30/)).

| Engine | Prefill, off vs on | Generation, off vs on |
|---|---:|---:|
| Halogen, my main engine | -0.2% to +0.7% | +0.3% to +0.9% |
| llama.cpp on ROCm | -1.1% to +0.7% | +0.1% |
| llama.cpp on Vulkan | +1.7% to +3.4% | +3.5% to +5.9% |

![Grouped bar chart contrasting published Strix Halo IOMMU claims up to +37.5% against measured strix2 peaks of +3.4% to +5.9% on Vulkan and under +1% on Halogen and ROCm](strix-halo-iommu-claims-vs-measured-2026-11-30.svg)

*Published Strix Halo IOMMU claims vs. strix2 paired warm measurements captured 30 November 2026.*

Anything inside a percent is run-to-run noise on these boxes, and Vulkan's modest 3.5 to 5.9 percent bump isn't worth the collateral damage. Disabling the IOMMU broke the USB4 links between my two Bosgame boxes until I turned it back on — I didn't test whether a kernel-only boot flag avoids that — and made the encrypted disk hang on reboot without opening automatically, which looks just like a dead headless server.

![A Terminal window listing llama.cpp and Halogen speeds with the IOMMU on and off, and the percentage difference for each test](iommu-ab-results-terminal.png)

*The comparison printed in Terminal on 30 November 2026 from saved benchmark runs, comparing IOMMU off against on.*

Worse, I nearly published a bogus 3 to 5 percent regression headline before realizing the "off" run had simply started cold after rebooting; one warm-up pass wiped out the gap.

![The firmware CPU Configuration page with IOMMU (AMD-Vi) set to Disabled and the other options Enabled](strix2-bios-iommu-setting.jpg)

*The firmware CPU Configuration screen on strix2, photographed 30 November 2026 during the IOMMU-off half of the test.*

## Tools that lied politely

Three separate projects spent the day catching their own false greens:

- **Butcher Bay:** [My Mac conversion](/escape-from-butcher-bay/2026-11-30/) stopped trusting engine load flags and started stamping a 72-byte live-level check next to every dumped frame. That immediately exposed `Abbott` as a false pass, proved two previously written-off levels actually draw geometry under warp, and left `Pa2_Rail`'s odd brightness spike as an open puzzle (the shadow-cost numbers from [29 November](/escape-from-butcher-bay/2026-11-29/) are still retracted).
- **mac-bin & Voice by Default:** Testing [the mac-bin restore kit](/mac-bin/2026-11-30/) on a blank macOS 27.2 VM caught untrusted Homebrew 7 taps, a `mas` hang on Xcode, a misnamed mini package list skipping 79 tools, and a login-listener that had crashed 8,576 times parsing an error string as an address. Meanwhile, [Voice by Default](/coding-voiceby-default/2026-11-30/) fixed a 25-to-38-second cold dictation stall by moving its 2.2 GB speech model off USB onto the internal SSD (0.45 s load) and fixed a health check whose pipeline swallowed `FAIL` exit codes.
- **DeepSeek Harness:** As covered in [today's remote-access article](/deepseek-harness-remote-access/2026-11-30/), an expected public 401 proved the auth gate worked, while the real bug was a launch URL leaking a live credential into logs until the wrapper began redacting it.

## Where this leaves tomorrow

Half of today's fixes had nothing to do with app features — they were about replacing tools that reported success when a window was throttled, a benchmark was cold, a shell pipeline masked an error, or a game engine hadn't actually drawn the frame. Note too that the MacBook source receipt was partial today with a few unreadable checkouts, so this is the slice of the day I could verify directly. With the instruments finally telling the truth, tomorrow's tests on both the Deck and the lab boxes should actually hold up.

## Sources

- [Steam Deck tech specs](https://www.steamdeck.com/en/tech), opened 1 December 2026 for the 1280 by 800 display and 60 Hz panel numbers.
- [The Frontier Lab on the IOMMU](https://thefrontierlab.ai/strix-halo-tuning-part-two-iommu/), opened 1 December 2026 to verify the title and link; I didn't re-read its benchmark methodology tonight.
- [Linux kernel documentation on USB4 and Thunderbolt](https://docs.kernel.org/admin-guide/thunderbolt.html), opened 1 December 2026.
- Project measurements come from the 30 November entries linked above ([Eternal Darkness](/eternal-darkness/2026-11-30/), [Butcher Bay](/escape-from-butcher-bay/2026-11-30/), [mac-bin](/mac-bin/2026-11-30/), [Voice by Default](/coding-voiceby-default/2026-11-30/), [Strix Halo IOMMU](/strix-halo-iommu/2026-11-30/), and [DeepSeek Harness](/deepseek-harness-remote-access/2026-11-30/)).
