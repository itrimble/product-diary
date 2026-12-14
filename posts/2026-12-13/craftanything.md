---
project: Epochs of Power
title: Meridian Adds Creeds, Fog Memory and Pirate Raids
summary: My strategy game gained religion with four creeds, a fading memory of enemies it can no longer see, and pirates that raid trade routes.
lifecycle: development
---
Meridian, my turn-based strategy game, grew three new systems on Sunday morning. Civilizations can now found a religion and choose how tolerant to be of others, enemy units you've stopped seeing fade from the map instead of lingering forever, and pirates can raid trade ships. It is still in development and not yet available to buy or download, and I haven't played any of it by hand.

Religion came first in the day's order of work, though it landed last. Four creeds are assigned deterministically when a civilization finishes Civic Rituals, plus a four-step tolerance policy that trades happiness against science. Every modifier reads zero until a creed exists, so the older demo runs don't shift. It went into both the Godot and Unreal versions, with a new self-test that reports zero failures in each. While in there I fixed a quirk in the civics panel where a vertical position was added instead of assigned.

Fog got depth. A remembered unit is dropped 24 turns after it was last seen, though cities and works keep their records until they disappear. A new Radar Array building costs 40 shields, takes 3 turns and reveals a radius of 4 on owned tiles. Ghosts now take the remembered owner's colour and carry a dim last-seen health bar. The Unreal fog tests moved into their own file because the old one had passed 500 lines.

Piracy and trade depth were ported to the Godot version: a raid starts or stops on a hull standing in enemy water, with caps and demand drift alongside. Earlier that morning I rebuilt two missing contract documents from the code that had shipped and adopted the wave-f Unreal tree. A 1:45 am package had already landed the public-works tax economy and a Rust backport.

The gate output in the commit messages shows the Godot bot playing 60 turns and the Unreal bot 61 turns with identical trajectories before and after the fog and religion changes. Those runs happened on the Omarchy machine and I read the results, not the games. Saturday's [rescue merge](/craftanything/2026-12-12/) is the context for why the gates matter.
