---
project: Plastic Front
title: Plastic Front Gets a Moon Level and Smarter Test Bots
summary: My toy soldier game gained a third level on the moon, a text fix on its info cards and difficulty settings that now remember your choice.
lifecycle: development
---
Plastic Front, my toy soldier tower defense game, got a third battlefield on Sunday: a moon level with space-suited green defenders against tan alien attackers. The card that describes each defender also stopped drawing its text on top of itself, and your difficulty choice now sticks between launches instead of snapping back to the middle setting. It's still in development and not available to anyone else, and I haven't played the moon level by hand.

The info card bug was simple to see and dull to fix. The description sat in a fixed box 58 pixels tall, with the stats line and buttons pinned below it, so any description that wrapped past three lines ran into the stats. The mortar's wrapped to four. The card now measures the wrapped text, places everything underneath it and lifts its own top edge when it needs more room. A check per defender was proven to fail before the fix.

Difficulty got measured properly. The two non-default tiers had existed for a day without anyone testing them, and the choice reset on every launch. The balance harness now takes a difficulty flag, and Recruit is gated: the no-maze bot wins every run on both levels with at most one leak. Veteran is tuned per level. On the backyard, enemies at 1.5 times health let the maze bot win 5 of 5 games against 3 of 5 for the no-maze bot. The desk level is different: anywhere between standard health and 1.15 times, both bots flip from winning to wiped, so that table is reported rather than gated.

The maze bot also got smarter. It used to stretch the enemy path by 4 to 8 cells, which the greedy builder undid anyway. A deterministic beam search now plans the walls: path length 33 on the backyard and 22 on the desk, with leaks of 2 against 9 and 6 against 13 for the no-maze bot. Under pressure the desk collapses both strategies, and I recorded that as a known limit. The salt shaker prop's glass also lost its milky look, with 9 percent opacity per wall instead of 18.

The moon level landed late, at 11:23 pm: a ground plate, a twelve-piece space roster with bubble helmets and jetpacks, soundtrack layers, and gates and balance bot runs extended to three levels. Tank turrets now aim independently of the hull, and ranged weapons got firing poses and muzzle flashes. I haven't listened to the lunar music or checked its balance against real play. Yesterday's chapter is [the endless mode and abilities entry](/armymen/2026-12-12/).
