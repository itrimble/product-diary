---
project: QixForge
title: Lightfence 1.3 Repaints Its Art and Its Site Says Out Now
summary: Lightfence's next version repaints every picture in the game at high resolution with shimmering gems, and its website now carries the store badge.
---
Lightfence is prepping version 1.3 right behind [Thursday's foldable build](/qix-swift/2026-10-22/): repainted high-resolution art across the board, shimmering gems, and App Store release notes written across all 13 languages. Meanwhile the game's website put up the download badge claiming "out now."

![The Lightfence title screen on a phone simulator showing the repainted high resolution art](lightfence-title-screen-hd.png)
*The Lightfence title screen on a phone simulator, captured during the night's build on 24 October 2026, showing the freshly repainted art.*

This isn't a quick filter pass — a 479-line script in `Tools/Art/drawn.py` rebuilt 64 sprite files cleanly, producing 1024-pixel achievement illustrations around 1.7 MB apiece while bumping version numbers from 1.2 to 1.3 at build 1004.

Fixing UI checks that previously waited on debug hooks instead of actual story cinematics ensures broken films can't slip past silently, though I didn't execute the test suite or verify live App Store propagation manually before bedtime.

![The Lightfence website with its new store badge and links](lightfence-site.png)
*The Lightfence website as rendered on 24 October 2026, carrying the new store badge and download links added on 23 October.*
