---
project: Daily Story
title: Golfprompt and Butcher Bay Reach the Steam Deck
summary: Golfprompt now plays offline on my Steam Deck, Butcher Bay starts there but crawls, and OS Pi still cannot run QuickTime.
format: longform
stats: Golfprompt changes = 25 | OS Pi builds shipped = 43 | Butcher Bay sweep = 32 clean captures of 38 | Deck frame rate (Butcher Bay) = 1 to 3 fps | Lab unit tests = 304 passing
---

Golfprompt, my browser golf game, now starts from the Steam Deck library with no network, takes controller buttons and plays all three courses. A first Deck build of Escape from Butcher Bay also launched and drew a picture, though far too slowly to play. Most of 1 December was handhelds and the tests that tell me whether to believe them.

## Golfprompt on a seven-inch screen

The Deck work came first because it was the one thing I could finish. Golfprompt got an offline package, a compact shot display with fullscreen launch, and button pictures that match the controller in your hands. The shoulder buttons sit beside the club name, and View brings the yardage book back. Twenty-five changes went in. Most were small.

The visible part was the swing meter. On a small screen held close I could not tell ten percent power from full, so I spread six percentage marks around the arc and put a short line from each back to its tick. The middle number now shows live power during the swing.

![Golfprompt on Bramble Heath hole 1 showing the swing arc with six percentage marks around it](golfprompt-swing-meter-percent-marks.jpg)

*Golfprompt on the first tee of Bramble Heath, captured 1 December 2026 in a desktop browser window. Look at the arc: 10, 25, 50 and 75 percent each get a mark with a short line back to the tick.*

My first bigger version covered the distance on the course sign, so I raised the sign. The automated check measured the scale lettering at 15.5 to 21.1 pixels tall across three test window sizes. That is a measurement, not a verdict. The verdict from eight inches away belongs to a handheld round I have not played yet.

A windowed check also caught something dull and real. A button fit inside the game window but ended up under the desktop dock: the game area stopped at 522.2 pixels and the dock began at 527. The viewport now stays above the panel.

![Golfprompt's pause menu with Resume play, Controls, Options and Quit game, at a Steam Deck sized window](golfprompt-steam-deck-pause-menu.png)

*The pause menu on Quiet Links hole 1, captured 1 December 2026 in a window sized like the Deck's screen (1280 by 801). This is a window on a Mac, not a photo of the handheld.*

What I did not verify: how the shoulder buttons feel after nine holes, sound through speakers, and play on a phone or television. A scripted round of 27 holes in 90 strokes with no penalties cannot tell me any of that. The full list is in the [Golfprompt entry](/golfprompt/2026-12-01/).

## Butcher Bay: the game was fine, my shortcut was the bug

For three days I thought my Mac conversion of Escape from Butcher Bay froze on its first real level. It does not. The game's own Checkpoints menu loads the same save and the level runs at 60 frames a second. What was broken was a shortcut I wrote for jumping between levels while testing. It asks the engine to change maps mid-session, which is not how the retail game moves between levels.

I lost most of a day instrumenting the frame handoff, and every probe pointed one layer further down. Opening a menu and picking a save took a minute and settled it. I had been treating my own tool as the game.

![A three-panel strip for the Arrival level showing before, after the scene-ready signal, and a reference frame](butcher-bay-arrival-before-after-reference.jpg)

*A comparison strip from the level sweep, generated 30 November 2026. Left to right: the level before the scene-ready signal, after it, and the reference. The strip is the project's own check, not a hand-picked beauty shot.*

The sweep, which boots the game and captures a frame per level, did better once I stopped sharing a process between runs.

| Result | Levels |
| --- | --- |
| Clean captures after one-at-a-time reruns | 32 of 38 packages |
| Real low-frame stalls | 3 |
| Drew fine, never held still long enough for my capture rule | 2 |
| Never reported ready | 1 |

I still cannot call the 39-level selector a verified playthrough. Note the counts: 38 packages in the sweep, 39 levels in the selector. I did not reconcile the one-level gap.

The Deck build was three fixes. The Linux renderer called helpers hidden inside an Apple-only block. The game silently fell back to a software framebuffer because the OpenGL path was opt-in on Linux. And audio stalled the boot because the sound-chip trap used a Windows exception route that does nothing on Linux. It now uses the same fault-catching route as the Apple Silicon build. Result: 1 to 3 frames a second on the Deck. Not playable. I also have not loaded a save there to see whether gameplay beats the intro.

I put the thread-stack pool back to 32 slots, since a normal boot creates ten workers and the old cap of 8 always spilled into a fallback. One level switch held 60 frames a second afterwards. I have not rerun the whole sweep, so the freeze I blamed on 32 slots on 28 November (the [29 November story](/inkling-speed-butcher-bay-retraction-eternal-darkness-deck/2026-11-29/) covers the retraction of an earlier claim) is a live risk, not a disproved one. The [Butcher Bay entry](/escape-from-butcher-bay/2026-12-01/) has the detail.

## Eternal Darkness: the trailer, and a Deck bug that was mine to fix

The day's long article is the [Eternal Darkness trailer piece](/eternal-darkness-trailer/2026-12-01/), so I will keep this short. I wrote a grader that scores a trailer from the file. It gave the dull fourth cut 96 out of 100, because it counted shots and not places. The story cut opens with the game's own prologue film and scored 80, which was the more honest number.

![The prologue's leather book in close-up with the line In 1760 a man found a book](eternal-darkness-prologue-book-trailer-frame.png)

*A frame from the 24 second trailer cut, rendered 1 December 2026. The game's own subtitle runs along the bottom; the caption I added sits at the top so the two do not collide.*

On the Deck, switching to Big Picture left the game with dead input and slow audio, because nothing listened for the output device changing. That is fixed and measured on the handheld, at 60.19 Hz, a day after [the Deck hit 60 and the IOMMU tip failed](/eternal-darkness-steam-deck-iommu-tip-fails/2026-11-30/). The open claim is saving to the memory card and loading it back. That test was still running when the entry was written, and I have not seen its result.

## AI Benchmark Suite, OS Pi and mac-bin

Three smaller stories sat under the handheld work.

The [AI Benchmark Suite](/aibenchmarksuite/2026-12-01/) got a gallery that shows what each model actually built, so I can open the result and not trust a score. Security review found three holes in it, now closed. Two of my own bugs surfaced too: three Inkling apps rerun after a cut-off were scored zero, and 42 test lines had leaked into the real request log. The unit suite stood at 304 passing. I did not use the on-demand model loading for a real coding job, so that part rests on tests and review.

[OS Pi](/macos9port/2026-12-01/) gained a dozen small built-in tools, from a Command-Space launcher to a Calculator, Key Caps and Stickies. The thing I wanted most still fails: QuickTime halts on a component-manager error, and old programs still open as installers. I did not check the utilities by hand.

[mac-bin](/mac-bin/2026-12-01/) now mirrors my repositories to GitHub nightly and restores network settings. Setting that up turned up old commits holding secrets in two projects. I cleaned them and pushed. I have not confirmed those keys were rotated, and I did not run today's restore additions on a blank machine.

## What I would tell you

Test the real path before you debug the shortcut. Butcher Bay cost me three days to learn that.

A number from a tool you wrote is a claim about the tool. My trailer grader loved a boring film. Check it against your own eyes, and the other way round.

For a handheld, desktop windows are a proxy. They caught a button under the dock, which was worth having. They cannot tell you how a trigger feels in your hands.

Coverage was partial that day. The MacBook receipt was marked partial and some checkouts could not be read, so this is not a whole-fleet account.

## Sources

- [Steam Deck on the Steam store](https://store.steampowered.com/steamdeck), opened 2 December 2026 to confirm the handheld's public page; I used it only to confirm the product exists, not for specifications.
- [Game Trailers and Screenshots Guide on presskit.gg](https://presskit.gg/field-guides/game-trailers-screenshots-guide), opened 2 December 2026 (page title confirmed; not re-read in full).
- [Cut the Trailer Before You Film It on GameDesignerX](https://gamedesignerx.com/blog/cut-the-trailer-before-you-film-it-a-shot-list-for-your-game-s-first-75-seconds), opened 2 December 2026 (page title confirmed; not re-read in full).
