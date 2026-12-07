---
project: Daily Story
title: Plastic Front: A Local AI Builds My Toy Soldier Game
summary: A home-built language model made a playable toy soldier tower defense game called Plastic Front in one afternoon, and Butcher Bay and my voice tools moved too.
format: longform
stats: Plastic Front commits = 26 | Sim checks = 81 | Butcher Bay classes solved = 12 to 85 | Spoken summaries = 109
---
On Saturday I put a toy soldier tower defense game called Plastic Front on my screen for the first time, and a language model running on two small computers in my house wrote most of it in one afternoon. You place green plastic army men and watch tan ones march down a dirt path. It isn't available to anyone yet, and it's rough, but it plays.

## Plastic Front, built in about two and a half hours

The work ran from 2:55 pm to about 5:20 pm. By 3:09 the simulation core existed, with its grid, waves and commands, and by 3:17 its tests passed. Those tests included 10,000 random attempts to wall off the path completely, which a tower defense game has to refuse, plus a check that the same moves always give the same result. A few minutes later the model added a small server so another model could play the game over the network. That's the part I care about most, because it turns the game into a benchmark as well as a toy. The details are in [the Plastic Front entry](/armymen/2026-12-06/).

![The backyard level at wave 2 of 15 with five tan toy soldiers walking a dirt path and seven green defender cards along the bottom](plastic-front-backyard-wave-2.png)

*The backyard level as the build captured it on 6 December 2026: wave 2 of 15, 11 lives left, $220 to spend. The "Something got through!" text is the base leaking. The ground is plain flat green, which is as far as the art got.*

The view came late. The isometric board and the dock of seven defenders (sandbag wall, rifleman, mine sweeper, sniper, machine gunner, bazooka, mortar crew) landed at 4:43 pm, and a second level, a desk with a ruler for a bridge, showed up two minutes before that. The simulation suite sits at 81 checks.

Most of the commits were the model fixing itself, which I found more interesting than the happy path. Defenders counted as solid when you placed them, but the pathfinder walked straight through them, so enemies strolled across the wall. An art review at 4:07 sent the entire roster back for new poses. A helicopter's rotor floated away from its mast and then crashed the game on death through a double free. Those are the bugs a person would also write, only here they were found and fixed inside the same afternoon.

I should be plain about the limits. I haven't played a full game myself, and the balance numbers come from scripted bots, not people. Some of the art is placeholder, so treat this screenshot as the high-water mark of the day. The model, the brief and the rest of the afternoon are covered in [the AI Benchmark Suite entry](/aibenchmarksuite/2026-12-06/), and the game itself is built in [Godot](https://godotengine.org/), the free and open source engine.

## The lab learned to run teams

The same lab that wrote the game also got better at being tested. Before Saturday it could run one model on one task. By early afternoon it could run a team of agents across both of its Strix Halo boxes at once, with a Switchback Siege task, team jobs in the queue tool and a relay where one model's reasoning feeds the next. About 40 minutes later the runner learned to pull screenshots home from the machine that made them and to build a gallery page, so I scroll through pictures instead of opening folders.

Two automation changes followed. Pull requests now run my diary's own checker on any changed blog draft, and changed X drafts have to pass the offline publish checks first. In the evening I audited Qwen4 35B on the Strix chips, prepared configs for the 0.22.2 release of Halogen, the serving engine, and pinned that exact build. The second box's A/B results were recorded at 6:45 pm.

A few load-test drafts also landed late at night. I checked their commit times, but I haven't re-run their numbers or the Halogen comparison, so I'm not repeating any scores. I also haven't run a team job from start to finish to watch the gallery work end to end. For the earlier lab picture, [the two Bosgame M5s serving one DeepSeek model](/two-m5s-one-deepseek/2026-11-25/) is where it started.

## Butcher Bay got a gallery and 73 more solved classes

My Mac port of Escape from Butcher Bay now has a mod gallery page. It's a single page with captures of the HUD at 16:9 and 16:10, a 4K Mac view, and before and after pairs for a camera mod. It was the last commit of the night, at 11:18 pm.

![A dark in-game screen with an Info panel about the Journal above a black head-and-shoulders silhouette and a line of dialogue](butcher-bay-mac-mod-gallery-info-screen.png)

*An in-game frame from the Mac build, used as the plain gameplay reference shot in the new gallery page, captured 6 December 2026. The game's own Info panel is explaining the Journal.*

The less photogenic work was the naming. The game shipped with every function label stripped, so I'm recovering them one at a time, and 75 of the day's 99 commits were small passes at that. The number of fully understood classes went from 12 to 85. The class tables show 9,937 of 11,580 entries labelled, against 8,049 of 11,629 the day before, and I can't tell you how much of that is progress and how much is the total itself being corrected, since it moved too. Observed functions with names barely changed, from 688 to 694 of 2,871. After the 85, the report lists 145 classes as unsolvable and gives a reason for each unnamed function.

None of this changes what a player sees, and I haven't built or played the game against any of these names today. They're labels checked against profiler captures. The gallery's pictures I've reviewed only as files, on one machine. If you want the Linux side of this project, [the fake 60 fps story](/butcher-bay-linux-crash-fixed-fake-60-fps/2026-12-04/) explains why I treat any frame rate with suspicion.

## filelabel stopped needing me

[filelabel](/filelabel/2026-12-06/), the tool that [gives my scratch files readable Finder comments and tags](/filelabel-local-ai-file-labels/2026-12-04/), now runs in the background on the MacBook Pro. It watches Desktop, Documents and Downloads and labels new or changed files on its own. It also stopped re-reading everything each time. On a rerun that had been fingerprinting 111 files (about 101 MB), it now did 2 in 0.08 seconds, because a file whose size and modified time match what it saw last time is skipped.

I checked the background job live on the MacBook Pro, and CI now has a linter, a secrets scan and macOS unit tests. What I don't know is how it behaves when a download keeps growing for minutes. I haven't watched it over several days, and I didn't re-check the quality of the labels.

## The agents that talk back

The biggest write-up of the day isn't any of the above. [Voice by Default](/coding-agents-local-voice/2026-12-06/) covers my coding agents speaking a summary out loud when they finish: which project, what they did, and whether they need me. The voice is [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) running locally. In its first 18 hours it spoke 109 times, and only after I worked out why the assistant I use most hadn't said a word.

![A terminal log of three spoken summaries, each starting with its project name, one marked as having waited in a queue](narrator-log-project-labels-and-queue-2026-12-06.png)

*Three real summaries from the narrator log on my MacBook Pro, captured 6 December 2026. Each one starts with the project name, and the middle one waited 13.2 seconds behind another agent. Two of them are about Butcher Bay's graphics path, which is the same project as above.*

The part I'd flag for anyone building something similar is the security review. An automated reviewer found four holes in the relay that carries speech from my lab boxes to my Mac, one after each fix. I closed all of them. I have no sign anyone used any of it, and it would have needed a hostile program already running on my own lab box.

![A terminal showing seven relay security tests passing, including the squatter and middleman cases](relay-security-tests-2026-12-06.png)

*The relay's security tests on my MacBook Pro, captured 6 December 2026. The squatter and middleman tests each run a hostile server on a spare port and check that it never sees the secret or the text.*

## Where this leaves tomorrow

The odd thing about the day is that the game was the fast part. A model produced a simulation, a board and a roster in a couple of hours, and then the slow, human-shaped work was everything around it: checking that the numbers were real, fixing the labels in a stripped game, and teaching an agent to say who it was before it spoke.

Tomorrow I want to play Plastic Front start to finish myself, because the only people who've balanced it so far are scripted bots. I'd also like to run one team job through the lab and watch the gallery build on its own, since today I only trust it from the commit log. Butcher Bay's labelling continues, and Kimi still needs me to log it back in.

## Sources

I opened the two links below on 6 and 7 December 2026 for the engine and voice model descriptions. Everything else in this story comes from the day's project entries and my own logs, linked above.

- [Godot Engine](https://godotengine.org/): the free and open source 2D and 3D game engine Plastic Front is built with.
- [Kokoro-82M model card](https://huggingface.co/hexgrad/Kokoro-82M) on Hugging Face: the 82-million-parameter speech model behind the narrator.
