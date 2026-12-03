---
project: QixForge
title: QixForge Levels Get Hand-Built Obstacles and a Pace Choice
summary: Every level got hand-built obstacles to claim around, and a slower or faster game pace can now be chosen in the options.
---
QixForge stages aren't flat empty rectangles anymore. Following [yesterday's balance tuning](/qix-swift/2026-10-07/), every stage packs hand-placed solid walls and blocks excluded cleanly from your claim target so navigating around them doesn't tax completion math. Options also add a pace setting letting you choose Standard or 1.5x Fast play while keeping menus and music crisp, alongside a button to restore defaults.

Sweeping three campaign seeds tested the geometry directly: the average-skill bot cleared 282 of 300 runs (down slightly from 289 on open arenas), while experts crept from 298 to 299 and early stages swept 120 of 120. Eight stubborn boards (`58, 70, 78, 79, 83, 88, 89, 99`) form the tuning queue, four boards (`28, 30, 34, 39`) rotated after weak runs, and level 88 stayed unflipped because thin mirror gains didn't justify changing it.

Switching to `Fast` trims average runs from 44.6 to 31.4 seconds while dropping average clears to 265 of 300, powered by 1/60s simulator slicing and solid-excluding area math pinned down by unit fixtures — though 129 changed files still aren't committed yet.

![The QIX Sectors title menu on a phone simulator showing Continue, New Campaign, Endless and Scores](qix-swift.png)
*The game's title menu on a phone simulator, still named QIX Sectors, with Continue, New Campaign and Endless. Screenshot added to the diary on 9 October 2026.*
