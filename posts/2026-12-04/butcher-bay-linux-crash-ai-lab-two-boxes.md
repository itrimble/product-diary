---
project: Daily Story
title: Butcher Bay Linux Crash Fixed as My AI Lab Splits Work
summary: My Linux build of Escape from Butcher Bay stopped crashing and lost a fake 60 fps, while my AI lab learned to share jobs across two PCs.
format: longform
stats: Butcher Bay in-level speed = 1.77 new fps | Old GLES path = 60 flips, 0 new frames | Functions named = 362 of 2,871 | Lab boxes sharing work = 2
---

Escape from Butcher Bay, the game I'm converting to run on Linux, no longer crashes when it loads its first level. The same debugging session also took away a number I'd been proud of: the smooth sixty frames a second I'd measured there was one picture shown over and over. Meanwhile my AI lab started sharing work across both of its mini PCs.

The Butcher Bay story is the one with a real surprise in it, so it gets most of this piece. The lab routing change was the biggest piece of plumbing. Eternal Darkness and DeepSeek Harness each got a smaller step, and I'll say plainly where I haven't tested any of it. The [weekly roundup](/weekly-roundup/2026-12-04/) and the [filelabel article](/filelabel-local-ai-file-labels/2026-12-04/) were already published that morning, so I'm leaving them alone here.

## Butcher Bay: the 60 fps that never moved

I warp straight into the tutorial level with a launch flag, because replaying the intro every time gets old fast. On the older renderer, which speaks the mobile flavour of OpenGL, that warp worked and the window kept flipping at sixty a second. It looked like a healthy baseline to measure the new renderer against.

It wasn't one. The game's present log prints two numbers every ten seconds, how often the display flipped and how often the picture actually changed, and on the old path the second one read zero in all nine samples. The window was a flat brown rectangle being redrawn sixty times a second.

![A flat brown game window from Escape from Butcher Bay on Linux, every pixel the same colour](butcher-bay-gles-stale-frame-20261204.png)

*The game area inside the tutorial level on the old renderer, captured on 4 December 2026 on my Linux desktop. Every pixel is the same brown, which is what was being flipped sixty times a second.*

The full write-up with the debugging detail is in [the long entry on the crash fix](/butcher-bay-linux-crash-fixed-fake-60-fps/2026-12-04/). The short version is that the new renderer, which uses desktop OpenGL through Mesa on a Radeon RX 6600 XT, segfaulted every time the level loaded, and both causes were mine. One was a buffer that was too small: a draw that only touched the stencil still marked the whole 640 by 480 surface for a depth export, which wrote 1,228,800 bytes into a buffer holding 926,720. The other was a leftover setting. My uploads told OpenGL that rows were 1,280 pixels wide and never reset it, so the next, tightly packed upload got read with the wrong spacing and ran off the end. The [Khronos reference page](https://registry.khronos.org/OpenGL-Refpages/gl4/html/glPixelStore.xhtml) says the row length applies whenever it's above zero, which is exactly the trap.

I proved it without the game. A 70-line test program uploads a depth-stencil texture three times on the same driver: row length zero works, 640 works, 1,280 segfaults and exits 139. That ruled out Mesa, which is a relief, because I'd spent two days suspecting it.

![The Starbreeze Studios sun logo in the Escape from Butcher Bay game window during boot](butcher-bay-desktop-gl-precrash-frame-20261204.png)

*The boot logo from an early desktop OpenGL build, captured on 4 December 2026 in the same minute that run's log ended in a core dump. Boot was fine. The crash came when the level loaded.*

### What the fixed build does

After both fixes I ran it for 170 seconds, about 110 of them in the level. No crash, no OpenGL errors. Speed is the ugly part.

| Path | Tutorial level | Reading |
|---|---|---|
| Old mobile-OpenGL renderer | 60.00 flips/s, 0.00 new frames/s | One stale picture |
| Desktop OpenGL before the fix | Crash on entering the level, twice | No frames at all |
| Desktop OpenGL after the fix | 1.77 new frames/s on average | Slow, but every frame is new |

That's 1.75 to 1.80 across ten samples, so it's steady, and it's still not a game. About 1,400 draws go through the renderer per frame, and the log shows around 0.3 ms of overhead each, which works out to roughly 420 of the 570 ms a frame takes. The card sat at 17 to 26 percent busy, so it's waiting, not working. The run counted 48,641 depth readbacks and 87,809 stencil readbacks, each one the renderer asking the card a question and standing there until it answers. That's my lead for tomorrow. I haven't profiled which draws need those readbacks, so it's a suspect and not a diagnosis.

![A dark interior in the Escape from Butcher Bay game window with a lattice gantry, silhouetted structures and a white Help prompt](butcher-bay-dream-inlevel-frame-65s-20261204.png)

*The game window 65 seconds into a run in the tutorial level, captured on 4 December 2026 and cropped to the game area. The gantry and blocky structures are drawn; the lower half is near black.*

![The same dark interior with a small round button icon now beside the Help prompt](butcher-bay-dream-inlevel-frame-85s-20261204.png)

*The same view 20 seconds later, also captured on 4 December 2026. The camera hasn't moved, but a round button icon has appeared beside the Help prompt, so the picture really does update. That screenshot run was a little slower, 1.50 to 1.55 frames a second.*

It's a dark, mostly black level, and it's an unimpressive screenshot. It's also the first time I've had a frame from this path that I can prove changed.

### A correction to yesterday

[My entry from 3 December](/escape-from-butcher-bay/2026-12-03/) said the first level went from about 2 frames a second to about 50. I went back to that log. The 50 was real new frames, but that run didn't use the warp, it opened the game's opening-area files rather than the tutorial level, and it ran the older renderer. Different scene, different renderer, so it doesn't compare to today's 1.77. I'd trust today's number for this level.

None of this ran on a Steam Deck. It's all my desktop, which means the handheld target from [the Steam Deck story](/golfprompt-butcher-bay-steam-deck-handheld-day/2026-12-01/) is still a hope, not a result.

### The quieter work: naming 362 functions

Most of the evening, in commit terms, went somewhere less visible. The game shipped with every function name stripped, so I recover its class tables from the retail image, line each method slot up against profiler captures and name a function only where the slot, the body and the declaration all agree. About 25 commits landed between 4:49 pm and midnight, and the labels now cover 362 of the 2,871 functions I've seen running (12.6 percent). [The labelling entry](/escape-from-butcher-bay/2026-12-04/) has the per-subsystem passes.

Some of those commits were corrections. Thirty-nine functions I'd filed under the exception log class weren't its. A rule I'd marked solved wasn't. At midnight I cut a lighting table that had grown to 87 rows for a class with 19 slots, because my walker ran on into the data after it. Only 4 of 230 classes are fully solved. I haven't built or run the game against any of these names, since they're labels in a table that change nothing a player sees.

## AI Benchmark Suite: two boxes, two workers

My AI lab has two mini PCs, strix1 and strix2. Until today I treated them as one big machine and a spare. The same Halogen coding model, 114 GB of it, now runs on both, and a router in front sends each new conversation to the box with fewer requests in flight. A conversation that's already started stays where it began, because that box has its prompt cached, until the box has four requests going.

![The BenchmaXXer AI Models page showing the same Halogen model marked Running on both strix1 and strix2](aibenchmarksuite-halogen-running-on-both-boxes.png)

*The lab dashboard's AI Models page on 4 December 2026. Both machines show the Halogen model as Running, with about 92 GiB of GPU-addressable memory free on strix1 and 91.5 on strix2.*

One thing I'd flag: that screenshot is the only check I made of the routing. The entry records the design and the deploy, and I haven't measured whether jobs actually finish sooner. The deploy also hit one bug on the way, a launchd restart that failed with an input/output error until the script learned to wait for the old router to let go.

The dashboard, BenchmaXXer, picked up about twenty changes around it. The Overview machine cards were rebuilt, and there are new pin and split switches, a Serving view in Rankings and a new Industry theme in light and dark. The runs explorer listed 117 runs but counted 113 until aborted runs were included. The last commit of the night fixed concurrent pin and split writes racing each other, using a lock and a test of 20 rounds. The [full entry](/aibenchmarksuite/2026-12-04/) has the rest.

There are three write-ups sitting in that repository as drafts, including a two-box job race. I haven't checked their numbers against the raw runs, so none of them is quoted here.

## Eternal Darkness: a fallback I can't test yet

My Eternal Darkness conversion needs somewhere to run on Windows, and the machine I use for that is a virtual one with no real graphics card. It refused to show anything. The [Eternal Darkness entry](/eternal-darkness/2026-12-04/) walks through two separate problems.

The first was the VM itself: it wouldn't power on because my hand-written configuration had no PCIe root ports, and the guest's slot space is small. Adding ports 4 to 7 and switching the network card to an e1000e fixed that. It then stopped at the firmware menu with no keyboard, because an earlier attempt had stripped the USB devices out, which I'd done myself, and put back. I got the first one wrong twice.

The second is the picture. The guest has no Direct3D 12 device, so the graphics layer hands the game a null adapter and it aborts creating its first buffer. Microsoft's [WARP software rasteriser](https://learn.microsoft.com/en-us/windows/win32/direct3darticles/directx-warp) can draw on the processor, but only if the request asks for it, and mine never did. The game now asks for hardware first and the fallback second. What I've verified is narrow: the Mac build compiles and a 14-second run drew the intro at 59 to 60 frames a second, so the hardware path didn't regress. WARP itself is untested, and the external disk holding the VM returned "Operation not permitted" to everything started in that session until I grant it access.

## DeepSeek Harness: the model list stops being hand-kept

DeepSeek Harness, my remote coding workspace, used to need me to keep its model list current by hand. Now it asks the lab's live catalogs what's loaded and reconciles. Three commits did it: the discovery code, a hardening pass so an interrupted or malformed catalog fetch leaves the last good list alone, and an evening fix because the mini's router reports its status in a newer shape that the older reader rejected. A flint alias now maps Halogen's engine name onto the preset I actually use.

The commits carry their own tests, but I didn't re-run them tonight. The honest check comes when the benchmark queue starts swapping models on the boxes and I see whether the picker follows. See [the DeepSeek Harness entry](/deepseek-harness/2026-12-04/).

## Where this leaves tomorrow

The survey for the day was incomplete: the MacBook's receipt was partial, so I can't tell you the rest of the fleet was quiet. I also left out Golfprompt scene drafts, dependency bumps and a few projects with uncommitted work I couldn't confirm as finished.

What I take from today is that two of the four stories were about a number I had to stop trusting. Sixty flips a second meant nothing, and a model list I maintained by hand was only ever as good as my memory. Tomorrow's work follows from that. Butcher Bay needs a profile of those 136,000 readbacks, since 1.77 frames a second is an honest number, not a good one. The lab needs a day of benchmark swaps to show whether two workers beat one, and the Eternal Darkness VM needs its disk permission before WARP gets its first real test.

## Sources

Pages I opened on 5 December 2026 while writing this:

- [glPixelStore, OpenGL 4 reference pages (Khronos)](https://registry.khronos.org/OpenGL-Refpages/gl4/html/glPixelStore.xhtml), for how the unpack row length setting is defined and applied to later uploads.
- [Windows Advanced Rasterization Platform (WARP) Guide (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/win32/direct3darticles/directx-warp), for what WARP is: Microsoft's software renderer for Direct3D.

The measurements, logs and commit counts come from my own project entries for 4 December 2026 and the runs they describe. I didn't re-run any of them for this story.
