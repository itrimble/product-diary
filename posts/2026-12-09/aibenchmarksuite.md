---
project: AI Benchmark Suite
title: My AI Lab's New Engine Passes Its Three Coding Tests
summary: The faster engine I put on my two home AI computers on speed alone has now passed all three coding tasks I'd set, though one took far more trips.
stats: Coding tasks passed = 3 of 3 | Median task time = 16.3 min (old engine 16.8) | Queue fixes merged = 7
---
On Sunday evening I switched the engine that runs my everyday coding model on two small home AI computers, and I did it on a speed test alone. That broke a rule I'd set myself that afternoon. On Monday morning the new engine finally sat the three coding tasks the old one had aced, and it passed all three. Two of the tasks shared one machine, and a live coding session of mine landed on the other partway through. It's a pass on automatic checks only, nobody has judged the games by hand, and one task needed far more work than before.

The tasks are a browser arcade shooter, a small music player, and a Godot game in C++. Each run is scored on whether the files exist, it builds, it loads cleanly and it never calls out to the internet. All three scored 10 out of 10 on Halogen 0.22.2. The median task took 16.3 minutes against 16.8 on the old engine, with writing about 6% faster (87.4 against 82.7 tokens a second) and prompt reading about 22% faster. That's one run per task on each engine, so I'd treat the gaps as hints.

The Godot game is the caveat. On the old engine it took 85 requests and 16.8 minutes. On Halogen it took 151 requests and 25.2 minutes, even though its writing speed was the day's highest. I can't tell whether that's the engine or one wandering attempt.

![A frame from the Godot game the new engine wrote, with a small ship, asteroids and a fuel bar](halogen-orbital-salvage-frame-7-dec.png)

*A frame from the orbital-salvage game Qwen4 wrote on Halogen, captured headless on 7 December 2026 while the run was scored. It builds and runs, but whether it's fun is still unscored.*

The same Sunday evening I merged seven fixes to the lab queue: handing a box back after a cancelled job, noticing a killed takeover, treating a silent box as busy, keeping the last line of a dead job's output, and scoring in its own systemd unit so a queue restart can't lose a score. Monday exercised only two of those, the scoring unit (65 to 67 seconds from finished to scored) and two jobs sharing a box. The cap of two jobs per box was sized on the old engine's numbers, and I haven't remeasured it on Halogen. Both boxes were already running a newer build by this morning, so everything here is pinned to Monday.
