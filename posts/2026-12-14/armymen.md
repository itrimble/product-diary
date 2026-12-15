---
project: Plastic Front
title: Plastic Front Defenders Now Look Different When Upgraded
summary: My toy soldier game's upgraded defenders now draw their own models, and its sound library was rebuilt as fixed, audited files instead of live synthesis.
lifecycle: development
---
Plastic Front, my toy soldier tower defense game, finally shows you what an upgrade does. Before Monday, a defender looked identical at every level, so paying for a better rifleman changed numbers on a card and nothing on the board. Now each upgrade changes the toy itself, with shoulder pads and rank stripes at the second level and a different piece of gear for each of the two final specialties. The game also got a new sound library. It's still in development and not available to anyone else, and I haven't played a full game with either change.

The art came first as a mistake. The first pass buried its own additions: the shoulder cap sat inside the shoulder, the chevrons inside the base plate, and the capstone gear was rods too thin to see. A second-level model differed from its base by 14 pixels at 512, against 1,200 to 2,200 for genuinely different unit types. The rework made the pauldron stand proud, put the chevrons on top of the plate and bolded every specialty swap by 1.5 to 2 times: fat scopes, big drums, thick barrels, larger pods, fins and bells. All fifty-four sprite sets were re-rendered, eight headings each, plus contact shadows for the three exo-mechs.

A real bug turned up on the way. The code that builds the fallback list of sprite names for the final tier appended a whole array to itself, a type error that only fired at runtime. A new headless suite now pins that chain, checks that every tower has three distinct models in the exported pack, and confirms that the state hash separates the two branches without moving for identical games.

![Plastic Front's tier showcase with one rifleman planted at each point of the upgrade line, beside the shop panel](plastic-front-tier-showcase-rifleman-upgrades-2026-12-14.png)

*The capture tool's tier showcase on 14 December 2026, with a rifleman at each upgrade point and the Rifleman info panel and shop on the right.*

The sound rebuild landed at 4:15 pm. The old audio was synthesised while the game ran, and it sounded thin. Now one Python script with only numpy generates every file from seed 42: 66 effects and ten music and ambience tracks, committed to the repo. Forty-two old files went. The check script audits clipping at minus 0.5 dBFS, loop seams and loudness bands, then rebuilds the library and requires identical bytes. Music crossfades over 1.2 seconds when a wave starts. Four space towers also got firing poses. I haven't listened to the new library in a real game. Yesterday's chapter is [the moon level and measured difficulty](/armymen/2026-12-13/).
