---
project: Golfprompt
title: Quiet Links Golf Game Gets a Real Golfer and Phone Controls
summary: My browser golf game now has a real golfer who hits the ball, a loading screen, and touch controls that run on a phone instead of crawling.
---

Tuesday's 17 commits replaced the red warning card in Quiet Links with an actual animated golfer, added crisp mobile touch controls, and trimmed down the geometry until throttled phones no longer crawl at one frame per second. Following [Monday's tee-box baseline](/golfprompt/2026-11-16/), a playable hole finally looks and swings like a real golf game.

![The game on a phone-sized screen, with the golfer standing after a swing and touch pads at the bottom corners](golfprompt-quiet-links-phone-touch-controls.png)
*Quiet Links in a phone-sized window on 17 November, with the stat panels, club buttons, aim pad and swing pad.*

Compressing textures shrunk the `16`-file art bundle from `70 MB` down to `9.6 MB` (briefly breaking `gltf` byte offsets and hiding the golfer until fixed and verified), while clearing five impact bugs including a `1.8 m` turf yank, `249`-yard carries, and a stiff scarecrow stance. Cutting triangle counts from `655,628` (`320k` base) to `157,460` lifted 4x-throttled performance from `1 fps` to `76 fps` alongside new aim/swing pads, a megabyte loader, and a preview restart fix.

The `62` unit tests and `20` browser tests didn't run again after the last polish commits landed tonight, and mobile behavior wasn't checked on a real phone yet—strictly inside an emulated browser viewport.
