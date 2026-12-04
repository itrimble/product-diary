---
project: Escape from Butcher Bay
title: Butcher Bay on Linux Jumps From 2 to About 50 FPS
summary: A fix to how my Linux build reads depth information lifted the first level from about 2 frames a second to about 50, though the picture isn't proven right.
stats: First-level frame rate = ~2 to ~50 fps | Files audited = 701 | Symbols indexed = 10,287 | Identical-body groups = 149
---
My Linux build of Escape from Butcher Bay, the one aimed at the Steam Deck, went from crawling at about 2 frames a second on the first level to about 50. That's the difference between a slideshow and something I could nearly play. I'm not calling it fixed. The frame I captured afterwards still looked like a loading or menu screen rather than the level, so I don't yet know that the game is drawing the right thing, only that it stopped choking.

The slow part was a depth-buffer export. When I turned on the fixed-depth option on the Linux graphics driver, the game crashed inside it, because the framebuffer used for the readback had no colour attachment and the driver wouldn't read from it. The fix reads the packed depth values directly instead. On the first level the ordered draws that used the slow path disappeared. Twenty-four stencil-only draws remained.

The Linux test run exposed one more gap earlier in the day. The game died at startup in the device-setup call until my instruction decoder learned the x86-64 form of the TEST instruction that takes a constant. The decoder now handles those forms, including how they set flags.

The rest of the day was housekeeping that matters for the next few weeks. I added a repo map and a static drift audit, which scanned 701 hand-written files and 10,287 symbols and reported 107 dead static functions, 149 groups of functions with identical bodies and 10 calls that cross subsystem boundaries. It's a report, not a to-do list; nothing in it has been deleted or confirmed as dead on a real build. I also added a gated pipeline that proposes function names by comparing profiler dumps against known symbols, wrote it into the roadmap, and expanded the guidance file for coding agents.

I haven't run any of this on the Steam Deck itself yet; every number above comes from my Linux desktop.
