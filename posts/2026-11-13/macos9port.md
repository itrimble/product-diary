---
project: OS Pi
title: OS Pi Gets a Classic QuickTime Installer to Finish
summary: A classic QuickTime installer reached its success screen in a scripted test, though the installed player still did not play a movie.
---
My classic Mac project reached an encouraging point: a QuickTime installer got to its success screen. The test ran without a real window or mouse, and it did not show a movie playing. That distinction matters because getting an installer to finish is not the same as getting the software it installs to work.

In the [November 13 project record](https://github.com/itrimble/macos9port/commit/5a50360), a scripted run reached the success dialog after about 163 seconds of simulated guest time. The installer wrote its player, sample files and extensions into a scratch save area. Earlier attempts had stopped on missing system folders, long resource-fork names and a file-flush call. The [previous OS Pi diary](/macos9port/2026-11-12/) followed the project before this installer test. The project notes record a passing test suite for the candidate, but I have not repeated the run for this entry.

Continue and Restart were not pressed in that installer test. A later headless attempt to start the player stopped before drawing a frame or producing audio. The test did not establish playback, a real-mouse installation or behavior on a classic Mac.
