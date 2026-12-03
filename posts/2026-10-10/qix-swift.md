---
project: QixForge
title: QixForge Moves to Your Beat and Adds Color-Vision Modes
summary: The game now plays music and visuals in time with your moves, and offers nine color-vision settings so key things are never told apart by color alone.
---
QixForge reacts directly to your moves with rhythm now, extending [Thursday's terrain overhaul](/qix-swift/2026-10-08/). Lines emit notes locked to each sector's key, large claims drop chords onto the beat, nearby monsters pulse trails red, and earning Overdrive briefly slows enemies while doubling scores. Nine color-vision modes also make borders, sparks and threats unmistakable beyond color alone.

Wiring music-sync logic added roughly 1,700 lines across a quantized director, audio synth and Overdrive rules — 35% claimed charges overdrive (`+0.16` per near miss), buying 8 seconds at `0.45x` enemy speed before paying `60 * claims` per percentage point claimed. Testing confirmed Overdrive doesn't drift balance data: across all 100 levels, expert and average bot runs stay byte-identical with an Audio slider muted down to zero cleanly.

Every vision preset (protanopia, deuteranopia, tritanopia, achromatopsia plus milder variants) enforces headless CIELAB color spacing (`>= 25`) and contrast (`>= 3:1`) across all ten sectors using dashed frames and hunter ticks — though working diffs still aren't committed alongside UI test passes.

![The QIX Sectors title menu on a phone simulator with Continue highlighted](qix-swift.png)
*The game's title menu on a phone simulator, still named QIX Sectors, with Continue highlighted. Screenshot added to the diary on 11 October 2026.*
