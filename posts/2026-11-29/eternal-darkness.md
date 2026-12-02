---
project: Eternal Darkness
title: Eternal Darkness Gets a Handheld-Sized Window on Mac
summary: My Eternal Darkness conversion now keeps its menus readable at Steam Deck size, and a Linux machine drew the game for the first time.
---
My Eternal Darkness conversion won't open smaller than a handheld screen anymore, because its menus started overlapping below that threshold. Everything fits cleanly at Steam Deck dimensions, and the Linux build also drew its first frames in my lab today. I don't own a Deck yet, so none of today's checks prove the game runs on actual Valve hardware.

Sizing the launcher, options, Controls, and Button Mapping screens at 1280 by 800 showed every footer hint and version string intact. Stepping down to 960 by 600 stayed legible, whereas 640 by 480 pushed the footer straight into the page and clipped the version line. Startup now enforces a 960 by 600 floor even when a smaller dimension sits in the config file, which I confirmed by launching cleanly from a 640 by 480 setting, and I rebuilt the 64 MB Windows package to match.

![The launcher in a 1280 by 800 window with disc, New game, Options and Quit](eternal-darkness-launcher-deck-size.png)

*The launcher in a 1280 by 800 window on 29 November 2026, matching a Steam Deck panel with the footer and version line intact.*

Over on `strix1`, a fresh Linux build compiled in roughly five minutes and dumped the Poe screen at 57 frames a second over Vulkan on its Radeon GPU. Because that desktop's tiling compositor forced the window into a 922 by 980 column, I couldn't test a true 1280 by 800 layout there, and a scripted pause press during the mansion walk failed to open the menu.

Back on the Mac mini, 45 gameplay samples through the hall held a steady 60 frames a second without encountering a creature, leaving the zombie fight at 1440p from [November 28](/eternal-darkness/2026-11-28/) as my only measured combat pass (alongside the [earlier 4K and Apple TV work](/eternal-darkness/2026-11-20/)). I dropped the planned 4K test on my 165 Hz monitor after realizing the panel is 1920 by 1080, and real Deck hardware, Game Mode, gamepad navigation, and Proton are all still waiting for a physical Deck.
