---
project: Night Chorus
title: Night Chorus Gets Liquid Slag and a Button Shape Test
summary: Night Chorus, the crystal puzzle game once called Prism Shift, gained a flowing drowned-slag look and a test that catches lopsided menu buttons.
---

Night Chorus picked up both visual polish and stricter layout checks on Tuesday, adding a flowing liquid-slag shader for drowned mines and an automated test that rejects stretched menu buttons. It builds straight on [Monday's visual updates](/prismshift/2026-11-02/), catching layout drift before it can sneak into a release build.

The new shader scrolls liquid slag strictly across `exposed sides` instead of painting flat rock, while the pixel button check enforces clean nine-patch geometry across four test widths from `224` px to `480` px. I also updated the store support link, added a packager artwork-bundle test loading `2` sample config files, and reworked the Godot fleet helper script.

None of Tuesday's changes have actually been built or run through the engine yet, so there's no screenshot of the flowing slag in action. Until the test suite compiles and renders a frame, the new shader and layout rules aren't verified beyond reading the code.
