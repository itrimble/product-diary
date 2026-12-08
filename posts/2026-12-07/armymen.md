---
project: armymen
title: Plastic Front Gets Real Yard Scenery and Sturdier Exports
summary: My toy soldier game stopped shipping with no defenders in exported builds, and both levels got hand-built scenery in place of bare ground.
stats: Commits on the day = 92 | Backyard props rebuilt = 8 | Desk props added = 9 | Defender types = 7
lifecycle: development
---
My toy soldier tower defense game, Plastic Front, spent Monday growing a world around the soldiers. The backyard now has a patchy lawn, an open ditch for the enemy path and loose clusters of rocks and grass, and the desk level has cereal boxes, a cookie and a brass lamp. I also fixed a bug that would have made the packaged game useless: a shipped copy came up with no defenders and no level cards. It's still in development and not yet available.

![The backyard ground picture, a dark green lawn with worn patches and a winding dirt trench running from lower left to upper right](armymen-backyard-lawn-ground-plate.png)

*The backyard level's ground picture as it stood on 7 December 2026, with the trench cut across the lawn. Scenery props and soldiers get drawn on top of it in the game.*

The exported-game bug was a packaging quirk. A packed game stores each resource under a `.remap` name, so the code that lists defender and level files saw nothing it recognised. The fix strips that suffix, and a new check builds a pack, runs it from an empty folder and plays a full game. Four other faults from an audit went in earlier that morning: the view went deaf after the sim's 900-event cap, a final-wave last-life leak counted as a win, and the bot server went silent on malformed requests instead of answering 400.

Most of the 92 commits were art. The backyard got eight props and the desk nine, including a popsicle-stick bridge over the trench, a crimped bottle cap with a raised star and cereal boxes that sit flat in one cell. Each prop is modelled as source, rendered through Blender into sprite frames under two light rigs, and now gets a contact shadow. A new part check fails on stray geometry, and it failed on the existing models, and the jeep, tank and helicopter were rebuilt afterwards, dropping a floating bumper and a stray third tank track. Props went through several size passes in the evening (a cereal ring is now 70 to 90 pixels on screen), after the [first playable build](/armymen/2026-12-06/) left the board bare.

I haven't played a full game on the new levels, and I didn't build or launch the packaged game myself tonight. The only checks I've seen are scripted, so how the scenery reads in motion is still an open question.
