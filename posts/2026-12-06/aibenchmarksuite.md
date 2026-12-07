---
project: AI Benchmark Suite
title: AI Benchmark Suite Gets Team Runs and a Model Audit
summary: My home AI lab can now run teams of coding agents across both machines, build a gallery of their results, and I audited a new model for it.
stats: Commits on the day = 9 | Lab machines used for team runs = 2
---
My home AI lab got better at testing teams of coding models and at showing me what they built. Before Saturday it could run one model on one task. Now it can run a team of agents on both of its small computers at once, and when a test finishes it brings back screenshots of what the model made and builds a gallery page I can scroll through, instead of making me open folders.

The first big commit, just before 2 pm, added team runs on both boxes: a Switchback Siege task, team jobs in the queue tool, and a relay where one model's reasoning feeds the next. About 40 minutes later the benchmark runner learned to build that gallery page and to copy the screenshots home from the machine that produced them. Two automation changes followed: pull requests now run my product diary's own checker on changed blog drafts, and changed X drafts have to pass the offline publish checks before they can go anywhere.

The evening went to tuning. At 4:53 pm I audited Qwen4 35B on the Strix Halo chips and prepared configs for the 0.22.2 release of Halogen, the serving engine, and for a speed-up setup I call Gufo. An hour and a half later the exact Halogen build was pinned and the second box was pre-staged with it. The A/B results from that second box were recorded at 6:45 pm, and the Qwen4 model was added to the lab's command-line configs.

The same afternoon the lab was also the engine behind my toy soldier game, which is written up separately in [the armymen entry](/armymen/2026-12-06/).

A few drafts landed in the repository at 11:18 pm covering these runs. I checked their commit times against the log, but I haven't re-run their load-test numbers or the Halogen A/B comparison, so I'm not repeating any scores here. I also haven't run a team job from start to finish tonight to see the gallery work end to end.
