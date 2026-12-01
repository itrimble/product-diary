---
project: Eternal Darkness
title: "Eternal Darkness: Cutting a Trailer, and the Deck's Last Gap"
summary: "Three days on the Eternal Darkness recompilation: a trailer taught by the guides and scored by a grader I wrote, a prologue captured at sixty frames, a menu harness beaten by one input, and a crash I caused in my own save code."
format: longform
stats: Trailer = 24 s and 33 s cuts, 1080p | Prologue = 1280x720 at 60 fps | Grader = 0 to 100 from the file | Deck = 60.19 Hz measured | Audio = 44.1 kHz device, 32 kHz guest, rate 1.000x | Crash = mine, fixed in 8f3d5e2
---

The trailer is the part people see, so it is the part I spent three days on, and it took five cuts to learn that the problem was never the editing.

## Four cuts that measured well and felt wrong

I built a grader first, because I did not trust my own eye after the first cut. It reads the finished file: finds shot boundaries from the pixels, counts the shots, measures how long each one holds, watches the cut rate rise or fall across the film, checks whether the first second is motion or a title card, and listens to the soundtrack. It came back with a number.

The fourth cut scored **96 out of 100**. It was also dull, and I could not say why until I counted what was actually in it: **five distinct visuals** — the mansion observatory, the cathedral infirmary, the Tome, the options book, the Poe quote — re-used nineteen times. The grader passed it because its variety check counted *shots*, not *places*. That is a blind spot I had built in, and it explains four cuts in a row that obeyed every rule and told nobody anything.

## What the guides actually say

Reading the same sources again, with numbers this time, the mistake is obvious in hindsight. Derek Lieu's structure is *tell, show, repeat* — a hook in the first five seconds, the core loop by twenty-five, escalation after that, and each idea as a caption followed immediately by the gameplay that proves it. The shot list is supposed to be written *before* the clips, eight to twelve beats, because a trailer has its own arc. Shot lengths run 2 to 4 seconds while establishing, 1 to 2 in a montage, half a second to a second at the peak. A teaser is 30 to 45 seconds; a gameplay trailer is 60 to 90.

And the original 2001 Eternal Darkness teaser sold one scene: Maximilian Roivas in his cell, mad, warning of the apocalypse. A man, a room, a promise. I had been selling a menu.

<video controls preload="none" poster="/assets/2026-12-01/frame-9.0.png">
<source src="/assets/2026-12-01/eternal-darkness-trailer-24s.mp4" type="video/mp4">
</video>

*The 24 second cut, rendered 1 December 2026. The story beats open it, the proof follows, and the title lands on the last hit of the score.*

## The story cut

So the fifth cut starts with the game's own prologue film, which had been sitting on the disc the whole time:

*In 1760 a man found a book.* The leather, in close-up, with the game's own subtitle underneath.

*It told him what was coming.* The creature, its shape filling the frame.

*He could not stop it.* The mansion at night with the red sigil burned across it.

*His granddaughter came looking.* Alexandra, in the observatory, unchanged since 2002.

![The prologue's book with its own line underneath](frame-1.0.png)

*The book and its line, from the 24 second cut, on 1 December 2026. The caption sits at the top because the film already prints its own subtitle along the bottom.*

Then the proof — the mansion, the cathedral, the Deck, the Tome — the two comparisons, and a cut rate that falls from one second to seven tenths before the title lands on the last hit.

![The creature from the prologue film](frame-3.0.png)

*The creature, 1 December 2026. The clean window is only 1.4 seconds long: the "in collaboration with" card fades in right after, so the shot is as long as the shot is.*

![Same frame at 480 and 1440 render lines](frame-12.0.png)

*The 480 against 1440 comparison, 1 December 2026. Both from the same moment in the mansion; the crop is 270 by 210 pixels of the bookcase, scaled up.*

![The blit against FSR 1](frame-15.0.png)

*Left the plain blit, right FSR 1, 1 December 2026. The difference is in the edges of the lettering and the shelf detail, not in the colours.*

![Three measured numbers: nineteen shots across five visuals, fifteen across eleven, and the Deck at 60.19 Hz](three-days-card.png)

*A chart, not a screen recording: the fourth cut's shot count against the sixth's, and the Deck's measured refresh from its own journal, rendered 1 December 2026. The animated version is on X and at the top of the repository.*

## The grader's second lesson

The grader scored the story cut **80**, lower than the 96 of the dull cut, and it was right about what it measures: my opening is deliberately slow, and the comparison shots in the middle flatten the acceleration. Then it taught me something about itself. Because it measured cuts by mean brightness, a cut between two dark gothic shots read as one long shot, so the hook scored 10 out of 20 on a film that plainly cuts three times in eight seconds. It now also compares brightness *histograms*, and ignores cuts closer together than a third of a second, because camera shake was being counted as editing.

A measuring instrument that disagrees with your eye is only useful if you can find out which of you is wrong. Twice now it has been the instrument.

## Capturing the prologue, and three traps

The prologue reel took several runs and cost me three afternoons' worth of confusion, all of it in the same place: the difference between the guest's frame counter and the number of frames the dump has presented since boot.

- `AURORA_FRAME_DUMP_COUNT` is the length of the *range*, not the number of files. `FIRST=2400 COUNT=44 STEP=60` produces exactly one frame, because only frame 2400 falls inside a 44-frame window.
- The frame counter restarts with every run, so asking for frame 10300 means a run that lasts at least 172 seconds.
- A shell heredoc ate the first letter of two filenames (`ansion-night`, `oe-quote`), which cost another cycle before I noticed.

The boot chain, mapped by dumping a frame every second:

| Frame | Screen |
| --- | --- |
| ~2400 | logos finish |
| 2400 to 4700 | the mansion exterior, the moon, the figure |
| ~9840 | memory card slot screen, "Press A to Continue" |
| after A | the prologue film: the book, then the creature |

## The harness, and the one input that beat it

Twelve chapters sit behind the title menu's *Jump to Game*, made reachable with `ED_UNLOCK_JUMP_TO_GAME=1`. To film them I built three small things, all still in the tree:

- `ED_MENU_LOG=1`, which prints the game's menu-screen byte. Screen 7 is the title menu; screen 9 is the chapter list.
- `ED_PAD_SCRIPT` conditions: `when:<screen>,<button>,<frames>[+delay]`, so a script waits for a screen instead of guessing a frame.
- `ED_MEM_DIFF`, which snapshots 64 KB at one moment, again later, and prints only what changed.

With those I found that a **twenty-frame hold** confirms the default row, where an eight-frame hold had been silently ignored for hours. And then I hit the wall: the highlight never moves. D-pad, analog stick and C-stick all leave *Start Game* selected, across seven runs, while the pad log proves the presses reach the guest. Something changes when Down is pressed — seven words at `0x8030514B` shift, like a scrolling window — but the cursor is stored somewhere I have not found. That is where the chapter work stops, honestly, and where it will resume.

## The Deck's audio, which was a real bug

A Big Picture switch on the Steam Deck left the game with dead input and audio running slow. The logs said the guest was fine: 60 frames a second, audio queue at `rate=1.000x`. What was wrong was underneath. Nothing in the port listened for the output device changing, so the stream stayed bound to a device that had gone away. It now installs an SDL event watch for audio device changes and, because that watch did not fire for a PipeWire restart, also compares the default device's format once a second while it is pushing.

Verified on the Deck: moving the playing stream onto the 48 kHz headphone sink and back keeps `rate=1.0002` with zero throttles, and regaining focus re-measures the display (`60.01 Hz` after a terminal stole it).

## The crash I caused

At 15:50 today the build I had just deployed died on launch:

```
[report] crash: SIGABRT (6) … __fortify_fail … __chk_fail … quickstate_init
```

I had added a line to log where the save states resolve, and handed `realpath()` a `QS_PATH_MAX` buffer when it writes up to `PATH_MAX`. `_FORTIFY_SOURCE` caught it and aborted. My bug, in a change meant to make saves easier to diagnose. Fixed by letting `realpath` allocate, committed as `8f3d5e2`, rebuilt, redeployed — and the game has been up since.

It is worth saying plainly: that is exactly the class of failure a buyer would have met on day one, and it was in my code, not the emulator's.

## What the Deck still owes a buyer

The card is mounted as slot A, 4 Mbit, and its file is still 122,988 bytes — the blank stub. Every save demonstrated so far is a *save state*, not a memory-card write. That is the open claim: launch, save to the card, quit, relaunch, load. The test is running as I write this.

The other open item is smaller and easier to fix: the window reports **1280x801**, not 1280 by 800. I have been cropping one row off every capture for weeks instead of fixing the layout maths.

## Sources

- [Game Trailers and Screenshots Guide — presskit.gg](https://presskit.gg/field-guides/game-trailers-screenshots-guide)
- [Cut the Trailer Before You Film It — GameDesignerX](https://gamedesignerx.com/blog/cut-the-trailer-before-you-film-it-a-shot-list-for-your-game-s-first-75-seconds)
- [Top trailers on GameCube — Nintendojo](https://www.nintendojo.fr/articles/nouvelles/edito-top-10-des-trailers-sur-gamecube)

The earlier entry on this port is [Eternal Darkness: 4K on the Mac, 1080p under the Television](/eternal-darkness/2026-11-20/).
