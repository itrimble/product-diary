---
project: Remnant Shrugged
title: Two Local Models Build a Playable Browser Game End to End
summary: Two local AI models each built a five-milestone browser immersive sim under Baton, both passing all 18 automated play checks at 60 frames a second.
category: games
lifecycle: development
---

Two local AI models spent Christmas Eve building the same original browser game from scratch, five milestones apiece, with no human typing code between stages. Remnant Shrugged is an internal prototype and is not yet available, but both builds reached a playable night-time harbour level that runs at 60 frames a second and passes every automated movement, controller, and rendering check.

The shared brief in `seed/BRIEF.md` specifies "Low Water", a single first-person immersive sim level set at Saltgate, a storm-surge barrier outside the harbour city of Osmere after its civic machine stops answering. Both runs used Baton (`harness/launch.sh` and `harness/drive.sh`) with `cli/gemini` as reviewer and automated Playwright verification (`harness/test.sh`) running on the MacBook Pro's M4 Max Metal renderer. The faster run, `build-qwen4` using `lab/halogen-qwen4-35b-a3b`, cleared M1 through M5 in 203 minutes total (14, 79, 58, 29, and 23 minutes), finishing at 00:04 CT on December 24 with 10,182 lines under `src/` and 12 guards. Two afternoon polish commits at 14:44 CT and 15:13 CT (the second prompted simply with "make it better") upgraded its lighting, viewmodels, NPC feedback, and HUD.

![DeepSeek build of Remnant Shrugged showing Osmere Ferry 04, glowing skyline towers reflected in the flooded mudflat, and the bone-white ledger HUD](remnant-shrugged-deepseek-m5.png)

*DeepSeek V4.1 Flash's M5 build of Low Water at Mudflat Landing, captured 24 December 2026 at 19:50 CT, showing the dense sodium-orange and magenta skyline reflected across the harbour.*

The slower run, `build-deepseek` using `lab/deepseek-v4.1-flash`, took nearly 23 hours of wall time from 20:39 CT on December 23 to 19:50 CT on December 24 (M1 in 157 minutes, M2 in 305 minutes, M3 in 288 minutes, M4 completing at 14:44 CT, and M5 in 289 minutes). It produced 24 source files totaling 17,452 lines, 15 guards, procedural Web Audio (`src/audio.js`), save/load (`src/save.js`), and multiple endings (`src/endings.js`). Both builds passed 18 of 18 M5 checks at 60 fps, but DeepSeek's frame-contrast score hit 35.9 against Qwen4's 14.8, matching the richer skyline, reflections, and ribbed interior lighting visible in the captures.

![Qwen4 build of Remnant Shrugged after its second polish pass, showing a foreground streetlamp, two characters on the mudflat, and updated HUD](remnant-shrugged-qwen4-m5.png)

*Halogen Qwen4 35B-A3B's M5 build after its December 24 afternoon polish pass (15:11 CT), adding foreground lighting, visible NPCs, and compass direction in the HUD.*
