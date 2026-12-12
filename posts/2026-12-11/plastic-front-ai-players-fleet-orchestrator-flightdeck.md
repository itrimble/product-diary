---
project: Daily Story
title: Plastic Front Gets AI Players as Fleet Job Runs Out
summary: Plastic Front can now be handed to an AI model as a player and replayed side by side, while my first big Fleet Orchestrator job ran out of time.
format: longform
lifecycle: development
---
Plastic Front, my toy soldier tower defense game, can now be given to an AI model as a player, and a referee checks every move it makes. Fleet Orchestrator, my tool for splitting a coding job across several machines, had a worse day: its first big assignment ended with nothing built. Neither is available to anyone but me yet, and both are still in development.

## Plastic Front learns to referee an AI player

I've wanted a way to compare AI models on something other than trivia for a while, and a small game with fixed rules is a decent test bench. The rules in [the Plastic Front entry](/armymen/2026-12-11/) are deliberately dull. Every model starts with 200 coins and 20 lives, gets 90 more coins before each later wave, and earns nothing for kills. That last rule matters. If kills paid, a lucky first wave would snowball and the score would mostly measure luck.

A model plays two boards, Backyard and Tabletop, on three seeds each, so six games in total. It answers with up to 24 orders per turn. The score out of 100 gives 70 points for waves cleared and 30 for lives left. A referee then replays each game in a headless copy of the game and only ranks a model once all six games verify. I like that design because nobody has to trust a model's own account of what it did.

![Plastic Front replay scene with two scripted practice runs shown side by side on the backyard board](plastic-front-replay-greedy-vs-random-wave-3-2026-12-11.png)

*The new replay scene on 11 December 2026, showing two scripted practice runs on Backyard seed 11 at wave 3, 6.3 seconds in. The run labelled greedy has 20 lives left and the random one has 6.*

Those two runs are scripted practice players, not AI models. I want to be plain about that: no model has played the benchmark for a score yet, so the table of results I'd love to show you doesn't exist. What exists is the machinery, plus a practice game that runs through the referee in about 4 seconds so a broken scorer can't sit unnoticed.

## The weapons stopped sounding like radio static

The change you'd actually notice is audio. Each weapon is now three layers: a transient, a body and a tail. My sound audit on the old clips flagged 5 of 14 as failing, including a rifle whose energy sat near 5,700 Hz, which is why it hissed, and a rocket that took 101 milliseconds to swell. On the new branch the same audit flags none. A generated soundtrack with calm, tension and combat layers for each level landed later in the evening.

The honest caveat is that I read the audit numbers and the merge record, and I haven't sat through a full game listening to the soundtrack shift. A passing audit says the clips are in range. It doesn't say they're pleasant.

Two screenshots from the game itself give a feel for where it stands. They come from the capture folder on my Mac mini, and the files carry a 10 December modification time, so treat that as the date rather than the 11th.

![Plastic Front backyard board at wave 2 with the tower card bar along the bottom](plastic-front-backyard-wave-2-card-bar.png)

*Backyard at wave 2 of 15 with $220 to spend, from a capture file dated 10 December 2026. The seven tower cards run along the bottom, from the $15 sandbag wall to the mortar crew.*

![Plastic Front backyard board at wave 9 with a helicopter on screen and a start wave button](plastic-front-backyard-wave-9-helicopter.png)

*Backyard at wave 9 of 15 with $943 banked, from a capture file dated 10 December 2026. A helicopter is in play and the start-wave button is waiting for me.*

## Fleet Orchestrator's first big job ran out of the clock

[Fleet Orchestrator](/fleet-orchestrator/2026-12-11/) was handed a real test on Thursday evening: build a deep-sea survival game from an empty folder. Two attempts, and neither produced anything built or checked. The planner had never been told two things, how long a worker gets and how slowly my own machines think.

Each worker session had a 720-second limit. The first file from any worker showed up between 596 and 706 seconds in, after 34,500 to 44,700 tokens of reasoning. My boxes manage about 100 tokens a second, so a shift holds roughly 72,000 tokens, and the planner had cheerfully handed out 35 files. The planning text now states the limit and the speed.

| Planning wording | Plans that fit the shift | Planning time |
|---|---|---|
| Old | 0 of 5 | 118 seconds |
| New | 4 of 5 | 210 seconds |

Five plans a side is a small sample, and I didn't rerun the trials last night, so those figures come from my saved run records and notes. I also tried asking the workers to think less. One clean pair of runs gave low thinking 15 of 15 files and 14 of 14 behaviour checks, against 11 of 15 for high thinking. The swapped round was spoiled because the high-thinking worker read the other's leftover code. That's a hint, and low is the default now.

The part I liked least is that the unattended lead inherited my tool setup and tried to reach a trading service and my domain registrar. It was turned away only because it wasn't signed in. Those tools are now switched off for the Codex lead, but local workers can still read anything their account can. I haven't fixed that, and it's the first thing I'd tackle. The 61 unit tests pass on a copy of the working files, which tells you nothing about whether a full run finishes, and none of this is committed yet.

## Flightdeck can see workers that have no terminal

[Flightdeck](/flightdeck/2026-12-11/) is the tool I use to watch every coding session on every computer I own, and it picked up two things on Friday afternoon. The machine panel now shows how busy each of my local AI machines is and which model it's serving. It also lists background jobs that never had a screen. A fleet job starts a headless [OpenCode](https://opencode.ai/docs/) worker, and the old method of finding sessions through a terminal couldn't see those at all.

Those workers now show up as read-only cards, since there's nothing to type into. The phone page gained a readings panel as well, in English and Danish. Three commits landed between 2:03 pm and 5:36 pm, and the second touched 16 files. The catch is that I read the diffs, the handover notes and the service tests. I didn't open the window during a live fleet run, so I can't say how the cards look with a dozen workers going at once.

## Where this leaves tomorrow

The three projects are really one project. Fleet Orchestrator launches the workers, Flightdeck is how I'll watch them, and Plastic Front is a candidate for what they get graded on. The previous day set this up: [Thursday's Plastic Front controls](/armymen/2026-12-10/), [the quota-pause work](/fleet-orchestrator/2026-12-10/) and [the ghost-session fixes](/flightdeck/2026-12-10/).

Tomorrow's job is to rerun the deep-sea game with the corrected planner and see whether a full run finishes, and then put a real model through the six Plastic Front games. If the referee disagrees with a model's own story, I'll say so. A few things stayed unwritten because I couldn't verify them in time: Craft Anything had a large uncommitted change set and my MacBook had several unreadable checkouts, so this is not a whole-fleet survey.

## Sources

- [OpenCode documentation](https://opencode.ai/docs/), opened on 12 December 2026 for what the headless worker is.
- Diary entries for 11 December 2026: [Plastic Front](/armymen/2026-12-11/), [Fleet Orchestrator](/fleet-orchestrator/2026-12-11/) and [Flightdeck](/flightdeck/2026-12-11/), plus my own run records and project notes. The figures above come from those, not from reruns.
