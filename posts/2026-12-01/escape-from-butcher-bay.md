---
project: Escape from Butcher Bay
title: Butcher Bay Was Fine; My Test Shortcut Was the Bug
summary: The level I chased for days loads fine through the game's own menu, and a first Steam Deck build now runs, though far too slowly to play.
---
For three days I thought my Mac conversion of Escape from Butcher Bay froze on its first real level. It doesn't. The game's own checkpoint menu loads the same save and the level runs at 60 frames a second. The thing that was broken was a shortcut I built for jumping between levels while testing. I had been treating the shortcut as the game. A separate result from the same day: a first version for the Steam Deck now starts and draws, at only 1 to 3 frames a second, so it isn't playable.

The shortcut asks the engine to change maps mid-session, which is not how the retail game moves between levels. When it failed I instrumented the frame handoff for most of a day and every probe pointed one layer further down. Opening the Checkpoints menu and choosing the Abbott save took a minute and answered the question. One catch for the test tooling: a checkpoint load never prints the scene-ready line the shortcut does, so the check has to read the level name and a load count of zero instead.

The level sweep, which boots the game and captures a frame per level, got 28 of 38 packages on its first batch. Rerun one at a time, four of the misses were artifacts of sharing a process, which makes 32 clean captures. Of the rest, three levels are real low-frame stalls, two drew fine but never held still long enough for my capture rule, and one never reported ready. I still cannot call the 39-level selector a verified playthrough.

The Deck work was three fixes. The Linux renderer called helper functions hidden inside an Apple-only block, so the build failed. The game also silently fell back to a software framebuffer because the OpenGL path was opt-in on Linux, and it is now the default there. Audio then stalled the boot, because the sound-chip trap used a Windows exception route that does nothing on Linux. It now uses the same fault-catching route as the Apple Silicon build, and the guest gets past sound setup.

The thread-stack pool went back to 32 slots, since a normal boot creates ten workers and the old cap of 8 always spilled into the inline fallback. One level switch held 60 frames a second afterwards. I haven't rerun the full sweep, so the freeze I blamed on 32 slots on [28 November](/escape-from-butcher-bay/2026-11-28/) is a live risk, not a disproved one. I also haven't loaded a save on the Deck to see whether gameplay beats the intro.
