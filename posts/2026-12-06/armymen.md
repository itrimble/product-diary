---
project: armymen
title: Plastic Front: A Home AI Builds My Toy Soldier Game
summary: A language model on two small computers at home built the first playable version of my toy soldier tower defense game in one afternoon.
stats: Commits on the day = 26 | Sim checks = 81 | Dock units = 7 | Levels = 2
lifecycle: development
---
I'm making a tower defense game out of green plastic army men, and for the first time you can place soldiers on a board and watch tan ones walk down a dirt path toward your base. A language model running on two small computers in my house wrote most of it in a single afternoon. It's not yet available, and it's rough, but it plays.

![The backyard level at wave 2 of 15, with five tan toy soldiers walking a dirt path and a dock of seven green defender cards along the bottom](plastic-front-backyard-wave-2.png)

*The backyard level in the capture the build produced on 6 December 2026, wave 2 of 15, 11 lives left. The "Something got through!" banner is the base leaking.*

The work ran from 2:55 pm to about 5:20 pm. The first commit is a bare workspace with prompts and reference art. By 3:09 the simulation core existed (grid, waves, commands, state hash) and by 3:17 its tests passed, including 10,000 random attempts to wall off the path completely and a determinism check. At 3:20 a small HTTP server let another model play the game over the network, so it can double as a benchmark. The sim suite is at 81 checks now.

The view came late, which is why this is a screenshot of a board with plain flat ground. The playable board with its isometric projection landed at 4:43 pm, along with the dock of seven defenders: sandbag wall, rifleman, mine sweeper, sniper, machine gunner, bazooka and mortar crew. A second level, a desk with cereal boxes and a ruler for a bridge, arrived at 4:41.

Most of the commits were the model correcting itself. Defenders were solid for placement but the pathfinder walked straight through them, which a wall-walk fix handled at 4:25. An art review at 4:07 sent the whole roster back for new poses. A helicopter's rotor floated away from its mast and then crashed the game on death through a double free. Later work added a balance harness and a capture gallery of eleven conditions.

I haven't played a full game of it myself, and the balance numbers come from scripted bots, not people. The art is placeholder-quality in spots, so treat the screenshot as the high-water mark of the day, not a promise. The model, the brief and the rest of the afternoon are covered in a longer write-up on [the AI Benchmark Suite page](/aibenchmarksuite/2026-12-06/).
