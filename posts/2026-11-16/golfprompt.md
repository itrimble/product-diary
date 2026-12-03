---
project: Golfprompt
title: Quiet Links Golf Prototype Gets an Honest Missing-Art Card
summary: A one-hole 3D golf game built in a browser now plays start to finish, and its stand-in golfer has been replaced by a plain warning card.
---

Quiet Links now plays a complete 340-yard par four from tee to cup in the browser, trading rough placeholder geometry for a clear missing-art warning card wherever finished models aren't loaded yet. Instead of disguising missing assets under blocky shapes, [Monday's dual update](/snapdog-apple-review-golfprompt-missing-art/2026-11-16/) puts an honest diagnostic right on the tee box.

![The golf game at the tee, with a red warning card where the golfer should stand](golfprompt-quiet-links-asset-pack-missing.png)
*The Quiet Links tee on 16 November, with the red missing-art card and 335 yards to the cup.*

Across `7` late commits between `22:46` and `23:39` in Three.js and TypeScript, the prototype adds `4` weather modes, three-click and gesture swings across mouse, keyboard, and gamepad, fairway stripe tuning, and a `16`-file missing-art card check. All `44` unit tests, `9` browser tests, and strict TypeScript compilation ran green, while Mac mini over Tailscale hit `51 fps` after a `1.4s` load.

Only one hole exists so far, and that red placeholder card won't budge until the real character pack exports cleanly. Still, having the full shot-to-putt loop tested in real browsers locks the physics foundation down first.
