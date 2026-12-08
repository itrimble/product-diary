---
project: Escape from Butcher Bay
title: Butcher Bay Runs at 60 FPS on a Steam Deck in a Test
summary: My Butcher Bay port ran the first level for two minutes on a Steam Deck at about 60 frames a second, after I fixed a random crash and a stretched picture.
stats: Deck run length = 120 s | Frame rate = 59.8 to 60.05 fps | Crash guard hits on desktop = 2 | Commits = 20
---
My Butcher Bay port finally ran on a Steam Deck the way I'd hoped. On Monday it played the first level for two minutes at close to 60 frames a second, with no crash and with the widescreen picture filling the whole 1280 by 800 screen instead of sitting in black bars. A game that died at random on the handheld now keeps going. This is a test run, not a playable release, and I didn't play it by hand for long.

![A guard in a blue uniform aiming a rifle at the camera in a prison yard, with the subtitle "You don't move until I say so."](butcher-bay-steam-deck-1280x800-gameplay.png)

*A frame captured during the 120-second Steam Deck run on 7 December 2026, at 1280 by 800. The subtitle is from the first level.*

Two bugs were behind it. On Linux, the setting that makes the graphics code keep depth information on the card was only switched on for Apple machines, so every draw call fell back to the slow path. Seeding it on every platform meant 14,849,389 draws ran on the card, matching the count drawn, which is how the earlier 8 to 9 frames a second climbed. The crash was a divide by zero inside the game: a worker thread racing a level load handed a division a zero. The Mac's chip quietly returns 0 for that. The Deck's chip raises a fault and kills the process, which explains why the same level sometimes loaded and sometimes didn't. The crash handler now finishes the instruction with 0 and carries on. I reproduced the fault under a debugger first, and on an RX 6600 XT desktop the guard fired twice.

I also made two mods share the camera hook, so a zoom lens no longer replaces the widescreen mod. The new zoom plugin finds its target by class and method name from the labelled table, which makes it a mod that depends on my naming work from [6 December](/escape-from-butcher-bay/2026-12-06/).

The guard didn't have to fire in the Deck run itself, since the race is random. Mac tests passed 10 of 10, but I haven't tried saves, audio (my notes record a separate sound crash) or a long hand-played session.
