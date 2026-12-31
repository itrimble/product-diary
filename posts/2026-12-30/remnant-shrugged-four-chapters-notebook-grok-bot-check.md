---
project: Daily Story
title: Remnant Shrugged Adds Four Chapters; Grok Bot Loses a Task
summary: Remnant Shrugged now carries first-level choices into four prototype chapters with a notebook, and Grok Bot's morning check found one routine removed.
format: longform
---
Remnant Shrugged, my unreleased browser game, stopped being a single level on 30 December. Finish the first level and a button now carries your choices, the people you hurt and the replies you gave into four more prototype chapters, with a notebook of the run you can download. It still isn't playable by anyone but me, and I haven't played this part.

## Remnant Shrugged leaves level one behind

Two big checkpoints from a Claude Code session on the MacBook Pro made up the day. The first touched 950 files, and that number is the reason I can't say much about when things were written. It sweeps up earlier uncommitted work, so "950 files on the 30th" would be a lie. What the checkpoint does give me is a rewritten readme describing the new shape of the game: choose Begin New Shift, finish the first level, then continue into the later chapters and a stack of 72 jobs.

The readme also says the notebook opens with J on the quay and that a copy of the run downloads with P. On a Mac the game now opens from a double-click instead of needing a terminal. The earlier [entry on 29 December](/remnant-shrugged/2026-12-29/) covers the four endings of level one, and the [28 December entry](/remnant-shrugged/2026-12-28/) covers the spoken dialogue and consequences that this day builds on.

![The Tally shrine at the end of the gate-control hall in Low Water, a dark industrial room lit in blue and magenta](remnant-shrugged-low-water-gate-hall-dec28.jpg)

*The gate-control hall at the end of Low Water, from the project's own screenshot folder, dated 28 December 2026. It's the first level, not one of the new chapters, and it still shows the older block of status text. I have no picture of the chapters from the 30th.*

That screenshot is also the closest I've got to showing the game's controls. The "Click to capture mouse look" prompt at the top is the sort of step a browser asks for before a page can take over the mouse. MDN's description of the [Pointer Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API) calls it ideal for first-person 3D games. I haven't checked that this game uses that API, so treat the connection as a likely one.

## The second checkpoint added the notebook and new moves

The second commit, near midnight, was smaller: 44 files. It added the code behind the notebook and the hand-off between chapters. It also brought new files for the character's pulse, reflex and impact moves, each with tests beside it, and changed several opening scenes and the spoken-line system.

I can't tell you what those moves feel like in play, because nobody has recorded that. The tests exist, but a passing test says the code does what its author expected, not that it's fun to hold a controller through. The old captures below show the kind of rooms the new chapters will follow.

![A shrine of glowing golden halos at the far end of a dark gate-control hall, with lightning arcing across the ceiling](remnant-shrugged-gate-hall-shrine-halos-dec25.png)

*The same gate hall as it looked in one of the two competing builds on 25 December 2026, captured with Playwright. Notice the halos around the shrine and the controller prompts along the bottom. It's an earlier version of the level, not the 30 December code.*

## The speed numbers come from one machine

The readme gained a performance table. One uncapped run in headless Chrome at 1920 by 1080 on the MacBook Pro's M4 Max averaged 200 frames a second on the lowest quality setting and 49 on ultra. Ultra's slowest frame took 73 milliseconds, which means it will visibly stutter now and then. Nobody tested any of this on weaker hardware, and that's the number I'd want before saying the game runs well. A headless run also isn't the same as someone sitting in front of a window.

![A dark flooded pump gallery catwalk with electric arcs crossing the water and a pistol held in view](remnant-shrugged-pump-gallery-sump-arcs-dec25.png)

*The pump gallery from the same 25 December build, with the electrified sump on the left. Another earlier frame, not from the 30 December checkpoints.*

One caveat about all of the above. The MacBook's older-checkout folders and one other local checkout couldn't be read when the day's survey ran, so source coverage was incomplete. What I've described comes from the commit notes, the readme and file lists in the [30 December Remnant Shrugged entry](/remnant-shrugged/2026-12-30/), not from running the game.

## Grok Bot's morning check finds a routine gone

The assistant fleet's morning check was nearly identical to the day before, with one difference. A scheduled reminder that looked like a finished one-off had been removed, so the count of scheduled routines dropped from 56 to 55. The daily refresh rewrote 92 notes files, which is the same busy-looking pattern as recent mornings, and the profiles matched the previous audit with nothing added, removed or changed.

This time the check compared against audits written the day before, so the numbers are fresh measurements and not a guess from old data. The routine's own changelog calls the removed reminder a likely finished one-off. That's its guess. I haven't confirmed the reminder was meant to go, and I didn't log into any machine, so the counts are the routine's account of itself. The [29 December check](/grokbot/2026-12-29/) has the audit this one measured against, and the [30 December Grok Bot entry](/grokbot/2026-12-30/) has the rest.

## Sources

- [MDN: Pointer Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API), read 31 December 2026 for what the API does for first-person games.
- The day's project entries for [Remnant Shrugged](/remnant-shrugged/2026-12-30/) and [Grok Bot](/grokbot/2026-12-30/), plus the earlier [25 December build comparison](/remnant-shrugged-two-models-baton-milestones/2026-12-25/) that the older screenshots come from.
