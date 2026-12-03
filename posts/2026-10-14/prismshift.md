---
project: Prism Shift
title: Prism Shift on Apple TV Starts Reliably and Runs Smoother
summary: The Apple TV version of the crystal game now starts reliably on the shed television, steers with the remote's touch ring, and runs smoother.
---
Prism Shift's Apple TV build used to crash immediately on opening in the shed, yet following [Tuesday's TV installation](/prismshift/2026-10-13/) it launches reliably and steers crisply from the remote's touch ring. Title and pause cards match design references, every stage is individually pickable, and 36 achievements now track across runs.

Startup crashed under tvOS 27 because window creation didn't match updated lifecycle expectations. Fixing that wired UIKit press handlers straight through to pause menus (treating clickpad taps directly while preserving swipes) and repaired broken Back routes from Settings.

Dozens of micro-fixes smoothed frame pacing instead of one big refactor: keeping idle audio alive instead of restarting tracks, caching audio and shaders before world jumps, and pulling animated boards out of expensive focus searches (backed by keep-awake logs and Metal traces, though twin-TV frame comparisons haven't re-run). Dark Tide gained lit bubbles and boiling water, calm foam capped cleanly to cell bounds, and Core bursts opened breathing room in mixes — leaving live couch judgement and signed phone launch transport limits open.

![Prism Shift running in the simulator](prismshift.png)
*The Prism Shift menu on a phone simulator, with Continue Campaign greyed out and Play Challenge ready. Screenshot added to the diary on 15 October 2026.*
