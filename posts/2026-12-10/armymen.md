---
project: Plastic Front
title: Plastic Front Gets Full Keyboard and Gamepad Control
summary: My toy soldier game can now be played entirely with a keyboard or gamepad, and it gained a real settings screen, sound and clearer combat effects.
lifecycle: development
---
Plastic Front, my toy soldier tower defense game, can now be played without touching a mouse. Every menu and the whole board respond to a keyboard or a gamepad, and a new settings screen holds volume, fullscreen and a list of the controls. Shots now leave visible tracers, explosions fill out, and every action makes a sound. It's still in development and not available to anyone else, and I haven't played a full game on the new controls myself.

The level cards on the menu now show a small picture of each level's ground and the number of waves, both read straight from the level data. The mute switch used to reset on every new game, so a silenced game got loud again after one round; it now carries over for the whole run. Defenders also show range rings when you upgrade them, and kills pop a small bounty number.

![A baked cookie with crooked cracks across its crust, seen from above](plastic-front-cracked-cookie-prop.png)

*The cookie scenery prop for the desk level, re-rendered on 10 December 2026 so its cracks read as crust instead of matchsticks.*

The settings screen caused the one visible layout bug. The controls list was drawn at 14 pixels and the gamepad lines ran under the Resume button. The panel is now 1560 by 860, split into mouse, keyboard and gamepad columns at 22 pixels, and an input test checks that no column, line or button overlaps another. Another test walks the pause and end overlays by keyboard: Right moves to Settings, Enter opens it, Escape closes it again.

Most of the evening went to the merge gate, `verify.sh`. A passing run used to leave 29 tracked log files modified, so it now fails if a run changes the tree. Two runs on one machine also shared fixed network ports and could read each other's game; each run now picks its own free ports. A leaked screen in the pack test, which Godot reported at exit while the test still passed, now fails the gate too. The bot bridge on the level-select menu also used to hang with no reply, and now answers with a 503.

The merged gate reported 1,096 sim checks with no failures, 84 bot-client checks and 44 exported-pack checks, and the Linux build played a full game. All of that is scripted. I haven't looked at the new settings screen on a monitor, and the mortar card now says it can't aim within 2 cells while its blast can still reach in, which is the behaviour I decided to keep. Earlier chapters: [rebuilt props](/armymen/2026-12-09/) and [yard scenery](/armymen/2026-12-07/).
