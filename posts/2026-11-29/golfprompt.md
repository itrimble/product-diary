---
project: Golfprompt
title: Quiet Links Keeps Your Club and Aim When Weather Changes
summary: Changing the weather in my browser golf game no longer swaps your chosen club and aim, and rain no longer gets left behind when the camera jumps.
---
In my browser golf game, changing the weather used to undo your decision. I would pick a driver and line up a shot, switch to rain, and the game would quietly replace both with the caddie's own advice. That is fixed. Your club, aim and distance now stay put while the caddie reads the new conditions. Rain also stopped being left behind when the camera jumps from the tee to the flag.

The weather bug was easy to reproduce. On the second hole at Quiet Links 2, my 32.1 metre target and aim of minus 1.633 radians became the caddie's 64.4 metres and minus 0.491 after the switch. In a browser check of the new code, everything held after rain advice finished, and again when I changed rain to fog with the on-screen button. I added a regression test. On an older build it showed the driver turning into a wedge.

![Quiet Links 2 in rain, with the chosen driver and line still in place](quiet-links-rain-weather-choice.png)

*Quiet Links 2 in a MacBook browser at 12:15 a.m. on 29 November 2026: rain has arrived and the driver and line I chose are unchanged.*

The rain fix was a distance cap. Drops moved at most one rain-box width per frame, so a cut to the flag view left all 1,920 of them outside the box. Now they wrap across any distance, and all 1,920 landed inside after the flag, overhead and return cuts. A short rain sample measured 16.7 ms at the 95th percentile with no frame over 33 ms. That is one browser, not a phone. I also fixed the camera when dragged sideways: it was pulling closer and lower, and the radius now holds at 5.745 metres.

The full browser run passed 127 of 127 after the rain fix. A later run passed 129 of 130, with the weather test losing its page and no cause found. A daily-challenge test had a race in its three-click input; I added waits. Tree collision is a scratch experiment only: a ball struck beside a tree rebounded about 60 degrees, and my candidate held near 12 degrees, but it is not in the game. The earlier [three-course entry](/golfprompt/2026-11-27/) has the background.
