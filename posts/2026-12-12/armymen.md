---
project: Plastic Front
title: Plastic Front Adds Endless Mode, Abilities and Difficulty
summary: My toy soldier game gained an endless mode, three difficulty levels with medals, commander abilities and tower upgrade branches in one long day.
lifecycle: development
---
Plastic Front, my toy soldier tower defense game, got a lot more to do on Saturday. You can now play an endless mode that never stops sending waves, pick an easier or harder difficulty and earn a medal for how well you held the line, call down a bombardment or a smoke screen, and send the next wave early for a cash bonus. Fully upgraded defenders can also choose a specialty. It's still in development and not available to anyone else, and I haven't played a full game with all of it switched on.

The work came as ten small packages, each merged only after the project's check script passed. The first three were housekeeping: four oversized source files were split so later features had room, and the default ruleset was named version 1 and locked with a replay test of six recorded games. All 1,256 checks and 87 recorded wave fingerprints matched before and after the split, which is the point of doing it first.

Then the features. Endless mode keeps paying the clear bonus and scales enemy health by 15 percent for every wave past the plan. Difficulty sets starting lives of 30, 20 or 10 and starting money of 300, 200 or 175. Regular multiplies enemy health by exactly 1.0, so the original six games still hash identically. Gold means no leaks, silver means at least half your lives left. The abilities are a barrage (250 damage, 1.5-cell radius, 45-tick delay, 2,700-tick cooldown) and a smoke screen that halves enemy speed in a 2-cell circle.

![Plastic Front's backyard level at wave 4 with the incoming-wave strip, tower panel and barrage and smoke buttons](plastic-front-backyard-wave-4-hud-2026-12-12.png)

*The exported game's backyard level at wave 4 of 15 on 12 December 2026, with the new Barrage and Smoke buttons at the bottom.*

Merging three branches broke the balance check: on the backyard level the "no maze" test player tied the maze builder, when the rule says it must do worse. Two fixes missed. The third, raising enemy health by 1.75 times, made both bots collapse together, so I reverted it and wrote the measurement down rather than force a result. That leaves the finding open. A sandbag wall also got rebuilt as plump tied cloth bags, and the check script now fails on stale builds and audits the weapon sounds.

I tested the exported build only through scripted captures and the checks. I haven't listened to the soundtrack that arrived the same morning, and the no-maze question needs a real decision. Yesterday's entry covers [the AI player benchmark](/armymen/2026-12-11/).
