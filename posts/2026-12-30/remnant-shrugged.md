---
project: Remnant Shrugged
title: Remnant Shrugged Now Carries Your Choices Across Four Chapters
summary: Remnant Shrugged now carries your first-level choices into four prototype chapters, with a notebook and a downloadable copy of each run.
lifecycle: development
---
Remnant Shrugged, my unreleased browser game, stopped being a single level on 30 December. After you finish the first level, a button now carries what you did into four more prototype chapters, along with the people you hurt and the replies you left. A notebook records the run, and you can download a copy of it. On a Mac the game now opens from a double-click. It's still in development and isn't available to play.

Both commits that day were large checkpoints from a Claude Code session on the MacBook Pro, and they sweep up earlier uncommitted work. The first touched 950 files, so I can't say how much of it was written on the 30th. Its rewritten readme describes the new shape: choose Begin New Shift, finish the first level, then continue into the later chapters and a stack of 72 jobs. The same readme says the notebook opens with J on the quay and a copy of the run downloads with P.

The second commit, near midnight, was smaller: 44 files. It added the code behind the notebook and the hand-off between chapters, plus new files for the character's pulse, reflex and impact moves, with tests beside them. Several opening scenes and the spoken-line system changed too.

The readme also gained a performance table. One uncapped run in headless Chrome at 1920 by 1080 on the MacBook Pro's M4 Max averaged 200 frames a second on the lowest preset and 49 on ultra. Ultra's worst frame took 73 milliseconds, so it will stutter. Nobody tested that on weaker hardware.

I didn't play any of this. It's from the commit notes, the readme and the file lists, and the MacBook checkout was one of several the survey couldn't read fully, so source coverage was incomplete. Earlier work is in [the 29 December entry on the four endings](/remnant-shrugged/2026-12-29/).
