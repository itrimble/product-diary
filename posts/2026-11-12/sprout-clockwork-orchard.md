---
project: Sprout and the Clockwork Orchard
title: Sprout and the Clockwork Orchard Is a Playable Platformer
summary: A new original 3D platformer, with one finished level and gamepad support checked on a real controller, now runs in a web browser.
---

Sprout and the Clockwork Orchard is now a real playable 3D platformer running straight in a browser, starring a tiny beetle named Pip racing toward the Sunseed. Every sound effect, bit of generated art, and movement curve lives inside one custom 3D codebase, giving [Thursday's dual release](/sprout-platformer-os-pi-classic-installer/2026-11-12/) a surprisingly snappy first world to explore.

![The Windmill Meadows level with its goal counter and keyboard prompt](sprout-windmill-court-hud.png)
*The windmill court in Region I on 12 November, with the "6 / 20" collectible counter and the prompt to reach the Sunseed.*

Written in TypeScript and Three.js with custom axis-aligned bounding-box physics, movement includes coyote time, jump buffering, double jumps, dashes, camera wall pull-in, step-up clamping, and physics sub-stepping. One complete level out of `6` planned regions is playable today (tested directly with a physical DualShock 4 controller complete with rumble), alongside an automated bot that clears the course inside `21` written tests.

I haven't rerun that `21`-test suite since wrapping up the final controller tweaks tonight. Five regions remain unbuilt as well, though Windmill Meadows already plays cleanly enough to prove the core movement engine doesn't fall apart under real thumbsticks.
