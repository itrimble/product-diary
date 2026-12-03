---
project: Pipe Flow
title: Pipe Flow's Website Now Plays Three Boards in the Browser
summary: The Pipe Flow website gained a playable three-board demo built from the game's own art and sound, and the game itself gained tests and a Linux build script.
---
Pipe Flow's website isn't just marketing screenshots anymore. Visitors now play three genuine boards built straight from mobile artwork, rules and ten original audio cues — keeping sound audible even when an iPhone's silent switch is flipped on, cleared across two evening review passes before going live.

![The Pipe Flow website homepage with its play section](plumberpuzzle-site.png)
*The Pipe Flow website homepage, rendered on 24 October 2026, the day after the playable demo was approved for the live site.*

Nothing in that preview fakes it: `play/play.js` drives real logic while `play/draw.js` renders copper pipes natively, patched to preload challenge badges ahead of UI checks and route silent-switch audio cleanly before deploy sign-off.

Meanwhile the game repo picked up six unit test suites covering menus, controls, screen orientation and pipe tracing, plus an early-level generator and a Linux build script matching Night Chorus after [Thursday's desktop catch-up](/pipe-flow/2026-10-22/) so tests won't trail behind ports.
