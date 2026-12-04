---
project: Daily Story
title: Two Weeks of Visual Iterations in Comfy Golf and Butcher Bay
summary: Side-by-side dated captures show how Comfy Golf grew from a warning card to Steam Deck play, while Butcher Bay moved to 4K Metal.
format: longform
category: games
stats: Comfy Golf Window = 16 Nov to 1 Dec | Throttled Mobile FPS = 1 to 76 fps | Butcher Bay Window = 21 Nov to 2 Dec | Clean Level Sweeps = 32
---

Single screenshots tell you what a program looks like tonight, yet they hide what changed over two weeks of daily fixes. Putting dated captures from both my browser golf game and my Mac console conversion side by side makes the actual engineering work unmistakable: missing character cards turn into animated golfers, dark character shading gives way to clean lighting, and rough experiments grow real interfaces.

Building daily in public leaves a trail of individual screenshots scattered across separate dates. Pulling those matching views into one place highlights which fixes genuinely moved the needle—like shrinking texture bundles or rewriting a surface scissor rule—versus changes that only looked finished on a single frame.

## Comfy Golf: from warning card to Steam Deck

Sixteen days separated Comfy Golf's first red missing-art warning card on November 16 from an offline package running inside the Steam Deck library with scaled percentage arcs on December 1. Instead of guessing from commit messages alone, stacking five captured frames of the opening tee side by side makes every leap obvious at a glance.

<div class="evolution-strip">
  <figure class="evo-card">
    <span class="evo-date">16 Nov</span>
    <img src="/assets/2026-11-16/golfprompt-quiet-links-asset-pack-missing.png" alt="Quiet Links tee showing red missing art warning card">
    <figcaption>Red warning card standing in for missing character pack in 2026.</figcaption>
  </figure>
  <figure class="evo-card">
    <span class="evo-date">17 Nov</span>
    <img src="/assets/2026-11-17/golfprompt-quiet-links-golfer-at-address-desktop.png" alt="Golfer standing at address with desktop clubs and controls">
    <figcaption>Real golfer loaded after shrinking textures to 9.6 MB in 2026.</figcaption>
  </figure>
  <figure class="evo-card">
    <span class="evo-date">24 Nov</span>
    <img src="/assets/2026-11-24/quiet-links-pond-ray-tracing-on.png" alt="First hole pond reflecting trees with ray tracing enabled">
    <figcaption>Mirrored ray-traced pond reflections added on hole one in 2026.</figcaption>
  </figure>
  <figure class="evo-card">
    <span class="evo-date">25 Nov</span>
    <img src="/assets/2026-11-25/quiet-links-real-crowd-gallery.png" alt="Tee view with fairway stripes and 452-person spectator crowd">
    <figcaption>Fairway mowing stripes and 452 low-poly spectators in 2026.</figcaption>
  </figure>
  <figure class="evo-card">
    <span class="evo-date">1 Dec</span>
    <img src="/assets/2026-12-01/golfprompt-swing-meter-percent-marks.jpg" alt="Enlarged swing meter with six percentage tick marks">
    <figcaption>Offline Steam Deck layout with larger percentage swing marks in 2026.</figcaption>
  </figure>
</div>

Comparing the opening frame directly against December's handheld pass shows how much visual clutter also needed trimming along the way: the early tee box displayed walls of debug telemetry boxes in both upper corners, while the later Steam Deck view pared the interface down to a readable club card and curved power arc.

<figure class="compare" data-before-label="16 Nov" data-after-label="1 Dec">
  <img src="/assets/2026-11-16/golfprompt-quiet-links-asset-pack-missing.png" alt="Quiet Links hole one on November 16 with red warning card">
  <img src="/assets/2026-12-01/golfprompt-swing-meter-percent-marks.jpg" alt="Comfy Golf on December 1 with swing arc percent marks">
  <figcaption>Interactive slider comparing November 16's warning card against December 1's Steam Deck swing arc in 2026.</figcaption>
</figure>

![Four-panel visual comparison grid of Comfy Golf tee builds from November 16 to 25](comfy-golf-evolution-grid.png)
*Four-panel summary grid of Comfy Golf's opening tee progression between 16 November and 25 November 2026.*

The performance deltas underneath those screenshots were just as steep. On [November 17](/golfprompt/2026-11-17/), compressing the 16-file art bundle from `70 MB` to `9.6 MB` and slicing scene triangle load from `655,628` down to `157,460` lifted 4x-throttled mobile frame rates from `1 fps` to `76 fps`, before [November 24's pond shader](/golfprompt/2026-11-24/), [November 25's crowd gallery](/golfprompt/2026-11-25/), and [December 1's Deck bundle](/golfprompt/2026-12-01/) rounded out three playable nine-hole courses.

![Dumbbell comparison chart of Comfy Golf FPS, bundle size, and triangles](comfy-golf-iteration-deltas-2026-12-03.svg)
*Measured Comfy Golf deltas across mobile frame rate, bundle size, and scene triangles from November–December 2026 notes.*

<video controls preload="none" playsinline aria-label="Play animated Comfy Golf visual progression reel" poster="/assets/2026-12-03/comfy-golf-evolution-reel-poster.png"><source src="/assets/2026-12-03/comfy-golf-evolution-reel.mp4" type="video/mp4">Your browser cannot play this video.</video>

*Sixteen-day Comfy Golf timeline reel with milestone scrubber, rendered 3 December 2026 from dated project captures.*

Even with automated rounds finishing `27` holes cleanly in Chromium, physical phone speaker tests and full nine-hole handheld shoulder-button ergonomics aren't signed off yet—the screenshots confirm rendering fidelity, not real-thumb stamina.

## Butcher Bay: from dark cellblocks to 4K Metal

My macOS port of Escape from Butcher Bay went through an equally visible turnaround between November 21 and December 2. Early playable builds ran smoothly enough in OpenGL yet drew characters almost silhouette-dark, dropped a black band along the bottom of the courtyard, and froze on my own test shortcut.

<div class="evolution-strip">
  <figure class="evo-card">
    <span class="evo-date">21 Nov</span>
    <img src="/assets/2026-11-21/butcher-bay-mac-gameplay-cellblock.png" alt="Early Mac build in cellblock with overly dark character">
    <figcaption>Dark character combiner output in OpenGL cellblock on 21 Nov 2026.</figcaption>
  </figure>
  <figure class="evo-card">
    <span class="evo-date">23 Nov</span>
    <img src="/assets/2026-11-23/butcher-bay-metal-4k-courtyard.png" alt="Courtyard rendered through 4K native Metal path">
    <figcaption>Fixed scissor floor and native 4K Metal courtyard on 23 Nov 2026.</figcaption>
  </figure>
  <figure class="evo-card">
    <span class="evo-date">27 Nov</span>
    <img src="/assets/2026-11-27/butcher-bay-level-selector-nov-27.jpg" alt="In-game level selector listing 39 chapter packages">
    <figcaption>In-game 39-package level selector menu added on 27 Nov 2026.</figcaption>
  </figure>
  <figure class="evo-card">
    <span class="evo-date">2 Dec</span>
    <img src="/assets/2026-12-02/butcher-bay-level-sweep-contact-sheet.jpg" alt="Six-panel contact sheet across automated Butcher Bay level boots">
    <figcaption>Automated multi-level contact sheet filed on 2 Dec 2026.</figcaption>
  </figure>
</div>

Sliding directly between [November 21's OpenGL cellblock](/escape-from-butcher-bay/2026-11-21/) and [November 23's native Metal courtyard](/escape-from-butcher-bay/2026-11-23/) makes the lighting and scissor fixes impossible to miss, and subsequent entries added [the 39-package selector](/escape-from-butcher-bay/2026-11-27/) plus proof on [December 1](/escape-from-butcher-bay/2026-12-01/) and [December 2](/escape-from-butcher-bay/2026-12-02/) that the game's real menu loads cleanly while my shortcut pointer bug caused the stall.

<figure class="compare" data-before-label="21 Nov" data-after-label="23 Nov">
  <img src="/assets/2026-11-21/butcher-bay-mac-gameplay-cellblock.png" alt="Dark character cellblock capture on November 21">
  <img src="/assets/2026-11-23/butcher-bay-metal-4k-courtyard.png" alt="Native 4K Metal courtyard capture on November 23">
  <figcaption>Interactive slider comparing November 21 OpenGL darkness against November 23 4K Metal rendering in 2026.</figcaption>
</figure>

![Four-panel Butcher Bay Mac port progression grid across November and December](butcher-bay-evolution-grid.png)
*Twelve-day Butcher Bay Mac port progression grid covering OpenGL cellblocks, 4K Metal, level selection, and batch sweeps in 2026.*

<video controls preload="none" playsinline aria-label="Play animated Butcher Bay Mac port progression reel" poster="/assets/2026-12-03/butcher-bay-evolution-reel-poster.png"><source src="/assets/2026-12-03/butcher-bay-evolution-reel.mp4" type="video/mp4">Your browser cannot play this video.</video>

*Twelve-day Butcher Bay Mac port timeline reel, rendered 3 December 2026 from verified dated captures.*

As with Comfy Golf, visual continuity isn't a full retail QA pass: boot four in December 2's 26-level batch still failed to emit frames across four levels, the Steam Deck Linux build still runs at `1` to `3` frames per second, and nobody's played the full Mac campaign start to finish yet.

## Capturing iterations as you build instead of afterward

Assembling these two timelines manually meant digging back through six different date folders by hand. To make side-by-side comparisons and static SVG charts automatic across future builds, I added mid-session moment logging (`capture-moment.mjs`), a static SVG generator, an interactive compare/evolution strip layout, an evolution packager, and an opt-in adapter for local BenchmaXXer data (`18` sweep cards on [the December 2 benchmark comparison](/aibenchmarksuite/2026-12-02/)) without dirtying project git trees during coding sessions.

The payoff is simpler storytelling: when a view changes noticeably on screen—a shader fix, a HUD redraw, a benchmark win—capturing that exact view mid-session preserves clean assets for both `blog.remnantsecurity.com` and queued X previews at the moment the work is still warm.

The work kept moving on December 3 itself: [that day's Butcher Bay entry](/escape-from-butcher-bay/2026-12-03/) covers a Linux depth-readback fix on the first level.

## Sources

- [Escape from Butcher Bay Mac Port repository](https://github.com/itrimble/escape-from-butcher-bay), referenced 3 December 2026 for same-frame capture comparisons and level-sweep notes.
- [Product Diary repository](https://github.com/itrimble/product-diary), referenced 3 December 2026 for all underlying dated Comfy Golf and Butcher Bay screenshot archives (`posts/2026-11-16` through `posts/2026-12-02`).
