---
project: Escape from Butcher Bay
title: Butcher Bay on Linux Reaches Four Levels by Level Select
summary: My Linux build of Escape from Butcher Bay jumped into four different levels this morning, though the picture sits off to one side of its window.
stats: Levels reached = 4 of 39 | Mods loaded = 0 | Runs = 4, about a minute each
---
My Linux version of Escape from Butcher Bay visited four of its levels this morning on one of my lab computers. It booted, sat through the opening, then used the game's own level select to jump into a hangar, a room of cryo pods and an apartment. In the first level the camera turned when a script pushed the stick. Nobody played it by hand, the picture fills only the left two-thirds of the window, and one door has a dark patch the Mac version doesn't show.

The mod loader split from last night merged at 9:41 am, but the four runs came minutes later and weren't a test of it. Every log opens with zero mods loaded, so this is the stock game, and the log doesn't name the binary, so I can't prove the runs used the merged code. The box is a Ryzen AI Max+ 395 machine on Omarchy. Each run waits about 40 seconds, drops a level name in a hotkey file, and the port's switcher turns that into the game's `campaignmap` command.

![A Butcher Bay tutorial bridge after the camera turned, with a Help prompt showing a B button icon](butcher-bay-dream-look-right-help-prompt-20261209.png)

*The tutorial level on the Linux box after a scripted stick push, 9 December 2026 at 9:43 am, cropped to the game's picture. The camera has turned off the bridge.*

The pad log doesn't print stick values, so the evidence for the camera turn is the before and after frames, which have different checksums. The dark rectangle on the Hangar door isn't in last night's Mac sweep, but that sweep loaded the widescreen plugin and this run didn't, so I can't blame the Linux renderer yet.

![Grey cryo pods with glowing blue windows in the Cryo Pyramids level](butcher-bay-cryo-pyramids-pods-20261209.png)

*The Cryo Pyramids level on Linux, 9 December 2026 at 9:44 am, cropped. The pods drew cleanly.*

New-frame rates right after the warp ran from 20.95 to 32 a second, from one to three samples per level, so they aren't benchmarks. Abbott's Apartment stalled on the Mac last night and kept drawing here, which makes it the first level I'd rerun on the Mac. Next up: centre the picture, look at that door against the original, and rerun with mods loaded.
