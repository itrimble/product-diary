---
project: SnapDog
title: SnapDog Fixes Flipped Arrows and Misplaced Click Rings
summary: Arrows drawn leftward no longer flip, new captures open clean, and click rings in recordings land on the click.
---
Three small SnapDog bugs had lingered right under active use, and all three are cleanly squashed following [September's focus work](/snapdog/2026-09-30/). Dragging arrows left or up no longer flips arrowheads backward, opening fresh screenshots won't resurrect stale markings from prior captures, and yellow recording click rings highlight straight over pointers instead of swooping in from a corner. Each patch brings tests that fail immediately if removed.

Arrow geometry broke because endpoints came from unsigned width and height rectangles instead of signed drag deltas; preserving signs aligns both live previews and saved shapes. Stale editors lingered because reused windows held old canvas state, so reloading images cleanly resets pan and zoom without clipping the toolbar, while step-number undo restores numbers properly. Click rings flew from corners because zero-sized layers anchored scaling animations outside clicks instead of centering coordinates in panel space — that's why resizing the ring layer fixed it immediately.

Meanwhile the product website got a usability polish: real live workflows replaced static settings panes, on-device analysis gained motion, mobile grids settled, recording sections play clips directly, and production edits synced cleanly back to git.
