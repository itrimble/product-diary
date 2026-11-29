---
project: Eternal Darkness
title: Eternal Darkness Now Runs Its Windows Build on My Mac
summary: The Windows build of my Eternal Darkness conversion drew its first frames through a compatibility layer on a Mac, with play between 31 and 60 frames a second.
---
The Windows version of my Eternal Darkness conversion now runs on my Mac. Yesterday it opened a window and stopped without drawing anything. Today it drew the menus, ran a fight and walked a hall, and the Mac build I actually care about held 60 frames a second in steady play. Neither is a finished game, but the day moved the project from "does it start" to "how smooth is it".

The Windows build got there in stages. A Wine attempt failed because the graphics library needed a Direct3D layer that Wine lacks. Under CrossOver's D3DMetal it drew, once the package also carried the shader compiler library whose absence had stopped it the day before. Menus ran at 60. Play ran between 39 and 58, and the limit was the processor under Rosetta, not the graphics card. The memory card was not the cost either; scene loads were.

The native Mac build did better. A fight at 1440p sampled between 31 and 60 frames a second with a median of 54. Later runs held 60 in a heavy cutscene after I set a higher scheduling priority, and a room at 720p sampled 111 of 120 readings at 60, with a range of 52 to 60. One walk run was discarded because the machine was at load 17, and I did not retry a stick-driven walk, so that stays open.

I also added AMD's FSR 1 upscaling to the present path. It costs about 0.2 ms a frame and is on by default for pictures smaller than the window. The HDR surface format is real, but none of my screens offers headroom, so I could not look at it. I did not verify the Windows build on a physical PC. The [earlier Windows entry](/eternal-darkness/2026-11-27/) has the starting point.
