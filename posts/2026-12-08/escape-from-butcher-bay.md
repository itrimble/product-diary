---
project: Escape from Butcher Bay
title: Butcher Bay Port: Mod Loading Split and Boot Checks
summary: Four late-night changes to my Butcher Bay Mac port separate how mods load and add a check that the game boots, with no change to the picture.
---
My Mac port of Escape from Butcher Bay got four behind-the-scenes changes late on Tuesday, all committed at 11:25 pm. Nothing about the game looks different yet. They make mods easier to manage and give me a way to prove the game actually reaches its first scene, which matters more than it sounds when the whole port is a pile of recovered code.

The biggest is the mod loader. The code that decides which mods load, and in what order, used to live inside the same file that applies their changes to game files. I split it into its own catalog module of about 415 lines, and the overlay file shrank by roughly 350. The plugin interface got its own header too. The overlay tests were extended, and the build commands in the docs now compile the new file.

A smaller fix covers flat 2D drawing. The Metal renderer was squeezing menu-style screens into a 4:3 box when they were really full-screen quads, two triangles each. It now leaves those alone. Two optional diagnostic switches log textured 2D draws, which I'll need when the next odd screen shows up.

The other two are tooling. A thread-creation log line now warns when the handle pointer sits below 0x1000, a sign that a fake handle was written into scratch memory. A new level-coverage script merges scene check results into one report across 39 packages, and the boot check can verify a transition without warping.

I added fixture tests for the new scripts. I haven't played the game on these builds today, so the widescreen fix is verified only by the tests and diagnostics, not by eye.
