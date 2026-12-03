---
project: OS Pi
title: OS Pi Fixes Half-Speed Cutscenes in Monkey Island
summary: OS Pi was running Monkey Island's cutscenes at about half speed, and I found the cause: timed background chores were being skipped.
---
Monkey Island's cutscenes in OS Pi were running at about half speed on Friday, and I finally pinned down why. The classic adventure leans on small timed background tasks (drawing the next frame, ticking pauses, waking audio), and my desktop layer wasn't running them reliably. A scene meant to finish in 104 seconds stretched out to roughly 220. Now it runs on time, guarded by a test that fails if skipped ticks ever return.

Every time the emulated CPU completed a short 1-to-2-millisecond slice (16,000 to 32,000 cycles), the scheduler handed timer and screen-refresh helpers just a quarter of that budget. Both helpers refuse work below 10,000 instructions, so a 4,000-cycle slice got ignored almost every loop while the game waited on overdue ticks. Flooring that helper budget at 10,000 cycles inside `mac_runtime.c` fixed the drag immediately, and reproducing the bug outside the game confirmed it cleanly: 16 slices per tick blacked out the display for 110 seconds, whereas 4 worked fine.

Two companion fixes tightened pacing further: switching the window presenter to fixed 16.667-millisecond deadlines (replacing a 17-ms sleep plus copy loop that sagged to 50 fps) and raising audio thread priority. A 190-second SCUMM Bar test held a median 60.0 fps with zero underruns on this Mac, while a headless WAV runner and bridge automation driver confirmed 2,816 clean audio buffers across 130 seconds of Monkey Island 2 without starving once. One audio caveat remains open: I haven't listened directly to that latest run yet, the doubled-note glitch from [Wednesday's entry](/macos9port/2026-11-04/) stays unfixed, and the day ended with folder keyboard scrolling added after a single passing suite run.
