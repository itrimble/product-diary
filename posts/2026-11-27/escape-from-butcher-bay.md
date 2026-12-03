---
project: Escape from Butcher Bay
title: Butcher Bay Gets an In-Game Level Selector
summary: The Mac conversion gained a level selector; its first automated sweep needed closer scrutiny.
---
I can now choose where to start in the Mac conversion of Butcher Bay instead of playing through the opening every time I want to examine another area. The selector lists the game's 39 level packages. My first automated sweep looked encouraging, but a later check found that its pictures could belong to the wrong level.

![The Butcher Bay level selector with Recreation Courtyard marked active](butcher-bay-level-selector-nov-27.jpg)
*The level selector on my Mac, captured November 27, 2026. Recreation Courtyard is marked active, with the other levels listed by chapter.*

The [November 25 diary](/escape-from-butcher-bay/2026-11-25/) covered earlier controls and rendering. The November 27 sweep reported 33 packages with lit frames, four black and two stalled, but a selector test conflicted on two. On November 28 I found that the capture checks could accept a package-open message without proving the frame belonged to the requested map, so that count isn't verified level coverage yet. Those counts remain historical reports. A later Corporate Office run recorded five candidate lights after a detector fix; their positions and the current build's performance still need verification. The [comparison notes](https://github.com/itrimble/escape-from-butcher-bay#finding-the-missing-lights--november-28-2026) explain the same-frame views below.

![The same Butcher Bay arrival frame with ray tracing bypassed on the left and composited on the right](butcher-bay-arrival-rt-comparison-20261128.jpg)
*The arrival view captured November 28, 2026. Both halves come from the same frame; the title overlay belongs to the capture.*

<video controls preload="none" playsinline aria-label="Play the same-frame ray tracing comparison" poster="/assets/2026-11-27/butcher-bay-arrival-rt-comparison-20261128.jpg"><source src="/assets/2026-11-27/butcher-bay-arrival-rt-wipe-20261128.mp4" type="video/mp4">Your browser cannot play this video.</video>

*The same November 28, 2026 frame with a moving divider. The wipe is an edit, not gameplay footage; both sides received the same display-gamma lift.*

| Evidence | What it establishes |
| --- | --- |
| Level selector | The menu lists 39 packages; a listed package isn't a completed level. |
| November 27 sweep | The earlier 33 lit-frame report needs map-identity checks before it can count as coverage. |
| November 28 light check | Five candidate lights were recorded in one Corporate Office view; their positions and wider behavior stay unverified. |
