---
project: Remnant Video Studio
title: Remnant Video Studio Gets a Desktop Launcher
summary: My offline video production kit became its own project today, learned to spread its rendering across my computers, and gained a desktop launcher.
---
The kit I use to produce films, from chapter titles to diagrams to narration, became its own project today. It used to live inside another tool; now it has its own name, Remnant Video Studio, and by tonight it could be launched from the desktop like an ordinary app and finish a film on one computer. It can also spread its rendering across the other machines in the house when that's quicker.

The evening's five commits read like a project finding its feet. At 7:19 pm the studio was extracted with a native C++ renderer and an offline production kit, and seven minutes later it learned the registered names of my Macs, so receipts from video workers can be checked against the machines they claim to come from. The 7:57 commit fixed two output problems at once, preserving numbers on diagrams and stopping generated chapter titles from cutting off phrases. At 8:03, studio jobs learned to run directly on local and paired machines, with the option of handing work to the build fleet's scheduler. The last commit, at 9:38, is the big one: a desktop launcher, a studio writer, production scripts and their tests, 2,777 new lines in that commit alone.

I've read the commits and counted the lines; I haven't produced a film with it tonight, so how the launcher feels in the hand is still untested.
