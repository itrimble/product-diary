---
project: Daily Story
title: Eternal Darkness Hits 60 on Steam Deck, IOMMU Tip Fails
summary: My Eternal Darkness port ran at 60 frames a second on a real Steam Deck, and a popular speed tip for local AI boxes measured as almost nothing.
format: longform
stats: Deck frame rate = 60 | Desktop Mode throttle = 20 Hz | Halogen change with IOMMU off = -0.2% to +0.9% | Published IOMMU claims = +5% to +38% | Login-listener crashes = 8576
---
Most of what I did on 30 November came down to one question: did the thing actually work, or did something tell me it had? My Eternal Darkness conversion ran on a real Steam Deck for the first time and held 60 frames a second. A firmware tip for local AI machines did close to nothing. Both stories ended up being about checking the checker.

## Eternal Darkness meets a real Steam Deck

Until today I could only vouch for the Deck's screen size. A Deck was on my network this time, so I put the port on it. The [full entry is here](/eternal-darkness/2026-11-30/), and it is a mixed report.

The first runs were ugly. The Windows build died under Proton with a graphics error. My Linux build wanted a newer system library than the Deck ships, so I rebuilt it inside an Ubuntu 24.04 container on strix1. That version drew, found the controller and crawled at exactly 20 frames a second.

I suspected the renderer. It was the desktop. Desktop Mode throttles a window that is not in focus to 20 Hz. Launched fullscreen, or under gamescope, presents landed every 16.6 to 18.9 ms and the in-game counter read 60. The Deck's own screen is [1280 by 800 at 60 Hz, per Valve's spec page](https://www.steamdeck.com/en/tech), and fullscreen measured 60.01 Hz.

| Way of launching | What I saw |
|---|---|
| Windows build under Proton | Died with a graphics error |
| First Linux build | Refused to load, needed a newer system library |
| Rebuilt Linux build, Desktop Mode | Exactly 20 frames a second |
| Same build, fullscreen or gamescope | 60 frames a second, presents every 16.6 to 18.9 ms |

The 20 was a window rule, not a performance problem. I would have spent a day tuning the wrong thing if the present times had not said so.

## The download I would have shipped was broken

Then I unpacked the release folder the way a player would: 140 MB, no 7.6 GB texture pack. It would not start. Two interface libraries were missing. The packaging script only copied libraries that appear on the link line as paths, and these two were linked by name. The script copies them now.

With that fixed, the launcher found the disc, showed my slot 1 save and drew at 60 under gamescope.

![The recomp launcher from the Deck package with Continue, New game, Load game, Options and Quit listed under the Eternal Darkness Recomp title](eternal-darkness-steam-deck-package-launcher.png)

*The launcher from the unpacked Deck package, captured 30 November 2026 at 1280 by 800. Note that the disc and the slot 1 save are both found, which they were not before the packaging fix.*

Buttons took three fixes. Steam's layout sends the pad's B as Escape, so A paused the game and B opened the recomp's own overlay. I stopped keyboard actions while a controller is connected, gated the Escape check and removed a third mapping. B now closes the game's Tome as it should. My first scripted Deck clip came out as stillness because the scripted pad counted frames from the wrong starting point after a quicksave load. The next clip showed 30 per cent of pixels moving.

What I did not verify: a long play session by hand, any in-game save, the first-launch path where the Deck translates the player's disc, and Windows 11 on real hardware. The measurements came over SSH from a saved fight, not from play. Earlier Deck groundwork is in [the 20 November entry](/eternal-darkness/2026-11-20/).

## The IOMMU tip that did not pay

The other long piece of the day was a test of a tip that appears in several Strix Halo guides: switch off the IOMMU, the memory-translation feature, and local AI models get faster. One write-up claims [a 37% gain](https://thefrontierlab.ai/strix-halo-tuning-part-two-iommu/). I ran my own A/B on one of my two Bosgame boxes. The [full article is here](/strix-halo-iommu/2026-11-30/).

| Engine | Prefill, off vs on | Generation, off vs on |
|---|---:|---:|
| Halogen, my main engine | -0.2% to +0.7% | +0.3% to +0.9% |
| llama.cpp on ROCm | -1.1% to +0.7% | +0.1% |
| llama.cpp on Vulkan | +1.7% to +3.4% | +3.5% to +5.9% |

Anything inside about 1% is noise on these machines. Vulkan got a real but small gain. The setting stays on.

![A Terminal window listing llama.cpp and Halogen speeds with the IOMMU on and off, and the percentage difference for each test](iommu-ab-results-terminal.png)

*The comparison as a Terminal window printed it on 30 November 2026, read straight from the saved benchmark files. The last column is "off" against "on".*

I nearly published the wrong answer. My first "off" run looked 3 to 5% slower across the board, a nice contrarian headline. It was just the engine freshly loaded after a reboot. One warm-up pass closed the gap.

The firmware switch also broke the two cables joining my boxes until I flipped it back. I did not test the links with only the kernel parameter changed. And the disk would not open by itself on the first reboot, which looks identical to a dead machine when no monitor is attached.

![The firmware CPU Configuration page with IOMMU (AMD-Vi) set to Disabled and the other options Enabled](strix2-bios-iommu-setting.jpg)

*strix2's firmware CPU Configuration page, photographed on 30 November 2026 during the "off" half of the test.*

## Butcher Bay stops trusting the game

My Mac conversion of Escape from Butcher Bay got a test-tool change rather than a player-facing one. The [entry](/escape-from-butcher-bay/2026-11-30/) explains it. The old signal meant the engine said it had finished loading a level, which says nothing about the frame on screen. Each saved frame now carries a short note with the live level name and whether a load is still open, and a script fails the run if they disagree.

Three results changed. The first level was a false pass. Two levels I had written off do draw geometry. One bright level, Rail, I cannot explain. The ray-traced shadow cost is still unmeasured after [the withdrawal on 29 November](/escape-from-butcher-bay/2026-11-29/). I did not recapture the day's picture set.

## mac-bin and Voice by Default

The [mac-bin restore kit](/mac-bin/2026-11-30/) met a blank macOS 27.2 virtual machine and failed quietly in several places. Homebrew 7 refused software from sources it was not told to trust, and the App Store installer sat on Xcode for an hour with no Apple ID instead of failing. The mini's package list had been named after its old machine name, so a restore skipped 79 packages. A login-listener on the mini had crashed 8,576 times because it took an error message for an address. I did not test a real bare-metal restore.

[Voice by Default](/coding-voiceby-default/2026-11-30/) fixed a slow first dictation. The speech model was loading from a USB drive at about 115 MB a second, so the first sentence stalled for 25 to 38 seconds. From the internal SSD it loads in 0.45 seconds. The health check there had been lying too: it counted failures inside a pipeline, so a FAIL never reached the exit code. Other Macs and microphones are untested.

## Remote access for DeepSeek Harness

The [other long article](/deepseek-harness-remote-access/2026-11-30/) covers my remote DeepSeek workspace. A 401 on the public address was the gate working. The real defect was a launch address carrying a live credential in a log, so a wrapper now redacts it. The six stale profile warnings and off-site recovery are still open.

## What I would tell you

A green light is a claim, not a result. Check the frame, the present times or the exit code yourself.

Measure a tuning tip on your own box, warm, on the same day, before you accept its percentage. Test the thing the way a player or a blank machine meets it, because mine failed that test twice today.

Coverage was incomplete. The MacBook receipt was partial and some checkouts could not be read, so this is the part of the day I could see.

## Sources

- [Steam Deck tech specs](https://www.steamdeck.com/en/tech), opened 1 December 2026, for the 1280 by 800 display and 60 Hz figure.
- [The Frontier Lab on the IOMMU](https://thefrontierlab.ai/strix-halo-tuning-part-two-iommu/), opened 1 December 2026; I confirmed the page exists and its title, and I did not re-read its benchmarks tonight.
- [Linux kernel documentation on USB4 and Thunderbolt](https://docs.kernel.org/admin-guide/thunderbolt.html), opened 1 December 2026.
- My own project entries linked above, which are the record for every measurement here.
