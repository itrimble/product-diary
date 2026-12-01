---
project: Escape from Butcher Bay
title: Butcher Bay Learns to Check Which Level It Is Showing
summary: My Butcher Bay test tool used to trust the game's word that a level had loaded, and it now checks the picture on screen and found one false pass.
---
My Mac conversion of Escape from Butcher Bay now checks which level is actually on screen, not just whether the game says it finished loading. That sounds like a small thing. It overturned part of my own test record: one level I had marked as working was a false pass, and two I had written off do draw their geometry. This is test tooling, not a playable change, and none of it is a new feature for players.

The old signal said the engine finished loading the level it was asked for. That describes engine state and says nothing about the frame the player sees. I had been looking at results by eye, one level at a time, with no recorded procedure. Now the presenter writes a 72-byte note beside every saved frame: the live level name, whether a load is still open, a request number and how many frames were shown after the scene was ready. A checking script fails the run if the note is missing, names a different level, shows a load still open, or the log sits at zero frames a second.

Three results changed. The first level, Abbott, was a false pass. Pa1_Infirmary does load. Pa2_PrisonExit and Pa2_Rail render geometry. Asking for a level that is already active is now ignored, which is what had wedged one boot of all thirteen levels, so the sweep boots once per level. I also found that two console commands I had treated as the same are different: changing the map and warping take different arguments, and the map-change route stays black on those two levels while the warp route shows geometry. I did not trace what the integer argument means, or where one odd call target came from.

One more oddity: Rail's recorded brightness is far higher than its neighbours, and the harness does not fail it for that. I do not know why it is so bright.

Checks: the local single-job build, 7 of 7 native tests and 63 of 63 harness tests. I did not recapture the day's picture set, and the ray-traced shadow cost is still unmeasured after the [withdrawal on 29 November](/escape-from-butcher-bay/2026-11-29/).
