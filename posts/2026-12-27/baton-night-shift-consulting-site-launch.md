---
project: Daily Story
title: Baton's Night Shift: 28 Saves, One Model Reading in Circles
summary: One AI model saved 28 pieces of my game overnight while the other read in circles for nearly four hours without writing a line.
format: longform
stats: Qwen4 pieces saved = 28 | DeepSeek pieces saved = 1 | DeepSeek reading without coding = 3h44m
---
Baton, my app for getting AI models to write code, worked through the night by itself for the first time. By late morning, one model had saved 28 pieces of my game. The other had saved a single piece and spent nearly four hours reading without writing a line.

Both of today's stories have their own entries: [Baton's night](/baton-worked-all-night-one-ai-just-kept/2026-12-27/) and [Grok Bot's morning check](/grokbot/2026-12-27/), which closed the day with a steady report on a Christmas headcount.

## Qwen4 finished the list, then picked its own work

The project is Remnant Shrugged, a first-person prototype that runs in a browser and isn't available to play. On Christmas Day, Qwen4 35B and DeepSeek V4.1 Flash each built a version of its first level; this weekend each got the next list for its own copy: controller buttons, lighting, a new story, settings, better materials. The two models run on small computers in the house, with Gemini in the cloud doing the planning and reviewing every save, so this isn't fully local.

Keep Going is the part that's new. Qwen4 started about 6:50 on Saturday evening and finished all nine items on its list by 4:35 in the morning. Instead of sitting idle, Gemini looked at the finished game, chose things a player would notice, and sent them over one at a time. By 11:40am there were 19 of these extras. One stopped a stray mouse click from firing your gun when you only meant to get back to playing. Others were about looks: a skyline pushed back across the harbour, notes no longer floating in mid-air, a crane moved out from behind a tower into a gap. Gemini's note on the old skyline said it read "like flat neon lego boxes pasted directly behind the railing instead of a burning city across the harbour." Harsh, but the before frame earns every word.

![Two game frames of a causeway checkpoint, flat skyline left, deeper harbour with cranes right](remnant-shrugged-causeway-overnight.png)

*The same spot in Qwen4's game, saved 8:02pm on 26 December 2026 and 11:40am on 27 December, from the game's own automatic check. The skyline and the crane moved while I slept.*

The scoreboard as the entries were filed, just after noon:

| | Qwen4 35B | DeepSeek V4.1 Flash |
|---|---|---|
| Started | about 6:50pm, 26 December | just after 1am, 27 December |
| List items saved | 9 of its 9 by 4:35am | 1 by 6:38am |
| Self-chosen extras | 19 by 11:40am | 0 |
| Status at 12:22pm | partway through extra 20 | about 800 new lines, unreviewed |

DeepSeek started about six hours later, on its own copy, so the columns aren't a race.

![A terminal task list with finished milestones and a line reading Keeps going until 17:00](baton-keeps-going-19-saved.png)

*Baton's task list at 12:22pm on 27 December 2026, partway through extra 20. The bottom line is the feature in one sentence: keep going until 17:00, 19 improvements saved.*

## DeepSeek spent the night reading and forgetting

DeepSeek was still finishing an older job when the night began, so it didn't start until just after one in the morning. Its first item, the controller buttons, took about five and a half hours; the same item took Qwen4 an hour and a quarter. It was saved at 6:38am. Slow, but done.

Then came lighting, and the night's real story. Between 6:45 and 10:30 in the morning, DeepSeek ran 185 commands, nearly all of them reads, and changed none of the game's files. The reason is a mechanism every long agent session depends on: when a model's memory fills up, OpenCode, the tool Baton is built on, [boils the conversation down to a summary](https://opencode.ai/docs/config/) so the work can continue. DeepSeek filled its memory with reading, got summarized, lost the details it had read, and went back to read them again. That loop ran eight times, and in each of the nine stretches in between it returned to the same engine file.

Qwen4's memory filled up plenty too. The difference is where the reading ended up: Qwen4's kept landing in files, and a file survives a summary. DeepSeek's kept evaporating.

What bothers me most is that Baton had no idea. The screen said coding, the model was busy, and nothing had failed. Baton is built for outages and rejected work. A model hard at work getting nowhere isn't in its vocabulary, and it watched that for three hours and 44 minutes without a word.

The fix came from Claude, which was watching the runs for me: what DeepSeek had worked out went into a notes file, and the brief gained rules: read the notes first, one small task at a time, write the first file within ten reads. DeepSeek's memory was cleared and it started over. The first new file arrived at 11:24am, 46 minutes in. By 12:20pm it had written about 800 lines across six files. None of that has been tested or reviewed, so the honest word is unstuck, not fixed.

The repair lives in the game's instructions, not in Baton, which would sit and watch the next model do the same thing. The next feature is obvious: notice when no file has changed for an hour, and say so.

![Timeline chart of both overnight runs, 28 save marks for Qwen4, one mark and a long dotted block for DeepSeek](baton-overnight-timeline.svg)

*Both runs from 26 to 27 December 2026, from the games' saved histories and DeepSeek's session log. The eight dots inside the orange stretch mark its memory filling up and being boiled down.*

## Approved overnight, broken by noon

I'd love to report 28 for 28, but I played the game, and playing is a different kind of test. Bullets went straight through people's legs. The bottom of a conversation was cut off in a smaller window. The characters still look like potatoes, though that one wasn't Qwen4's miss, since both models were told to leave them alone. The first two slipped past the game's automatic check and Gemini's reviews all night. Claude has since fixed them in a separate copy, so they don't count toward Qwen4's 28.

This has happened before. [Bathypelagic passed every check on 11 December](/bathypelagic/2026-12-11/) with a speck where its hero should have been. Overnight autonomy multiplies that risk: more hours, more saves, nobody watching. The safety net I'd want behind all of it is the one I still haven't seen fire on a real job. If an extra is turned down twice, Baton is meant to set it aside and restore the files; that worked in a rehearsal with stand-in models, but overnight nothing was rejected twice. Either Qwen4 had a genuinely good night or Gemini is an easy grader, and after the leg thing I have my suspicions.

## The fleet report that hasn't measured anything since Christmas

Grok Bot's morning check, run at about 5:56, reported the assistant fleet steady: nothing added, nothing removed, nothing changed. For the first time the report also said how it knew. The newest headcount it could compare against came from Christmas Day: 33 live profiles with zero changes, and 56 routines with 39 running, all of it figures from the 25th. What it could check fresh, it did: all 17 workflow skills matched the server's copies byte for byte, and the Mac mini answered on the first try.

A few things did move. The tracker counted 363 project folders, up from 361, and the two additions were StatBar working copies on fix branches, the same pair behind [yesterday's StatBar entry](/statbar/2026-12-26/). My iPhone dropped off the home network again after a single day back, the day it returned for [the 26 December check](/grokbot/2026-12-26/). The shared Linux box rebooted for the second time in three days. And the machine registry still lists the Mac mini as disconnected, same as it has for days.

All of that is the routine's account of itself: I read the changelog it left behind and didn't log into anything, so the peer counts and the reboot time are its word. Nothing in the notes says why the audits stopped after Christmas, and a broken schedule and a deliberate pause look identical from my chair. Until a new audit runs, "steady" describes the 25th, and the two days since are an assumption.

## Where this leaves tomorrow

The day's common failure was instruments telling me what I wanted to hear. Baton's screen said coding through nearly four hours of a model reading in circles. The fleet said steady on a headcount from Christmas. The catches all came from somebody looking twice: a Claude minding two overnight runs, me playing the game instead of counting the saves.

The list writes itself from here. DeepSeek's 800 lines from Sunday morning still need review, and I haven't opened either run's log since the entries were filed just after noon, so how the afternoon ended, and whether Qwen4's 28 grew before the 5pm stop, isn't in this story. Keep Going isn't in a release yet, and the stop-time button has never been used for real. Baton needs the missing gauge, the one that notices a file hasn't changed in an hour. And somebody should find out whether the fleet audits broke or were switched off, because a check that can't say when it last measured isn't much of a check.

One coverage caveat: the source survey couldn't read the MacBook's TI-85 Doom checkout or several of its old Mac OS 9 sub-repos, so the day's map is partial. The other folders that changed were mostly the two game build copies behind the entries above.

## Sources

The entries linked above carry their own sources; these are the pages I opened while writing, in the early hours of 28 December 2026:

- [OpenCode's configuration docs](https://opencode.ai/docs/config/), fetched tonight to confirm what happens when a conversation outgrows a model's memory.
- [Baton's Keep Going pull request](https://github.com/itrimble/baton/pull/36) and [the stop-time button's pull request](https://github.com/itrimble/baton/pull/37), opened tonight to confirm both merges exist as the entries describe them.
- The times and counts come from the two games' saved histories, Baton's saved state and DeepSeek's session log, none of them public; the day's entries record them.
