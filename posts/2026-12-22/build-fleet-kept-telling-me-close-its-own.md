---
project: Build Fleet
title: Build Fleet Kept Telling Me to Close Its Own AI
summary: A job waiting for memory on my Mac mini came with a helpful tip. Following it would have shut down the AI that decides where my jobs run.
format: longform
stats: Told to close the AI = 32 times | Told to close my voice server = 21 times | Jobs with this kind of advice = 237 of 293
---
Three video builds were stuck this afternoon because my Mac mini was short of memory. The software that shares work among my computers had a suggestion: close one program and get 7 GB back. That program was the AI it uses to choose a computer for each job. Nobody closed it, but one of my coding assistants did ask me if it should.

I retired the Build Fleet app yesterday in favor of [Conductor](/conductor-the-21-hour-wait/2026-12-20/), but Build Fleet's queue is still running underneath. The tip came from there.

## Good arithmetic, terrible advice

When a job doesn't fit, the queue lists what's using the most memory on that Mac. It works down from the biggest until closing those programs would free enough room, and prints the names next to the waiting job.

On the mini the biggest was `omlx-server`, at 7.0 GB. That's [oMLX](https://github.com/jundot/omlx), which runs AI models on a Mac. Since this week, it's also what Conductor asks when it needs to pick a computer.

I had Claude working on something else when it passed the tip along and offered to stop the server. It hadn't touched anything yet, thankfully. That would've killed the very thing choosing where the builds go.

The queue already knew to leave Terminal and my file syncing alone. Nobody had told it about its own AI, so I had model servers added to that list.

Then it suggested closing `python`.

![Summary of one waiting video build: told 32 times to close omlx-server, 21 times to close python, then three checks with no suggestion before it ran](build-fleet-memory-advice-one-job.png)

*One video build's log, summarized, from 22 December 2026. The second suggestion turned up once the first was off the table.*

## What's in a name like python

Plenty of things on a Mac show up as `python`. It's the language they're written in, and it tells you nothing about what's running. I had this one looked up, and the 3.3 GB belonged to [my voice server](/coding-agents-local-voice/2026-12-06/), which reads me a short summary when a coding job finishes. I'd have wondered why the house had gone quiet.

So there's a second rule. If all the queue knows is a name like `python`, `node` or `java`, it doesn't suggest closing it.

![Queue log for a Conductor build: eight checks suggest closing python, the ninth only says memory headroom, and then the job runs on the mini](build-fleet-memory-advice-log.png)

*A different job's log from 22 December 2026, starting at 4:33 pm. It's the real text on a plain background, with the job number removed and the mini's name simplified. The advice disappears on the ninth check.*

I also ran the old and new versions on the same made-up list of three programs.

![Terminal output: the old code suggests closing omlx-server in all three cases, while the new code gives no suggestion twice and suggests closing Notes once](build-fleet-memory-advice-before-after.png)

*Run on my MacBook on 22 December 2026 and drawn the same way, with made-up memory sizes. If closing Notes is enough, it still says so.*

There's a cost to this. Sometimes the queue now tells me it's out of memory and leaves it there. I'll take that over a confident wrong answer, especially when an assistant might act on it.

## It had been doing this since October

To see whether today was a fluke, I went through the logs on both Macs. Since 23 October, 293 waiting jobs had been given a memory tip. In 237 of them, at least one tip named a model server or one of those bare language names.

![Bar chart of jobs with a memory suggestion: 293 in total, 237 naming a model server or bare runtime, 223 naming a bare runtime and 63 naming a model server](build-fleet-memory-advice-jobs.png)

*Counted on 22 December 2026 by matching names in the old logs. Jobs whose logs are gone aren't here.*

I can't say all 237 were bad tips. The logs don't record what each `python` was doing, and some of them may have been perfectly safe to close. The AI server only got the job of choosing computers this week, too. Before that, closing it would've been annoying in other ways.

What bugs me is that this sat in the logs for two months. It got fixed the day an assistant took the advice seriously.

## The memory was there all along

The AI server didn't need to close. It was holding a model left loaded after a test, and oMLX can unload a model while the server keeps running. Doing that took it from about 6 GB to 0.3 GB. It took two goes, both started by hand, before the builds got their turn. Those three video builds finished. A fourth in the queue had lost touch with the program looking after it, which is a separate problem.

The queue does have an automatic version, but it waits until a model has been idle for ten minutes. When we checked this afternoon, it found nothing old enough to unload. I haven't seen it rescue a job from this exact mess yet.

## The list is still just a list

Linux has a tidier answer. A service can mark itself as one to [avoid or skip when memory runs out](https://www.freedesktop.org/software/systemd/man/latest/systemd.resource-control.html), so the thing doing the closing doesn't have to guess. Mine still guesses from names.

You can see the limits of that if you feed the new version some other names from the old logs.

![Terminal output from the new code still suggesting that a virtual machine, a WebKit web page process and an XProtect process be closed](build-fleet-memory-advice-still-suggested.png)

*The fixed version, run on 22 December 2026 and drawn on a plain background. I tested each name separately, using sizes from the old logs.*

One of those is a whole virtual machine. Another is part of XProtect, [Apple's malware protection](https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web). I'd rather not close either because a video build is in a hurry.

The nine tests for the advice pass, and the change is already running on the mini, though it isn't committed yet. The full set has 553 tests, and one unrelated memory test fails on my MacBook tonight. It fails with the old code as well, and it passed this afternoon, so that's another thing to look into.

Apple's own Activity Monitor guide warns that if you force quit something other apps rely on, [those apps could have problems](https://support.apple.com/guide/activity-monitor/quit-a-process-actmntr1002/mac). I'd like my queue to work out what relies on what before it says anything. For now, it at least knows not to volunteer its own brain.

## Sources

- [oMLX on GitHub](https://github.com/jundot/omlx), the section on loading and unloading models, read 22 December 2026.
- [systemd resource control manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.resource-control.html), the entry on `ManagedOOMPreference`, read 22 December 2026.
- [Apple, Quit an app or process in Activity Monitor](https://support.apple.com/guide/activity-monitor/quit-a-process-actmntr1002/mac), read 22 December 2026.
- [Apple Platform Security, Protecting against malware in macOS](https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web), the part on XProtect, read 22 December 2026.
- Earlier on this blog: [Build Fleet Can Now Put a Lost Job Back in the Queue](/build-orchestration/2026-12-20/).
