---
project: Daily Story
title: Build Fleet Retries Lost Jobs, Flightdeck Opens Codex
summary: Build Fleet learned to requeue a job it can prove never started, Flightdeck stopped opening the wrong terminal, and Conductor explained a 21-hour wait.
format: longform
stats: Lost job, start to finish = about 13 min | Real work = 5.6 s | Longest queue wait = 21 h 18 min | Flightdeck third update, old vs new = 6.81 s vs 0.80 s
---
A small website check went missing between two of my computers just after one on Sunday morning, and Build Fleet, the system that shares my work among the machines at home, couldn't tell whether it had started. It now can, and it put the job back in line twice without me. Flightdeck, my dashboard for coding assistants, stopped opening the wrong terminal. Both are still in development.

The day had a theme, and it wasn't a flattering one. Every fix was about a tool that couldn't tell the difference between "nothing happened" and "something happened and I lost track of it." Conductor's entry for the day, about a build that waited 21 hours, is the same story told from the queue's side.

One caveat before the details. Source coverage for the day was partial: the MacBook's receipt was marked incomplete and some checkouts couldn't be read, so this isn't a whole-fleet account. It covers what the entries recorded and nothing more.

## Build Fleet and the job that vanished

The job was dull. Build a small website, check its pages. I queued it at 1:02 am, and Build Fleet handed it to the first of my two Strix boxes, the little Linux computers that also run my local models. That box never picked it up. A second handoff at 1:14 went to the same box and vanished the same way. The third try went to the other Strix, which finished in 5.6 seconds. Start to finish, 13 minutes. The [full write-up is in the Build Fleet entry](/build-orchestration/2026-12-20/).

![Terminal output listing one job's steps from 01:02:48 to 01:16:02 and two receipts saying authorization expired before claim with launched false](build-fleet-lost-job-receipts.png)

*The job's record, printed on my MacBook on 20 December 2026 and drawn on a plain background. Look at "launched: false" on both receipts; that line is what makes a retry safe.*

Retrying sounds obvious until you ask what silence means. Maybe the other machine never received the job. Maybe it's halfway through and only the connection died. A second copy of a website check is harmless. A second copy of something that uploads a release isn't, and Amazon's engineers have a good write-up on exactly that problem, which I list below. So Build Fleet had always treated a quiet job as lost and waited for a receipt from the machine that ran it. A job that never started has no receipt.

The way out was already lying around. Before a worker can start anything, the queue gives it a permission that lasts 60 seconds and works once. If that permission expired unused, the job can't have started and can't start later. Build Fleet now asks both sides: the queue confirms the permission lapsed unused for that exact job and machine, and the worker confirms it still has the original files and no sign of a launch. Only then does the job go back in line. If the worker did pick it up, the new code leaves the job lost, same as before, and that's deliberate.

I ran old and new code against a throwaway queue to see the difference without waiting for another dropped connection. An unclaimed job stayed lost after 60 checks on the old code and was queued after one check on the new. A claimed job stayed lost on both. The 18 tests for this part pass. They sit inside a bigger batch of 50 written since the previous night. One of those fails on the MacBook because it wants about 80 GB free and the disk has 13, and another failed once under load and passed on the rerun. I didn't catch which. I haven't run the whole suite on this version, and the change isn't committed, even though my machines are already using it.

The rescue also isn't the whole story. The job sat safely back in the queue for 6 minutes and 46 seconds because a sweep that should restart waiting jobs every minute logged nothing between 1:07:14 and 1:14:06. I don't know why. Roughly half of those 13 minutes is a separate problem I haven't looked at. And I still don't know why the Mac mini that runs the queue keeps hanging up on logins. Around 2:20 it refused two of my own as well. [Saturday's entry](/build-orchestration/2026-12-19/) was about that machine filling up with stuck installers, but I've blamed the wrong thing on it once this week already, so I'm not assuming it's the same cause.

## Flightdeck stops guessing which pane you meant

Flightdeck gets less ambitious each time I describe it, and I mean that kindly. It shows every coding assistant running on my computers, and clicking a project should land me in the one doing the work. The [Flightdeck entry](/flightdeck/2026-12-20/) covers three small fixes, each sitting right where I touch the app. They follow [Saturday's bigger repairs](/flightdeck/2026-12-19/).

The first one made me roll my eyes at myself. When a tmux window is split in two, Flightdeck shows both halves as one card with a badge for the agent inside. With both halves idle there was no rule for which should win, so the first did, and on my Arch Linux test desktop that was a plain command prompt. The card said Codex. Clicking it opened a terminal with no Codex in it. A tie now goes to the coding agent, and an error in the plain pane still outranks it.

![Two cropped Flightdeck windows, the first opening an ordinary terminal and the second opening the Codex pane](flightdeck-card-opens-codex.png)

*The same two-pane test card before and after the fix, captured on an Arch Linux test desktop on 20 December 2026. I cropped and labelled both windows. The highlighted tab is the one the card opened.*

The second fix was a freeze. Flightdeck writes a small summary file for the menu bar, and the save ran inside the same Python event loop that handles everything else. I held two saves for three seconds each and timed how long a connected screen waited for news. The third update arrived after 6.81 seconds on the old service and 0.80 on the new. Those three-second saves are artificial. I haven't caught a real disk being that slow, so treat the numbers as a worst case I built on purpose.

The third fix was the keyboard. In the Arrange dialog I pressed Tab 40 times in a stand-in test window and focus never left the frame. Worse, activating the Dusk theme with Space destroyed the button I was standing on, because a color swatch lived in the list the buttons were built from, and changing the theme changed the list. The swatch now gets its color separately, Tab and the arrow keys work, and a ring shows where you are.

![The Arrange dialog in a small window at the top of its list and scrolled by keyboard to the Less motion option](flightdeck-arrange-keyboard-small-tile.png)

*The fixed Arrange dialog in a 560 by 420 window on the Arch test desktop, 20 December 2026. I placed two captures side by side and added labels. The ring on the right marks keyboard focus.*

The limits matter here. Nine checks around the first two fixes fail three times on the old code and pass on the new. For full suites I'm leaning on one Linux box's overnight log, not a run of my own. The new Linux package has all three fixes. The signed Mac build doesn't, because I built it about an hour before the first fix landed, and the copy on my own MacBook Pro is still from 10 December. I could click a Codex card tonight and land next door all over again.

## Conductor and the 21-hour question

Conductor already has [its own entry for the day](/conductor-the-21-hour-wait/2026-12-20/), so I'll keep this short. I'm building it to share jobs among my computers, and I expected it to earn its keep by choosing the fastest machine. Then I read a week of Build Fleet's queue records, 1,098 requests ending the evening of December 19, and found a Swift build that took 51 seconds to run and 21 hours 18 minutes to start.

Only 76 requests needed a Mac, 6.9% of the total, yet the Mac jobs that reached file preparation accounted for 95.6% of the recorded waiting time. Drop the longest wait and they still held 79.4%. Of the automatic Linux assignments, 102 of 103 had at least two machines to pick from. For the Mac it was none of 28. The same Mac qualified every time, so a clever scheduler had nothing to be clever about.

![Conductor's job detail window showing a macOS build waiting because the mini is short on disk by 3.5 GiB and other machines are unreachable or require macOS](conductor-hold.png)

*The waiting Conductor package as it looked at 12:17 a.m. Central on 20 December 2026, with computer names replaced by labels. The mini was 3.5 GiB short of disk at this check.*

The cause that surprised me was disk. I have an external drive with over a terabyte free, but a build's temporary files still land on the laptop's internal drive, where I'd promised to keep a reserve for my own work. For the 54 laptop decisions where I'd kept both readings, all 54 failed the disk check once the reserve counted. I can't account for every minute of those 21 hours, because the checks have gaps.

## Where this leaves tomorrow

Read together, the three entries rhyme. Build Fleet couldn't distinguish a job that never started from one that died mid-run. Flightdeck couldn't distinguish a tie from a choice, and then couldn't tell a changed color from a changed button. Conductor was reporting "automatic" placement on jobs with exactly one eligible machine. None of these were dramatic bugs. They were places where a tool made a confident guess and nobody checked.

Tomorrow's list is short and a little embarrassing. I need to find out why the queue machine drops logins and what that restart sweep was doing for seven minutes. Flightdeck needs its Mac build redone with the fixes, and then I need to update my own laptop. Build Fleet's lost-job change needs to be committed with the full suite run against it. A second Conductor draft about its first release is waiting for another night, along with smaller site commits, because I'd rather publish them checked than fast. Two Mac mini folders also failed the survey with a git error, so I haven't looked at them at all.

## Sources

- [SQLite documentation, Transactions](https://www.sqlite.org/lang_transaction.html): opened 21 December 2026; it confirms only one write transaction can be active at a time, which is why a claim and a takeback can't both succeed.
- [Python documentation, Developing with asyncio](https://docs.python.org/3/library/asyncio-dev.html): opened 21 December 2026; its "Running Blocking Code" section describes moving blocking work out of the event loop, the problem behind the slow save.
- [Amazon Builders' Library, Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/): cited in the Build Fleet entry from a 20 December reading; I didn't reopen it for this story.
- Project entries for the day: [Build Fleet](/build-orchestration/2026-12-20/), [Flightdeck](/flightdeck/2026-12-20/), [Conductor](/conductor-the-21-hour-wait/2026-12-20/).
