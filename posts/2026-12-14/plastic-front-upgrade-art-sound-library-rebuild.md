---
project: Daily Story
title: Plastic Front Upgrades Finally Show Up on the Board
summary: Upgraded toy soldiers in Plastic Front now look different on the board, and the game's sound library was rebuilt as audited files.
format: longform
stats: Sprite sets re-rendered = 54 | Sound effects = 66 | Music and ambience tracks = 10
---
Plastic Front, my toy soldier tower defense game, spent Monday fixing two things that made it feel unfinished. Paying for a better rifleman used to change only a number on a card, so now each upgrade changes the toy itself. The sound got rebuilt too. The game is still in development and not available to anyone else, and I haven't played a full game with either change.

## Plastic Front gets upgrades you can see

Until Monday, a defender looked identical at every level. You spent $37 on a better rifleman, the card said the numbers went up, and the little green figure on the lawn didn't care. For a game about plastic army men, that's a strange thing to get wrong, because the whole appeal is the toys.

The fix started as a mistake. My first pass at the upgrade art buried its own additions: the shoulder cap sat inside the shoulder, the rank stripes sat inside the base plate, and the gear on the final specialties was made of rods too thin to read. I measured it. A second-level rifleman differed from the base model by 14 pixels at 512 resolution, while genuinely different unit types differ by 1,200 to 2,200. Fourteen pixels isn't an upgrade, it's a rounding error.

The rework made the shoulder pads stand proud, put the stripes on top of the plate, and exaggerated each specialty swap by 1.5 to 2 times: fat scopes, big drums, thick barrels, larger pods, fins and bells. Then I re-rendered all 54 sprite sets, eight headings each, plus contact shadows for the three exo-mechs.

![Plastic Front's tier showcase with one rifleman planted at each point of the upgrade line, beside the shop panel](plastic-front-tier-showcase-rifleman-upgrades-2026-12-14.png)

*The capture tool's tier showcase, saved on 14 December 2026 at about 7 pm, with a rifleman at each upgrade point and the shop on the right. Look at the shoulders and the base plate first.*

The details are in [the Plastic Front entry for the day](/armymen/2026-12-14/). What I can say is that the upgrade line now reads at game scale in that showcase frame. What I can't say is that it reads well in the middle of a wave, with forty enemies on screen and the camera pulled back. I haven't watched that.

## A one-line bug that only fired at runtime

While wiring up the final-tier sprites I hit a genuine bug. The code that builds the fallback list of sprite names for the last tier appended a whole array to itself, which is a type error, and it only blew up when the game actually ran. Nothing complained at load time.

That's the kind of failure I now try to trap with a test rather than my own eyes. A new headless suite pins that chain, checks that every tower has three distinct models in the exported pack, and confirms the game's state hash separates the two specialty branches while staying put for identical games. It runs without a window, which is handy on a Mac mini in a closet.

## Rebuilding the sound library from a script

The other half of the day was audio. The old sound was synthesised while the game ran, and it sounded thin. The new version is one Python script, using only numpy, that generates every file from a fixed seed of 42: 66 effects and ten music and ambience tracks, all committed to the repo. Forty-two of the old files went away.

The part I care about more than the sounds is the audit. The check script looks for clipping at minus 0.5 dBFS, which means no sample is allowed within half a decibel of the maximum a digital file can hold ([the unit is explained here](https://en.wikipedia.org/wiki/DBFS)). It also checks loop seams and loudness bands, then rebuilds the whole library and requires the bytes to come out identical. If the script is deterministic, a sound problem is a script problem, and I can fix it in one place.

Music now crossfades over 1.2 seconds when a wave starts. I haven't listened to any of it in a real game. I've run the audit, and an audit tells me the files aren't clipped and the loops don't click. It can't tell me whether the mortar sounds satisfying.

## Real-display captures from the Mac mini

The morning started quieter. I ran a visual pass with the exported macOS build on the Mac mini's real desktop, drawing through Metal, and captured all three levels mid-wave. According to the commit notes, the lunar level needed a demo staging flag because the mid-wave preset places four classic towers that the space roster doesn't offer. So the lunar frame has towers topped up from that level's own cards, which means it's staged, not a game I played into that state.

![Plastic Front's lunar level mid-wave with an Energy Barrier selected and the space tower shop open](plastic-front-lunar-level-energy-barrier-midwave-2026-12-14.png)

*The moon level on the Mac mini's real display, captured about 10:51 am on 14 December 2026 at wave 1 of 12. The selected Energy Barrier is a blocker with no upgrades, so the card shows a maximum tier.*

![Plastic Front's desk level mid-wave with a Mortar Crew selected and its upgrade cost shown](plastic-front-desk-level-mortar-crew-midwave-2026-12-14.png)

*The desk level in the same morning pass, wave 2 of 12, with a Mortar Crew selected. Its card shows 216 damage and a $112 upgrade.*

The same pass confirmed [the info-panel text fix from the day before](/armymen/2026-12-13/) on a real display. Later that morning four ranged space towers also got firing poses, so the laser rifleman, railgun sniper, plasma gunner and heavy plasma cannon no longer fire from their standing pose. Those poses are in the repo. I haven't seen them in these captures, because the frames above are of the shop and the cards, not of the firing.

## Where this leaves tomorrow

A game with a rebuilt soundtrack and upgrades that finally show is closer to something I'd let another person try. It's also further from my own hands than I'd like. The scripted bots have tested the balance for days ([the moon level and measured difficulty](/armymen/2026-12-13/), [endless mode and tiers](/armymen/2026-12-12/)), and I still haven't sat down and played a full game. That's the next thing, and it's overdue.

I'd also like to see the new upgrade art in a crowded wave rather than in a showcase on an empty board. If an upgraded rifleman is hard to tell from a base one with enemies swarming, the 54 renders were a nice exercise and little else.

One more note on coverage. The survey for 14 December was partial: several MacBook checkouts couldn't be read, and I deliberately left out folders I hadn't reviewed in depth, so this isn't a claim that nothing else happened. If you want the first build and how this game started, that's [the 6 December entry](/armymen/2026-12-06/).

## Sources

- [dBFS, Wikipedia](https://en.wikipedia.org/wiki/DBFS), opened 15 December 2026, for what a decibel relative to full scale means and why peaks sit below zero.
- Everything else here comes from my own project entries and the Plastic Front repository's commit notes and capture files on this Mac mini.
