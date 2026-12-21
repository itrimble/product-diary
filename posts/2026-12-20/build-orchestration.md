---
project: Build Fleet
title: Build Fleet Can Now Put a Lost Job Back in the Queue
summary: A six-second job went missing twice and took 13 minutes. Build Fleet can now prove a job never started, and only then send it out again.
format: longform
lifecycle: development
stats: Start to finish = about 13 min | Real work = 5.6 s | Handoffs nobody picked up = 2 | Runs = 1
---
Just after one this morning, a small website check went missing between two of my computers. Build Fleet, the system that shares my work out among the machines at home, had handed it over and never heard back. Until tonight it would've stayed missing until I stepped in. Now Build Fleet can prove that a job never started, and only then put it back in the queue. It did that twice with this one, and the check finished 13 minutes after I queued it. Build Fleet is still in development, so you can't install it yet.

## A six-second job that took 13 minutes

The job was nothing special: build a small website and check its pages. I queued it at 1:02 am, and Build Fleet gave it to the first of my two Strix boxes, the little Linux computers that also run my local AI models.

Then nothing. The first box never picked it up.

![Timeline of one job over 13 minutes: two handoffs to the first Linux box that were never picked up, long waits in the queue, and 5.6 seconds of real work at the end](build-fleet-lost-job-thirteen-minutes.svg)

*Drawn from Build Fleet's own records for 20 December 2026. The green sliver on the right is all the work there was.*

The fix was going in while the job was stuck, which is either good timing or a sign I should've been asleep. The new code was saved on my MacBook at 1:07:04, and eleven seconds later the job was back in the queue. At 1:14 it went to the same box, and the same thing happened. The second recovery needed no help from me. On the third try it went to the other Strix box, which finished it in 5.6 seconds.

The long grey bar is a separate annoyance. For 6 minutes and 46 seconds the job was safely back in the queue and simply waited. A sweep on my MacBook is meant to restart waiting jobs every minute, and it logged nothing between 1:07:14 and 1:14:06. I don't know why yet. So the new code rescued the job, but about half of those 13 minutes are a problem I haven't looked into.

## Why it couldn't just try again

Sending the job out again sounds obvious. The trouble is that silence looks the same in two very different cases. Maybe the other computer never got the job. Or maybe it's halfway through, and only the connection died. A second copy of a website check is harmless, but a second copy of something that uploads a release isn't.

Amazon has a good article on this, about [making retries safe](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/). Its example is a customer who asks for one server, hears nothing back, and can't tell whether it's running. Ask again and you might have two.

Build Fleet has always been strict about that. A job that goes quiet is marked lost, and short of me cancelling it, the only way out was a receipt from the computer that ran it. That works when there is one. Twelve minutes earlier, another job on the same box had needed recovering too, but that one had finished, so Build Fleet collected the receipt and moved on. A job that never started has no receipt to collect. The old code kept asking for one anyway.

## Two computers have to agree

There was already a good clue lying around. Before a worker can start anything, the queue gives it a permission that lasts 60 seconds and works once. If that permission has run out and nobody used it, the job can't have started, and it can't start later either.

So Build Fleet now asks both sides. The queue has to confirm the permission expired unused, for that exact job on that exact machine. The worker has to confirm it still has the original files and no sign of having launched them.

![Diagram: if the queue says the permission expired unused and the worker says it never started, the job goes back in the queue; otherwise it is left alone](build-fleet-lost-job-rule.svg)

*The rule as of 20 December 2026. The right-hand side is the half I care about most.*

What if the worker wakes up and tries to claim the job at the very moment it's being taken back? The queue lives in a SQLite database, and [SQLite allows only one writer at a time](https://www.sqlite.org/lang_transaction.html). One of them goes first, and the other finds the permission gone.

Each recovery also leaves a note behind, so I can see later what was decided and why.

![Terminal output listing the job's steps from 01:02:48 to 01:16:02 and two receipts saying the authorization expired before claim with launched false](build-fleet-lost-job-receipts.png)

*The job's record, printed on 20 December 2026. It's real terminal output, drawn on a plain background. "Launched: false" is the line that makes it safe to try again.*

## The old code would still be asking

I wanted to see the difference without waiting for another bad connection, so I ran the old and new versions against a throwaway queue and a stand-in worker.

![Terminal output: a job the worker never picked up stays lost after 60 checks before the change and is queued after 1 check with it, while a job that was picked up stays lost in both versions](build-fleet-lost-job-before-after.png)

*Run on my MacBook on 20 December 2026 and drawn the same way. Sixty is where I stopped, not where the old version gave up.*

The second pair is the important one. If the worker did pick the job up, the new version leaves it lost, exactly like the old one. That's deliberate.

The 18 tests for this part pass. They belong to a larger batch of 50 written since last night, and one of those fails on my MacBook, because it wants about 80 GB free and the disk has 13. A second one failed once while the Mac was very busy and passed on the next run, and I didn't catch which it was. I haven't run Build Fleet's whole test suite on this version, and the change isn't committed yet, even though my computers are already using it.

## The connection is still the real problem

All of this cleans up after a failure. It doesn't stop the failure, and I did try.

My Mac mini runs the queue, so every other computer has to log in to it all day long. Build Fleet now [shares one open connection](https://man.openbsd.org/ssh_config.5#ControlMaster) for that, so it isn't starting a new login for every question. My MacBook had one open from 12:58 am, before this job began, and the job got lost anyway.

I don't know exactly where it went wrong. My MacBook's log for this job shows the mini dropping two logins, but nothing on the Strix box recorded why it never claimed the job. At about 2:20 am the mini refused two of my own logins as well. [Yesterday's story](/build-orchestration/2026-12-19/) was about that same mini filling up with stuck installers, and I'm not going to assume it's the same cause. I've blamed the wrong thing on that machine once this week already.

Sending the job back to the same box was a bit dim, too. After a failed handoff that box sits out for a minute, which had long passed by the time the job was placed again. The wait doubles each time, and the second one was long enough to push the job over to the other box. Build Fleet also skips a worker that reports it can't reach the mini now, which should help, though I haven't caught it doing that for real.

So next I want to know why the mini hangs up on people, and what that sweep was doing for seven minutes. Thirteen minutes for a six-second job isn't something I'd brag about, but it ran exactly once and it finished, and the second time it went missing I didn't have to do a thing.

## Sources

- [Amazon Builders' Library, Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/), the introduction and the section on retries and side effects, read 20 December 2026.
- [SQLite documentation, Transactions](https://www.sqlite.org/lang_transaction.html), read 20 December 2026 for the one-writer rule.
- [OpenSSH client manual](https://man.openbsd.org/ssh_config.5), the entries on sharing a connection, read 20 December 2026.
- Earlier on this blog: [Build Fleet Buried My Mac mini in Xcode Installers](/build-orchestration/2026-12-19/).
