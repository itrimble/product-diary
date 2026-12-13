---
project: Daily Story
title: Plastic Front Gets Endless Mode While Meridian Is Rescued
summary: Plastic Front gained endless mode, difficulty medals and commander abilities, while Meridian's overnight work was sorted into what to keep and toss.
format: longform
stats: Plastic Front work packages = 10 | Recorded games replayed = 6 | Meridian ledger citations = 94
---
Saturday was a day of two very different kinds of progress. Plastic Front, my toy soldier tower defense game, picked up an endless mode, difficulty medals and two commander abilities. Meridian, my turn-based strategy game, got a rescue merge after a night of overnight work I couldn't fully trust. Neither game is available to anyone else yet.

## Plastic Front gets an endless mode

The headline is the one a player would notice first. Plastic Front now has an endless mode that never stops sending waves. It keeps paying the clear bonus after each wave, and it scales enemy health by 15 percent for every wave past the plan, so a run ends when you finally lose. I like that it needed no new content. The same backyard and desk levels just keep pushing back.

Alongside it came three difficulty tiers. Starting lives are 30, 20 or 10, and starting money is 300, 200 or 175. Regular multiplies enemy health by exactly 1.0, which matters more than it sounds, and I'll get to why in a moment. Finish a level with no leaks and you earn gold. Keep at least half your lives and it's silver.

![Plastic Front's backyard level at wave 4 of 15 with the tower panel, incoming-wave strip and Barrage and Smoke buttons at the bottom](plastic-front-backyard-wave-4-hud-2026-12-12.png)

*The exported game's backyard level at wave 4 of 15, captured 12 December 2026. Look at the bottom row: Barrage [B] and Smoke [N] are the new commander abilities, sitting next to Start Wave.*

Those two abilities are the part I'm most curious to play. The barrage lands 250 damage in a 1.5-cell radius after a 45-tick delay, then takes 2,700 ticks to recharge. The smoke screen halves enemy speed inside a 2-cell circle. Both live in the deterministic simulation logic rather than the interface. Fully upgraded defenders can also pick a specialty, and you can send the next wave early for a cash bonus. All of it is in the [Plastic Front entry for the day](/armymen/2026-12-12/), with the exact numbers.

## The boring work that made it safe

The new modes didn't come first. The day opened with housekeeping. Four oversized source files were split so the new features had somewhere to live, and the default ruleset was named version 1 and locked with a replay test of six recorded games. Before and after the split, all 1,256 checks and 87 recorded wave fingerprints matched.

That's the reason Regular difficulty multiplies health by exactly 1.0. If the default game changes by even one hit point, the six recorded games stop hashing identically, and I'd lose my only proof that the new work didn't quietly rebalance the old game. I'd rather pay for that proof on day one than argue about it on day ten.

Each of the ten work packages merged only after the project's check script passed. The script also learned two new tricks: it now fails on stale builds, and it audits the weapon sounds. A sandbag wall got rebuilt as plump tied cloth bags too, which is a small thing, and I'm happier looking at it.

![Plastic Front's tabletop level at wave 1 of 12 showing the numbered tower card bar for sandbag wall through mortar crew](plastic-front-tabletop-wave-1-card-bar.png)

*The desk level at wave 1 of 12, from a scripted capture on 10 December 2026, two days before this work. It shows the seven-card tower bar the new abilities sit alongside. I didn't take a fresh desk capture on Saturday.*

## The balance test that wouldn't behave

Merging three feature branches broke a balance check. On the backyard level, the "no maze" test player tied the maze builder. The rule says a player who doesn't build a maze must do worse, and it didn't.

I tried to fix it. Two attempts missed. The third raised enemy health by 1.75 times, and that made both test players collapse together, so the gap stayed closed and I'd just made the level harder for everyone. I reverted it and wrote the measurement down instead of forcing a result. That question is still open, and it needs a real decision about what the level is supposed to reward.

I should be plain about how much of this I've seen with my own eyes. The exported build was exercised through scripted captures and the checks, not through a full hand-played game with every new feature switched on. A soundtrack also arrived that same morning, and I haven't listened to it. The [previous entry on the AI player benchmark](/armymen/2026-12-11/) covers where the test players came from, and [the story of how a local AI built this game](/plastic-front-toy-soldier-game-butcher-bay-voice/2026-12-06/) has the background.

## Meridian gets a rescue merge

Meridian's day was less glamorous and, in a way, more instructive. A pile of new rules, units and buildings had been built overnight on another machine. Some of it wasn't a legitimate part of the game yet, and my job on Saturday was to figure out which.

The Godot version took everything. Its 58 script files were checked to be a strict superset of the six features the repository already had, which is the test I trust: nothing old was lost. That brought barbarians, medics, diplomats and civilians, plus a new building list screen. Citation numbers in the combat, fog, research and trade code were remapped to match the evidence ledger. The Godot self-test passed at turn 30, and a scripted bot played 60 turns with 63 attacks. Godot's own [command line documentation](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html) describes the headless mode that makes this kind of unattended run possible.

![Meridian's Godot build showing a city screen with food, shields, specialists and a build list on turn 8 in 3720 BC](meridian-godot-city-screen-turn-8.png)

*Meridian's Godot build, a city screen on turn 8 in 3720 BC, captured 11 December 2026, the day before the merge. It predates the building list screen from this merge, so treat it as the baseline.*

The Unreal version went the other way. Twenty-one files from the same batch called functions that exist in no copy of the project I could find. I reverted them and went back to the verified 71-file state, and a clean rebuild passed its test at turn 61. Bringing those rules across is still open, and the scope decision is written into the rebaselined 50-item list.

![Meridian's Unreal build showing a city panel for Aurelia with production, gold and a unit and building list on turn 27 of 60](meridian-unreal-city-screen-turn-27.png)

*Meridian's Unreal build, a city panel at turn 27 of 60, captured 11 December 2026. Same game, different engine, and visibly less finished than the Godot screen.*

## What the ledger says, and what it can't

The ledger repair finished as well. There are 94 citations in the code and 109 entries in the ledger, and none are unresolved. The Rust version's playtest ran 260 turns with no warnings and reloaded cleanly at turn 260.

Every one of those numbers comes from gate output in the commit message and my own checks of the file counts. I didn't play any of it by hand. I also haven't confirmed that the Unreal rules fit the shared contract between the three engines. And the repository has no remote, so both merges exist only on one disk until I fix that. The last write-up on this game was [the Landfall page announcement](/meridian-landfall/2026-12-08/), and the day's own notes are in [the Meridian entry](/craftanything/2026-12-12/).

## Where this leaves tomorrow

The two projects taught the same lesson from opposite ends. Plastic Front stayed trustworthy because I locked the old behavior before adding anything new. Meridian needed a rescue because overnight work had piled up without that lock, and I could only decide what to keep by counting files against a reference.

Tomorrow's list is short. Plastic Front needs a decision on the no-maze balance question, and I want an honest hand-played run of endless mode on the hardest tier, not a scripted one. I'd also like to listen to the soundtrack before I say anything about it. Meridian needs a git remote, and a decision on whether the 21 reverted Unreal files get rewritten or dropped.

One caveat on the whole day: source coverage was incomplete. Several MacBook checkouts, including the macOS 9 port pieces, couldn't be read, so this is a story about two projects I could verify, not a verdict on everything I'm building.

## Sources

- [Godot Engine documentation: Command line tutorial](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html), opened 13 December 2026 to confirm that the headless mode and the headless mode exists as described.
- [Plastic Front on 12 December](/armymen/2026-12-12/) and [Meridian on 12 December](/craftanything/2026-12-12/), the project entries this story is built from.
