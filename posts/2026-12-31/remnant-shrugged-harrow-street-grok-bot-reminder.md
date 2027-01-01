---
project: Daily Story
title: Remnant Shrugged Ties Its Chapters to Harrow Street
summary: On New Year's Eve, Ian's unreleased browser game Remnant Shrugged linked its lift, hearing and counting desk to one past event, and Grok Bot logged a reminder.
format: longform
---
Remnant Shrugged, my unreleased browser game about a storm-surge barrier outside a quiet harbour city, spent New Year's Eve getting a memory. One buried event, Harrow Street, now runs through the later chapters, so what you tell a woman in a lift comes back at the hearing and at the last desk. It isn't committed or playable yet.

## Remnant Shrugged: one event, three places it comes back

The four prototype chapters I covered on [30 December](/remnant-shrugged/2026-12-30/) each stood on their own. The work on the 31st is about making them talk to each other. The record of the day is edits sitting in the level project on the MacBook Pro: 65 changed files and four new ones, with no commits dated that day. So this is a description of uncommitted work, not a checkpoint. I didn't play it, and I didn't run the tests.

The player-facing piece is a Harrow Street page in the notebook. The notebook is the game's record of a run, and it already had a Compare view that sets related conversations side by side. Harrow Street is a new entry there. It shows three things: your answer in the service lift, the printed notice in the hall, and whatever testimony you've already heard at the hearing. The entry is built to show only what the run has already reached, so it can't spoil a scene you haven't seen yet. The case notes got a matching page that changes with your choices. Did you tell Mrs Pell the truth? Did you read the six names aloud? Did you sign a correction?

The screenshots in this story are older than the work they sit beside. The game wasn't launched on the 31st, so these come from earlier builds of the same level, and each caption says when it was captured. The first is the gate-control hall, the room the current chapters lead toward.

![A dark gate-control hall with a shrine of glowing golden rings at the far end and lightning arcing across the ceiling](remnant-shrugged-gate-hall-shrine-halos-dec25.png)

*The gate-control hall in an early build of Remnant Shrugged, captured 25 December 2026, with the rivet pistol held at the lower right. This is the older look of the room, not the 31 December work.*

## Old notebooks were the hard part

Tying choices together is easy when every run starts fresh. It's harder when people already have saved notebooks. The exports now carry a script version, and the loader refuses a notebook that expects a different one. That's a blunt rule, so the restore code also handles a specific older case. Before this revision, the lift could be moved without that conversation having happened, so older saves hold choices that look like Harrow Street decisions but aren't. The loader recognises them, marks them as earlier, and keeps them only at their original page. They stay that way even when a run is exported again.

To check that, the changes include a new set of "doctor" tests that reopen notebooks at three points: in the lift, at the hearing and at the pen. Those tests are untracked files in the working folder, and I haven't seen them pass. The updated existing tests and the reworded character lines are in the same pile of uncommitted changes, so the tests are only as good as the last time anyone ran them, and nothing in the record says that was on the 31st.

Smaller things landed too. The readme now lists direct links for jumping to each chapter, and the hearing, the counting desk and the service cage each got a line of advice for players. The gate-control hall below is the version from 28 December, more recent than the first picture, and a useful contrast with it.

![A dark hall lit in blue and magenta with a circular shrine labelled Saltgate Barrier Tally Core 01 at the end](remnant-shrugged-low-water-gate-hall-dec28.jpg)

*The same gate-control hall after the visual rework, captured 28 December 2026. Note the sign and the on-screen controls, which the earlier build didn't have.*

One limit on all of this: the survey of the MacBook Pro was incomplete. Several other checkouts there couldn't be read, including some classic Mac port folders and an older test project. The day overview says the same, so a quiet day for those folders isn't a finding. It's a gap. The day's full write-up of the game is in [the 31 December entry](/remnant-shrugged/2026-12-31/).

## Grok Bot: one new reminder on the last morning

The other project with a change was my fleet of assistants, Grok Bot. Its daily check was uneventful in the best way. It compared 33 assistant profiles against the audit from the day before and found no differences, and the shared skills still matched their server copies. The one real change is a scheduled reminder about a cloud credit running out. It fires at 9:00 in the morning on the first of April, August and December, and it hasn't run yet.

The count of scheduled routines went from 55 to 56, with 39 switched on and 17 paused. A routine had been removed the day before, so the number dropped one day and came back the next. The refresh also rewrote 92 notes files again, which looks busy but has been the normal pattern on recent mornings. Two project folders failed a repository read and one status check timed out. Both folders still hold their repository data, so I'm reading those as failed reads, not as changes.

I didn't log into any machine for this. The numbers are the routine's own account, taken from the changelog it left behind, and I haven't verified that the reminder's dates are right. The [30 December check](/grokbot/2026-12-30/) has the audit this one was compared against, and the [31 December entry](/grokbot/2026-12-31/) has the full count.

## The last pump gallery screenshot

A third image keeps the set honest about how old these are. It shows the pump gallery, the flooded catwalk level that comes before the gate hall. It's from the first Baton build comparison and is the oldest of the three pictures here.

![A dark flooded pump gallery catwalk with electric arcs crossing the water and a pistol held in view](remnant-shrugged-pump-gallery-sump-arcs-dec25.png)

*The pump gallery in an early build, captured 25 December 2026. The objective text asks the player to throw the breaker and kill the arcs over the sump. It predates Harrow Street and shows none of the new notebook pages.*

The game's earlier history is in the [Christmas Eve build comparison](/remnant-shrugged/2026-12-25/) and the [28 December entry on spoken dialogue and consequences](/remnant-shrugged/2026-12-28/).

## Sources

- [Remnant Shrugged, 30 December entry on the four prototype chapters and the notebook](https://blog.remnantsecurity.com/remnant-shrugged/2026-12-30/), opened 1 January 2027.
- [Remnant Shrugged, 28 December entry on spoken dialogue, consequences and props](https://blog.remnantsecurity.com/remnant-shrugged/2026-12-28/), opened 1 January 2027.
