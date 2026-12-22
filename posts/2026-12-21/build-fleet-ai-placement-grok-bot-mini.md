---
project: Daily Story
title: Build Fleet Lets an AI Suggest Placements as Mac Mini Returns
summary: Build Fleet can now ask a small AI model where a job should run, with strict checks on top, while my Mac mini finally answered Grok Bot's refresh.
format: longform
---
Two things moved on December 21. Build Fleet, which shares build work among my home computers, got an unsaved prototype that lets a small AI model suggest where a job runs, with plain rules checking every suggestion. And my Mac mini, silent since Friday night, answered during Grok Bot's morning refresh. Nothing is released, and I couldn't confirm the new tests pass.

## Build Fleet gets an AI suggestion with a short leash

The idea is simple to say and fiddly to build. A job arrives, and instead of the old ranking rules alone picking a machine, a small model gets to name a preferred computer and a list of allowed backups. That's all it gets to do. The full write-up is in the [Build Fleet entry for the day](/build-orchestration/2026-12-21/), but the shape matters for the story, so here it is.

I don't trust a model near a shell, so the first thing I wrote was a wall. A new file describes one known job, a small Linux check that prints a single line, and the model can't swap in its own command. If its answer contains something that looks like a command, shell text, or a file path in the explanation, the answer is either thrown out or the path is stripped. If the model is slow, down or just wrong, the job falls back to the old ranking and records that it did.

The broker, which owns the queue, rechecks the choice again before it admits anything. Say the preferred machine has since gone into maintenance mode. The broker skips it in favour of an authorized backup, never a third machine nobody listed. If nothing allowed is free, the job goes back to the planner instead of starting somewhere unplanned.

There's also a new release action for directed reservations that never got a worker. I added it because I'd watched those turn into lost jobs that blocked a machine indefinitely, which is the exact problem [the previous day's recovery work](/build-fleet-lost-job-flightdeck-codex-conductor/2026-12-20/) went after.

![Terminal output listing one job's steps and two receipts saying authorization expired before claim with launched false](build-fleet-lost-job-receipts-dec-20.png)

*A job's record printed on my MacBook on 20 December 2026, the day before this work. The "launched: false" lines are what make a retry safe, and the new placement code leans on the same idea.*

## What I could and couldn't prove

Here's the honest part. The changes were unsaved work in progress when I looked, so there's no commit to point at and nothing to install. The new test file for placement has 16 checks, but when I tried to run it the test loader couldn't find a helper module. So I can't tell you those 16 pass. I also haven't watched a real model place a real job on the fleet.

Three smaller changes landed beside it. Copying source files to a computer in maintenance mode is now refused. A network handshake can be retried only when it failed before login, since a connection that dropped afterwards might follow an action that already worked. And a job can opt in to a separate drive with its own free-space reserve, so one big build can't squeeze the system volume. That last one connects to the disk-space problem I'd already hit.

![Terminal output showing 50 tests run with one error and a note that source capture needs far more free space than is available](build-fleet-new-tests-failed-dec-20.png)

*Test output from 20 December 2026, one day earlier, with one error out of 50 tests. It's the free-space check that the separate-drive option is meant to help with; it isn't the placement test file.*

The earlier numbers give some context on why I care. On December 20 the lost-job fix cut a vanished job from 60 status checks to one in the case where the worker never picked it up. It stayed at 60 when the worker had. That test run was 18 tests, all passing, and it's still the best evidence I have for anything in this area.

![Plain text comparing lost-job handling before and after, with 60 checks dropping to 1 and 18 tests passing](build-fleet-lost-job-before-after-dec-20.png)

*The before-and-after summary from 20 December 2026. Only the first case improved, and the screenshot says so plainly.*

## Grok Bot notes: the Mac mini answers again

Grok Bot is my running notebook for a fleet of assistants, and its Monday refresh was calm. The [Grok Bot entry](/grokbot/2026-12-21/) has the details. The Mac mini had been unreachable since about 9:18 pm on December 18, first with failed commands and then with connections closing before login. On December 21 it answered on the first try, so the queued December 19 and 20 syncs went through and the network notes were updated.

A few things were still off. An earlier 5:35 am scan hit the same failure, so its results came from the MacBook's copy of my projects, not the mini. A file connector for the mini still reported an error, and only one of eight registered machines showed as connected. I read the changelog and routine notes, not every file the refresh touched, so that's as far as I'll vouch.

The numbers were otherwise steady. The routines list stands at 58, with 42 running and 16 paused. One assistant's delivery tracker moved from 9 am daily to 8 am and 6 pm. The profile comparison found no changes, and my [Tailscale](https://tailscale.com/kb/1136/tailnet) network, which is a private space for my own devices, showed 12 devices with 6 online. A new graphics card price checker was due to run for the first time at 8 am, after the refresh, so I haven't seen it work.

## Where this leaves tomorrow

Build Fleet has now spent three days on one theme: don't let a job disappear without a trace. First came [the stuck installers on the Mac mini](/build-orchestration/2026-12-19/), then lost-job recovery, and now placement. The AI suggestion is the riskiest of the three, which is why most of the code is guardrails and the model's part is small.

Tomorrow's job is boring and necessary. I need to save the work, find the missing helper module, and get those 16 checks to run before I say anything more about placement. Then I'll try one real suggestion against the fleet and see whether the fallback fires the way I think it will. For Grok Bot, the question is whether the mini stays up through Tuesday and whether that price checker produces anything.

## Sources

- [What is a tailnet? (Tailscale Docs)](https://tailscale.com/kb/1136/tailnet), opened December 22, 2026, to check how Tailscale describes a tailnet. I used it only for that description.
- Day entries: [Build Fleet, December 21](/build-orchestration/2026-12-21/) and [Grok Bot, December 21](/grokbot/2026-12-21/).
