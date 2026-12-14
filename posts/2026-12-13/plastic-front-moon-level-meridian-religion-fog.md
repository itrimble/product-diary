---
project: Daily Story
title: Plastic Front Hits the Moon While Meridian Gets Religion
summary: Plastic Front, my toy soldier game, gained a moon level and tested difficulty tiers, while my strategy game Meridian added creeds, fog memory and pirates.
format: longform
---
Two of my game projects moved on Sunday. Plastic Front, my toy soldier tower defense game, got a third battlefield on the moon, difficulty settings that finally have numbers behind them, and a fix for text spilling out of its info cards. Meridian, my strategy game, gained religion, fading memories of enemies it can't see, and pirates. Neither is out yet, and I haven't played either change by hand.

## Plastic Front's moon level arrived at 11:23 pm

The headline is the moon, though it showed up late and I'm the least sure about it. The level has a ground plate, a twelve-piece roster of space-suited green defenders with bubble helmets and jetpacks, and tan alien attackers. It also got its own soundtrack layers, and the balance bots now run on three levels instead of two. Tank turrets aim independently of their hulls now, and ranged weapons have firing poses and muzzle flashes.

What I didn't do is play it. I haven't listened to the lunar music, and nobody has checked its balance against a human at the controls. The only evidence is the automated gates and bot runs. I also have no screenshot of the moon level, because the capture folder's newest frames predate it. The pictures below are the real ones I did have, with their dates.

![Plastic Front level select screen showing Recruit, Regular and Veteran difficulty buttons, Backyard and Tabletop levels, and medal rows](plastic-front-level-select-difficulty-medals.png)

*The Plastic Front level select screen, captured on the evening of 12 December. It shows the three difficulty buttons and the bronze, silver and gold medals per tier. It predates the moon level, so only Backyard and Tabletop appear.*

## Difficulty went from a guess to a measurement

The two non-default tiers had existed for a day without anyone testing them, and the choice reset every time you launched. Now it persists, and the balance harness takes a difficulty flag. Recruit is a hard gate: the bot that doesn't build mazes has to win every run on both levels with at most one enemy leaking through.

Veteran is where it got interesting. On the backyard, enemies at 1.5 times health let the maze-building bot win 5 of 5 games, while the no-maze bot won 3 of 5. The desk level behaves differently. Anywhere between standard health and 1.15 times, both bots flip from winning to getting wiped, so there's no comfortable middle to tune into. I reported that table instead of gating on it, and I'd rather admit the cliff than invent a number that hides it.

| Level | Maze bot path length | Maze bot leaks | No-maze bot leaks |
|---|---|---|---|
| Backyard | 33 | 2 | 9 |
| Desk | 22 | 6 | 13 |

The maze bot's improvement is the reason those numbers exist. It used to stretch the enemy path by 4 to 8 cells, and the greedy builder undid that anyway. It now plans walls with a beam search, which is a [heuristic search that keeps only a limited set of the best partial plans](https://en.wikipedia.org/wiki/Beam_search), and it's deterministic, so a run can be repeated. The known limit is that under pressure the desk collapses both strategies. I wrote that down as a limit and moved on.

The salt shaker prop also lost its milky look. Glass opacity per wall dropped from 18 to 9 percent.

## The mortar card stopped writing over itself

This was the simplest bug of the day and the most visible. The description of each defender sat in a fixed box 58 pixels tall, with the stats line and buttons pinned underneath. Any description that wrapped past three lines ran into the stats, and the mortar's wrapped to four. The card now measures the wrapped text, places everything below it and lifts its own top edge when it needs room. I added a check per defender and watched it fail before the fix, which is the only way I trust a layout test.

![Plastic Front info card for the Mortar Crew showing a four-line description, kills and damage figures, and targeting buttons](plastic-front-mortar-info-card-text.png)

*The Mortar Crew info card after the text fix, captured the morning of 13 December. The description wraps to four lines and the stats sit cleanly beneath it, with the targeting buttons below that.*

Yesterday's work on this game, the endless mode and commander abilities, is in [the previous day's entry](/armymen/2026-12-12/), and the full detail for Sunday is in [the Plastic Front entry](/armymen/2026-12-13/).

## Meridian grew three systems in one morning

Meridian is the strategy project that the diary files under Epochs of Power. It added a religion system, a longer memory for hidden enemies, and piracy. Four creeds are assigned deterministically when a civilization finishes the Civic Rituals research, plus a four-step tolerance policy that trades happiness against science. Every religion modifier reads zero until a creed exists, so the older demo runs shouldn't shift, and they didn't.

Fog got depth too. A remembered enemy unit is dropped 24 turns after it was last seen, while cities and works keep their records until they disappear. A new Radar Array building costs 40 shields, takes 3 turns and reveals a radius of 4 on tiles you own. Ghost units now wear the remembered owner's colour and carry a dim last-seen health bar.

![Meridian running in Godot showing a city called Aurora with food, shields and happiness figures and a research bar](meridian-godot-city-screen.png)

*Meridian's Godot version, captured early on 13 December. It shows a capital city with its yields, research progress and a production list. It's from the same early-morning window as the changes, but it was taken before religion and fog landed, so it doesn't show them.*

Both engine versions got the religion work, and each reports zero failures on a new self-test. Piracy and trade depth went into the Godot version only on Sunday: a raid starts or stops on a ship standing in enemy waters, with caps and demand drift alongside it. Earlier that morning I rebuilt two missing contract documents from the code that had shipped and adopted the newer Unreal tree. The context for why those gates matter is [Saturday's rescue merge](/craftanything/2026-12-12/), and the day's full notes are in [the Meridian entry](/craftanything/2026-12-13/).

![Meridian running in Unreal showing a city called Aurelia with food, production, gold, science and happiness values and a build list](meridian-unreal-city-screen.png)

*Meridian's Unreal version, captured early on 13 December. The same kind of city screen in the other engine, with a build list and specialists. Like the Godot frame, it predates religion and fog.*

One honest wrinkle: the gate output in the commit messages shows the Godot bot playing 60 turns and the Unreal bot 61, each with identical trajectories before and after the fog and religion changes. Those runs happened on my Linux machine and I read the results rather than watching the games. The two engines also don't match exactly, as the turn counts show, so I wouldn't call them in lockstep.

## What I couldn't see on Sunday

The survey's coverage was incomplete. Several checkouts on my MacBook couldn't be inspected, so this story describes two projects with firm evidence and says nothing about the rest. A Meridian draft on that laptop was deferred unread because its hash wasn't rechecked. I also left out a folder of personal bot instructions on purpose.

## Where this leaves tomorrow

Plastic Front now has three levels and a difficulty system I can defend with numbers, but the moon is untested by human hands. The next job is to play it, catch the screenshot it deserves, and listen to the lunar soundtrack before trusting it. The desk level's cliff between standard and 1.15 times health is the balance problem I actually care about, because a difficulty slider with no middle isn't one.

Meridian's risk is different. Three systems in a morning, passing self-tests, is fine, but the test runs were bots on a Linux box and I haven't touched the game. I'd like a pass where I play a religion into a pirate raid and watch whether fog memory does what the numbers say. Until then, both are in development, and neither is available to anyone but me.

## Sources

- [Beam search on Wikipedia](https://en.wikipedia.org/wiki/Beam_search), opened 14 December 2026, used for the plain description of the technique behind the new maze bot. I didn't verify anything about my own implementation against it.
- Plastic Front and Meridian project entries and screenshots from my own checkouts, linked above.
