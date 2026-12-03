---
project: OS Pi
title: OS Pi Gets a Classic QuickTime Installer to Finish
summary: A classic QuickTime installer reached its success screen in a scripted test, though the installed player still did not play a movie.
---

A scripted test finally drove a classic QuickTime installer all the way to its completion screen on Friday, checking one big milestone off OS Pi's compatibility list. Getting the installer to finish cleanly didn't make the installed movie player work yet, though it proves the filesystem and resource handling underneath can survive real 1990s software setup steps.

Recorded in the [November 13 project record](https://github.com/itrimble/macos9port/commit/5a50360), the automated run ran roughly `163s` of guest time after patching missing system directories, long resource names, and disk flushes following [Thursday's installer hurdles](/macos9port/2026-11-12/). Once done, the target folder held the player, sample clips, and extensions safely on disk.

Nobody actually clicked Continue or Restart after the completion prompt, and launching the installed player stalls well before decoding a frame or emitting audio. The commit notes cite a passing regression suite that I didn't rerun tonight, so live playback remains tomorrow's fight.
