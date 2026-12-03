---
project: Daily Story
title: Sprout Platformer Playable, OS Pi Installs Classic Apps
summary: Sprout and the Clockwork Orchard became a playable web platformer in one day, while OS Pi gained a classic app installer and proven video decoding.
format: longform
stats: Sprout tests = 21 | Sprout regions playable = 1 of 6 | OS Pi default guest memory = 256 MB
---
On Thursday I got Sprout and the Clockwork Orchard far enough that anyone with a browser can play an entire level from start to finish. Meanwhile my classic-Mac-style desktop, OS Pi, picked up an installer for old software and hard log proof that embedded YouTube streams decode on the Mac's graphics chip — one milestone is real gameplay you can touch, while the other lays down essential plumbing.

## Sprout and the Clockwork Orchard: one level, start to finish

You steer Sprout, a garden caretaker in oversized boots, through Windmill Meadows while a glowing lantern beetle named Pip nudges you along toward the Sunseed ([Sprout entry](/sprout-clockwork-orchard/2026-11-12/)). Project notes claim all geometry and audio generate locally without third-party assets, though I haven't audited every file individually to confirm that yet.

![Sprout stands near a tall windmill with Pip glowing beside them and a goal counter in the corner](sprout-windmill-court-hud.png)

*The windmill court in Windmill Meadows, captured 12 November 2026. Look at the water-drop counter reading 6 of 20 and the pill-shaped prompt telling you to reach the Sunseed.*

Built on [Three.js](https://threejs.org/), TypeScript and Vite, it skips external physics engines entirely in favour of hand-tuned AABB boxes. Platformers live or die on movement cadence, and tuning raw parameters directly makes all the difference: camera-relative analog steering, variable jump height, coyote time and jump buffering, double jump, midair dash, smart third-person wall pull-in, and step-up sub-stepping so fast dashes don't tunnel clean through thin ledges.

![Sprout stands on a round pink and gold platform with floating islands and a lantern post nearby](sprout-flower-stair-climb.png)

*The flower stair section, captured 12 November 2026 about twelve seconds into a run according to the on-screen timer. Notice the floating islands in the distance, which are the next jumps.*

## How I know the level can be finished

My favourite check across all 21 unit tests is an automated bot that clears Windmill Meadows end to end — if a tweak nudges a ledge too far, CI yells before a human trips over it (reported from Thursday's entry and not re-run while drafting this piece). Still, keep the scope honest: one playable slice exists out of six planned regions, leaving five worlds — hamlet, works, marsh, frozen peak and clockwork core — strictly on paper for now.

![Sprout runs toward a glowing golden seed under a wooden arch with leafy crowns](sprout-terrace-sunseed-goal.png)

*The terrace with the Sunseed at the end of the level, captured 12 November 2026. The seed glows under the wooden arch, and the timer reads 0:10, which comes from a testing run, not a human best.*

## Sprout on a real controller

I also verified DualShock 4 support on physical hardware — thumbsticks, jump height, double jump and tactile rumble (felt in hand, the only way rumble counts) over the standard [Gamepad API](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API), leaving Chrome laptop captures unused in the folder.

![Sprout crouches near a lantern post and an arch with a Gamepad badge in the top right](sprout-gamepad-start-clearing.png)

*The start clearing at full resolution, captured 12 November 2026 in a controller session. The badge in the top right reads GAMEPAD where the earlier shots read KEYBOARD, which is how the game tells you which input it sees.*

## OS Pi: an installer for old programs

Over in OS Pi ([day entry](/macos9port/2026-11-12/), continuing [Wednesday's PowerPC work](/macos9port/2026-11-11/)), Thursday focused on what vintage apps demand from their host. A new Install Classic Apps catalog validates downloads before extraction, default guest RAM jumps to 256 MB (32-bit addressing, with a 16 MB 24-bit toggle preserved), and per-app Get Info overrides precede compatibility rules and heuristics. Retail Quake III now boots local-only beside the demo safely, with zero screenshots included here since all Thursday runs stayed headless.

## OS Pi: proving the graphics chip decodes video

Smooth browser playback can mask CPU brute force, so I wired an env-gated diagnostic mode that scrapes Chromium's media and GPU internals straight to a log file:

| Check | Result |
|---|---|
| VP9 at 1080p | Platform video decoder in use |
| AV1 pre-roll ad | Platform video decoder in use |
| Decode status | Hardware accelerated |
| Machine | One A18 Pro Mac, macOS 27.2 |

That's strictly a narrow milestone: in-window compositor playback, H.264, 4K, sound sync, sustained ten-minute runs and multi-Mac hardware remain unchecked.

## OS Pi: the plumbing old software expects

File hooks now expose classic hierarchical directory IDs, enumeration, create, move and rename over real host folders, alongside a dummy print manager answering apps that refuse to start without a printer. Those resource and open-file fixes nudged the sixth PowerPC boot far enough to spot its Textures directory before stalling again, while splitting a monolithic Makefile (+471/-420 lines) preceded two evening gate merges at 19:07 and 19:39. Everything ran headless without an interactive GUI launch or final suite run, and the doubled-music bug from [earlier in the week](/statbar-snapdog-os-pi-build-fleet-sunday/2026-11-08/) still waits. Noise across four unrelated folders — Pipe Flow snapshots, Grok Bot fleet notes, Hermes inventory churn and a 14-line Tailscale edit — stayed out of Thursday's story.

## Where the vertical slice stops

Writing a level-beating bot before polishing world two pays off immediately, just as reading Chromium's actual decoder logs settles hardware acceleration far better than eyeballing 60 fps playback. Both projects earned real milestones Thursday without pretending to be finished — Sprout sits at one playable region out of six, and OS Pi proved GPU decode on one chip without watching it inside a live desktop window yet.

## Sources

- [Three.js](https://threejs.org/): 3D rendering engine behind Sprout and the Clockwork Orchard.
- [Gamepad API on MDN](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API): browser input interface for DualShock 4 controller support.
- Thursday logs cited inline: [Sprout](/sprout-clockwork-orchard/2026-11-12/), [OS Pi](/macos9port/2026-11-12/) and Sprout project captures from 12 November 2026.
