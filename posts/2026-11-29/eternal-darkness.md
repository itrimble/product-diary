---
project: Eternal Darkness
title: Eternal Darkness Gets a Handheld-Sized Window on Mac
summary: My Eternal Darkness conversion now keeps its menus readable at Steam Deck size, and a Linux machine drew the game for the first time.
---
My Eternal Darkness conversion now refuses to open smaller than a handheld console's screen, because its menus fell apart below that. At the size of a Steam Deck panel everything fits. On the Linux computer in my lab, the game drew for the first time. I do not own a Deck, so none of this proves the game works on one.

The menu problem showed up when I opened the launcher, the options pages, Controls and Button Mapping at 1280 by 800. All of them fit, footer and version line included. At 960 by 600 they still read. At 640 by 480 the footer ran into the page and the version line was cut off. The window now has a floor of 960 by 600, and a smaller size in the settings file is raised to that at startup. I tested a 640 by 480 setting and the launcher opened clean at 960 by 600. The Windows package was rebuilt with the change, 64 MB.

![The launcher in a 1280 by 800 window with disc, New game, Options and Quit](eternal-darkness-launcher-deck-size.png)

*The launcher in a 1280 by 800 window on 29 November 2026, a Steam Deck's panel size, with the footer and version line fully visible.*

The Linux build came up on strix1, one of my two lab boxes. A fresh build took about five minutes, and a frame dump of the Poe screen came back at 57 frames a second through Vulkan on its Radeon chip. The compositor on that desk tiled the window into a 922 by 980 column no matter what the game asked for, so I could not check a true 1280 by 800 window there. A pause menu press during the mansion hall walk did not open the menu either, so that frame is the hall alone.

What I did not verify: Deck hardware, Steam's Game Mode, the pad, and the Windows route Proton uses. A wander through the hall on the Mac mini held 60 in all 45 gameplay samples, but no creature appeared, so the one measured fight is still the zombie at 1440p from the [previous entry](/eternal-darkness/2026-11-28/). I also dropped the idea of a 4K pass on the 165 Hz screen: that panel is 1920 by 1080, so the combination does not exist on this desk.
