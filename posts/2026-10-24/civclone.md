---
project: Epochs of Power
title: Epochs of Power Opponent Stops Peeking at Your Units
summary: The computer opponent in my strategy prototype no longer sees the whole map, so it now has to scout like a player would.
---
The computer rival in Epochs of Power used to cheat outright — knowing exactly where every city and unit stood across the map and marching straight at them. Now it only tracks tiles inside its own territories or two steps beyond active pieces, forcing scouts to wander into unvisited ground when blind so sneaky flanking actually pays off.

In `Core/EpochCore.cpp`, a dedicated `sees` check separates fog views per player instead of borrowing the human player's visibility table (marked cleanly in an old prototype comment as omniscient). Deterministic seed rolls drive scouting steps so saved matches replay reliably, though I haven't run core tests against the edit and uncommitted work doesn't ship itself.

Beside it, the README clarifies personal non-commercial scope while `docs/ASSETS.md` allows AI assets strictly under `ai.` filenames recording model, seed and prompt alongside the 27 low-poly hand-built meshes (`3,833` triangles total) — after a three-error build crash prevented taking a fresh live app shot following [yesterday's probes](/civclone/2026-10-23/).

![A contact sheet of the 27 low-poly cities, units and terrain pieces in the Epochs of Power mesh kit](epochs-of-power-mesh-review.png)
*The offline review sheet of the project's 27 original map pieces, from the project's art folder as it stood on 24 October.*
