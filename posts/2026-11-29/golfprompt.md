---
project: Golfprompt
title: Quiet Links Keeps Your Club and Aim When Weather Changes
summary: Changing the weather in my browser golf game no longer overrides your chosen club and aim, and rain no longer gets left behind on camera cuts.
---
In my browser golf game, changing the weather mid-hole used to overwrite your own setup. I'd pick a driver, line up a tee shot, toggle rain on, and the game would swap both my club and my aim for the caddie's default suggestion. That's fixed now: your club, aim, and target distance stay locked in while the caddie recalculates advice for the new conditions, and rain particles stop lagging behind whenever the camera jumps between tee and green.

Reproducing the bug was straightforward on Quiet Links hole 2, where toggling rain flipped a 32.1-metre driver setup at -1.633 radians into the caddie's 64.4-metre, -0.491-radian pick. Browser checks on the new code held steady across both rain and fog toggles, and a new regression test caught the older build downgrading the driver to a wedge.

![Quiet Links 2 in rain, with the chosen driver and line still in place](quiet-links-rain-weather-choice.png)

*Quiet Links 2 in a MacBook browser at 12:15 a.m. on 29 November 2026: rain has arrived and the driver and line I chose are unchanged.*

The rain glitch was a per-frame movement cap that only shifted drops by one rain-box width at a time, stranding all 1,920 drops offscreen whenever the camera jumped to the flag. Wrapping particles across any camera distance kept all 1,920 drops inside the frame across flag, overhead, and tee cuts, holding a short desktop browser sample to 16.7 ms at the 95th percentile with zero frames past 33 ms (phones are still untested). I also fixed sideways camera drag pulling closer and lower, locking the orbit radius at 5.745 metres.

Test runs weren't spotless: the full Playwright suite passed 127 of 127 right after the rain fix, then hit 129 of 130 later when the weather spec lost its page without an obvious cause, and I added waits to calm a three-click race in the daily-challenge test. Tree collision also remains a scratch experiment (balls clipped near trunks rebounded around 60 degrees against my 12-degree target), sitting outside the live build described in [the three-course entry](/golfprompt/2026-11-27/).
