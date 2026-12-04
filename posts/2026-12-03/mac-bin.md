---
project: mac-bin
title: mac-bin Stops Stuck Backup Jobs From Hanging for Days
summary: My Mac rebuild kit now time-limits its file-server jobs, after four of them sat frozen for over a day waiting on prompts nobody saw.
stats: Jobs stuck = 4 | Hours stuck = 30-35 | Normal time limit = 3 h | Link-check limit = 6 h
---
Four of the small background jobs that keep my Macs in sync had quietly frozen for a day and a half, and I only found out by looking. They read from my file server, and macOS had put up permission prompts that nobody was there to click. Nothing crashed and nothing complained; they just waited. Every job that touches the server now runs under a time limit, and when one hits it, I get a notification naming the likely cause.

The four were the skill sync, bookmark sync, app sync and downloads offload. Each sat in a file-open call on the file server for 30 to 35 hours across 2 and 3 December. The new wrapper gives a job three hours, or six for the bookmark link checker, which probes every URL. The three installers and the live jobs on both Macs now use it. Under launchd, the downloads job exited cleanly and moved two files.

I also recorded two jobs installed from other sessions: a watcher that stops reading the monitor's settings while the keyboard-and-monitor switch is pointed away, because those reads made the work Mac's display blink, and a new local guard job on the mini. Later in the day I committed the mini's job definition for the golf game's preview server, which the first commit had left out on purpose until I decided to keep it.

The time limit is a guard, not a fix. I haven't made the prompts stop appearing, so a job still can't read the server until I notice and approve it. I haven't forced a timeout on purpose, so the notification path is untested end to end.
