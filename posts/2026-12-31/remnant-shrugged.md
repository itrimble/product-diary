---
project: Remnant Shrugged
title: Remnant Shrugged Gets a Harrow Street Chapter Rework
summary: Remnant Shrugged's later chapters now tie the lift, the hearing and the counting desk back to one buried past event, and old notebooks still open.
lifecycle: development
---
Remnant Shrugged, my unreleased browser game, spent 31 December tying its later chapters more tightly to one event from the player's past, called Harrow Street. What you say to a woman in a service lift, what you swear at the hearing and what you sign at the last desk now all feed the same thread, and the notebook that records your run follows it. Notebooks saved before the change should still open. The game is in development and isn't available to play.

None of this was committed by the end of the day. It's 65 edited files and four new ones in the level project on the MacBook Pro, and I'm describing it from the uncommitted changes, not from a finished checkpoint. The day's earlier history is in [the 30 December entry on the four prototype chapters](/remnant-shrugged/2026-12-30/).

The biggest piece is a new Harrow Street entry in the notebook's Compare view, which lines up related conversations side by side. It only shows the lift answer, the printed notice in the hall and the later testimony the player has already heard, so it can't spoil anything ahead of the run. The case notes also grew a Harrow Street page that changes with your choices: whether you told Mrs Pell the truth, whether you read the six names aloud and whether you signed a correction.

Old saves were the hard part. Exports now carry a script version, and the loader refuses a notebook that wants a different one. Before this revision the lift could be moved without that conversation, so the restore code recognises those older choices, marks them as earlier and keeps them only at their original page, even when a run is exported again. A new set of "doctor" tests reopens notebooks in the lift, at the hearing and at the pen.

Smaller changes: the readme now lists direct links for jumping to each chapter, and the hearing, counting desk and service cage each got a line of advice. Several character lines were reworded, and the tests were updated to match.

I didn't play any of it or run the tests myself. Source coverage was incomplete on the MacBook Pro, where a few other checkouts couldn't be read, and there's no picture because I didn't launch the game.
