---
project: Plastic Front
title: Plastic Front Gets Rebuilt Props and a Render Lock
summary: My toy soldier game's scenery props were remade by hand this week, and a new lock stops two picture-rendering jobs from fighting over one machine.
lifecycle: development
---
Plastic Front, my toy soldier tower defense game, got a visual pass on Wednesday: the desk lamp, a cookie, a salt shaker, two bottle caps and three mossy rocks were all remade, and the sandbag wall was rebuilt. The game isn't available yet. I'm still the only person who has seen it run, and I haven't played a full game myself.

The lamp now has a gooseneck arm and a tipped shade with a lit bulb, and its glow pool is drawn under the units instead of at the board corner. The cookie is a flat cracked disc with half-sunk chips. The rocks became rounded river stones with colour-only moss.

![A rendered gold desk lamp with a gooseneck arm, tipped shade and glowing bulb](plastic-front-desk-lamp-render.png)

*The rebuilt desk lamp as rendered for the game, from the project's committed art on 9 December 2026.*

The sandbag wall was remade as overlapping pillow bags, which I described as three courses in my notes. When I opened the committed render it showed two rows, so I wouldn't trust the word three until I've counted again in the game itself. Only the bottom course is allowed to touch the ground, and a check allows the wall's eight bag nodes as ground parts.

The plumbing mattered more than the art. Blender renders now go through a two-slot lock, with 16 threads each, so a run on the lab machine can't collide with another. The build moved to Sculta 0.4.6, and every model whose mesh changed was re-rendered on both rigs. A jeep torso was extended past a coplanar cap that Sculta flagged. Corner props are now spaced clear of the screen edges and each other. I haven't run the lock under a real collision, only in scripts.
