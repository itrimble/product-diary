---
project: Daily Story
title: Golfprompt and Butcher Bay Reach the Steam Deck
summary: Golfprompt now plays offline on my Steam Deck with controller glyphs, while Butcher Bay runs at 1 to 3 fps there and OS Pi utilities ship.
format: longform
stats: Golfprompt changes = 25 | OS Pi builds shipped = 43 | Butcher Bay sweep = 32 clean captures of 38 | Deck frame rate (Butcher Bay) = 1 to 3 fps | Lab unit tests = 304 passing
---

Golfprompt, my browser golf game, now launches offline from my Steam Deck library with full controller prompts across all three courses. A first Linux build of Escape from Butcher Bay booted on the handheld and drew frames too, though far too slowly to actually play.

## Golfprompt on a seven-inch screen

I started with the Deck package because it was the one piece I knew I could finish before midnight. Golfprompt got an offline bundle, a tighter HUD with fullscreen launch, and glyph art that matches the physical controller in your hands instead of leaving keyboard hints on screen. Shoulder buttons sit right beside the club selector, and View toggles the yardage book across 25 mostly small fixes.

On a seven-inch screen held inches from your face, an unmarked swing arc makes 10 percent power look almost identical to 100 percent, so I placed six numeric percentage markers around the curve with short tick lines and put live power right in the middle during the swing.

![Golfprompt on Bramble Heath hole 1 showing the swing arc with six percentage marks around it](golfprompt-swing-meter-percent-marks.jpg)

*Golfprompt on the first tee of Bramble Heath, captured 1 December 2026 in a desktop browser window. Look at the arc: 10, 25, 50 and 75 percent each get a mark with a short line back to the tick.*

My first enlarged draft ran straight into the course distance sign, so I pushed the sign higher. Automated checks measured the yardage lettering at 15.5 to 21.1 pixels tall across three viewport presets, and another windowed check caught a footer button slipping behind the desktop dock where the viewport ended at 522.2 pixels and the panel began at 527. That clearance fix is tested cleanly on desktop, though a scripted 27-hole run in 90 strokes still isn't a real handheld round: I haven't felt shoulder-button fatigue over nine holes, checked speaker audio, or played on a phone or TV yet. The granular notes sit in the [Golfprompt entry](/golfprompt/2026-12-01/).

![Golfprompt's pause menu with Resume play, Controls, Options and Quit game, at a Steam Deck sized window](golfprompt-steam-deck-pause-menu.png)

*The pause menu on Quiet Links hole 1, captured 1 December 2026 in a window sized like the Deck's screen (1280 by 801). This is a window on a Mac, not a photo of the handheld.*

## Butcher Bay: the game wasn't broken, my shortcut was

For three days I'd assumed my Mac conversion of Escape from Butcher Bay froze on its first real level. It doesn't. Opening the game's own Checkpoints menu and loading a real save runs that same level smoothly at 60 frames a second.

The culprit wasn't the renderer or thread pool at all; it was my own level-hopping test shortcut, which told the engine to swap maps mid-session in a way the retail Xbox release never expects. I burned most of an afternoon instrumenting frame handoffs layer by layer before spending sixty seconds in the normal menu settled it. Treating a test harness like the real game is an expensive habit.

![A three-panel strip for the Arrival level showing before, after the scene-ready signal, and a reference frame](butcher-bay-arrival-before-after-reference.jpg)

*A comparison strip from the level sweep, generated 30 November 2026. Left to right: the level before the scene-ready signal, after it, and the reference. The strip is the project's own check, not a hand-picked beauty shot.*

Giving each level its own fresh process instead of reusing one session also turned an erratic sweep into a clear ledger, though the 39-entry level selector still has one unpackaged slot against the 38 packages in my test script:

| Result | Levels |
| --- | --- |
| Clean captures after one-at-a-time reruns | 32 of 38 packages |
| Real low-frame stalls | 3 |
| Drew fine, never held still long enough for my capture rule | 2 |
| Never reported ready | 1 |

Getting the Linux build onto the Steam Deck took three fixes: unblocking helpers hidden inside an Apple-only compile guard, turning on OpenGL so the renderer wouldn't drop into software fallback, and wiring sound-chip memory traps to the same signal path the Mac port uses instead of a Windows exception handler. It launches cleanly now, and runs at an unplayable 1 to 3 frames a second on the intro without an in-game save loaded yet.

I also raised the thread-stack pool back from 8 slots to 32 after noticing a normal boot spawns ten worker threads. Switching levels held 60 frames a second afterward, though I haven't rerun the entire sweep yet, so the freeze I blamed on 32 slots in [my 29 November Butcher Bay retraction](/inkling-speed-butcher-bay-retraction-eternal-darkness-deck/2026-11-29/) isn't ruled out until the full sweep passes. Everything else is in the [Butcher Bay entry](/escape-from-butcher-bay/2026-12-01/).

## Eternal Darkness: trailer pacing and a Deck audio fix

Because [the Eternal Darkness trailer essay](/eternal-darkness-trailer/2026-12-01/) covers three days of cutting and grading in full, here's the short version: an automated file grader I built gave my stiffest fourth trailer cut 96 out of 100 because it counted cut transitions while ignoring that only five locations repeated nineteen times. Opening with the disc's own prologue film fixed the hook, even though the grader gave that stronger cut an 80.

![The prologue's leather book in close-up with the line In 1760 a man found a book](eternal-darkness-prologue-book-trailer-frame.png)

*A frame from the 24 second trailer cut, rendered 1 December 2026. The game's own subtitle runs along the bottom; the caption I added sits at the top so the two do not collide.*

On the handheld, toggling Steam's Big Picture mode used to kill Eternal Darkness's controller input and drag audio into slow motion because nothing listened for output-device swaps. Installing an event watch plus a one-second format check fixed both cleanly: [a day after breaking 60 fps under gamescope](/eternal-darkness-steam-deck-iommu-tip-fails/2026-11-30/), the Deck holds 60.19 Hz switching between speakers and headphones. Real memory-card writes and reloads are still running in tests, so those remain unproven for now.

## AI Benchmark Suite, OS Pi, and mac-bin

Three infrastructure lanes moved in the background underneath the handheld work:

- **[AI Benchmark Suite](/aibenchmarksuite/2026-12-01/)** picked up a visual gallery of Inkling outputs so I don't have to take JSON scores at face value, alongside fixes for three security review findings, a premature-cutoff scoring bug across three Inkling apps, and 42 leaked test rows in request logs. All 304 unit tests pass, though on-demand model loading hasn't carried a live coding task yet.
- **[OS Pi](/macos9port/2026-12-01/)** shipped 43 cumulative builds with a Command-Space launcher, Calculator, Key Caps, and Stickies, none exercised by hand yet, while QuickTime still halts on a component error and dragged programs still open as installers.
- **[mac-bin](/mac-bin/2026-12-01/)** gained nightly GitHub mirror sync and network settings restore, which surfaced old secret commits in two repos; I purged history and pushed, though I still need to confirm every key was rotated and run a cold restore on a blank Mac.

## Where this leaves tomorrow

Half of Tuesday's progress came from distrusting my own instruments—a debug level shortcut masquerading as a game hang, a trailer grader rewarding monotony, and a desktop viewport pretending to be a Steam Deck. Fixing the measurement harnesses cost more hours than fixing the apps, which is why tomorrow starts with real controller runs on the Deck instead of another simulator sweep. Source coverage from my MacBook receipt was partial on 1 December because some checkouts couldn't be inspected, so treat this as what cleared verified local evidence instead of the entire fleet.

## Sources

- [Game Trailers and Screenshots Guide on presskit.gg](https://presskit.gg/field-guides/game-trailers-screenshots-guide), read for trailer hook timing and clip variety benchmarks used in the Eternal Darkness grader.
- [Cut the Trailer Before You Film It on GameDesignerX](https://gamedesignerx.com/blog/cut-the-trailer-before-you-film-it-a-shot-list-for-your-game-s-first-75-seconds), read for opening shot-list pacing and rhythm targets across the 24- and 33-second cuts.
