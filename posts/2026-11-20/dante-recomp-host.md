---
project: Dante Recomp Host
title: Dante Recomp Host Skips Ahead and Gets a Graphics Menu
summary: My Mac version of a PlayStation 3 game now reaches its first battle 47 seconds sooner and has a graphics settings page inside the game's own menu.
---
My Mac conversion of a PlayStation 3 game now reaches its first battle almost 47 seconds sooner and has a graphics page in its options menu. Each test used to spend nearly three minutes on the opening. It remains an experiment: no automated run has finished a level or written a save, as [Thursday's entry](/dante-recomp-host-plays-gow3-recomp-hangs/2026-11-19/) found.

The speed-up came from doubling the game's clock during the opening, then returning to normal before play. The initial four-times attempt gained almost nothing because the silent audio queue still drained in real time. Fixing that brought the battle forward by 26.7 percent.

| Recorded run on November 20, 2026 | Time to first battle | What changed |
| --- | ---: | --- |
| Baseline | 175.5 s | Normal opening |
| Initial four-times-speed attempt | 174.7 s | Audio still paced the video |
| Double-speed opening with audio fix | 128.6 s | The silent queue no longer held the opening back |

The first corrected run missed the jump tutorial: the robot's attack timer started at launch, so the shorter opening changed its move at battle. I re-anchored it to the first recognised gameplay frame. The next run reached the battle at 128.9 seconds, the jump tutorial at 242.0 and Death's arena at 382.9. Two later runs ended without a save, with the boss around 72 percent health at best.

The graphics page is a seventh row in the original Options list. It offers 30, 40 or 60 frames a second, 1x to 3x internal resolution, two upscalers and two edge smoothers. Upscaling and smoothing apply at once; frame rate and resolution wait for a restart. I changed the resolution from 2x to 3x in the real game and the setting saved. Choices that wouldn't be honest stay greyed out: uncapped frame rate, wide-range colour and baked lighting.

I looked at the screen and asked for the page to lose its brown backdrop and the title-bar readout, so the next build calls it simply Graphics. I haven't tested a physical controller, and my private 8.3 GB ad-hoc bundle isn't checked on a second Mac.
![The original Options list with Recomp Graphics as a new seventh row](dante-recomp-host-options-recomp-graphics-row.png)
*The Options list around 23:11 on 20 November 2026, with Recomp Graphics as a seventh row.*

<figure class="compare" data-before-label="2x internal" data-after-label="3x (4K) saved">
  <img src="/assets/2026-11-20/dante-recomp-host-recomp-graphics-menu-2x.png" alt="The Recomp Graphics page at 2x on 20 November 2026, still with the brown backdrop and title-bar readout">
  <img src="/assets/2026-11-20/dante-recomp-host-recomp-graphics-3x-saved.png" alt="The Recomp Graphics page after 3x 4K resolution was saved on 20 November 2026">
  <figcaption>Drag to compare the Recomp Graphics menu at 2x against saved 3x (4K) on 20 November 2026.</figcaption>
</figure>

<div class="evolution-strip">
  <figure class="evo-card"><img src="/assets/2026-11-19/dante-recomp-host-visceral-games-logo.png" alt="Visceral Games intro logo rendered on Mac"><figcaption><span class="evo-date">19 Nov</span> Visceral logo</figcaption></figure>
  <figure class="evo-card"><img src="/assets/2026-11-19/dante-recomp-host-title-screen.png" alt="Dante's Inferno title screen on Mac"><figcaption><span class="evo-date">19 Nov</span> Title screen</figcaption></figure>
  <figure class="evo-card"><img src="/assets/2026-11-19/dante-recomp-host-gameplay-acre.png" alt="Early gameplay geometry in Acre"><figcaption><span class="evo-date">19 Nov</span> Playable Acre</figcaption></figure>
  <figure class="evo-card"><img src="/assets/2026-11-20/dante-recomp-host-recomp-graphics-3x-saved.png" alt="Graphics menu at 3x resolution"><figcaption><span class="evo-date">20 Nov 2026</span> 3x saved</figcaption></figure>
</div>
