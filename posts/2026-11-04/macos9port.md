---
project: OS Pi
title: OS Pi Classic Game Music Still Plays Each Note Twice
summary: OS Pi ran Monkey Island with steady audio counters all day, but I still hear the opening music doubled, so the sound problem isn't fixed.
---

OS Pi, my classic-Mac-style desktop, still can't play Monkey Island's opening SCUMM Bar theme cleanly after 23 commits of timing instrumentation on Wednesday. Every note in the first 20 seconds still sounds doubled to my ear before settling down, even while every pipeline metric insists the audio stream is healthy—so I'm trusting my ears over the counters.

Updating the emulator runtime to pace against a 16 MHz 68020 clock fixed display sync cleanly (`60` fps, `~48,000` audio frames/s, zero underruns, zero clipped samples once past a single `754 ms` startup stall with `34,304` silent frames). The event trace logged `26` note triggers over those opening 20 seconds with zero duplicate notes inside `250 ms`, ruling out the game engine itself, and killing a stray duplicate emulator process didn't clear the doubling either. Since I haven't dumped raw PCM audio to disk yet (while UI automation couldn't click `Applications` and the sequel's copy-protection screen stays blocked), capturing real waveform samples comes next before guessing at drivers—before continuing in [Friday's OS Pi audio pacing entry](/macos9port/2026-11-06/).
