---
project: Fleet Orchestrator
title: Fleet Orchestrator's First Big Job Ran Out of Time
summary: My team of AI helpers couldn't finish its first big job because the planner never knew how slow my computers are or how long it had.
lifecycle: development
---
Fleet Orchestrator, my tool for splitting a coding job between several AI helpers, got its first big assignment on Thursday evening: build a deep-sea survival game from an empty folder. Neither attempt delivered anything that had been built or checked. The helper doing the planning had never been told how long anyone had, or how slowly my own machines think. It isn't available to anyone else yet.

Each worker session had a 720-second limit, and the first file from any worker appeared between 596 and 706 seconds in, after 34,500 to 44,700 tokens of reasoning. My boxes manage about 100 tokens a second, so a shift holds roughly 72,000 tokens. The planner had handed out 35 files. The planning text now states the limit and the speed. In ten planning-only trials, none of five plans from the old wording fit and four of five from the new one did. Planning slowed from 118 seconds to 210.

I also asked the workers to think less. One clean pair of runs gave low thinking 15 of 15 files and 14 of 14 behaviour checks, against 11 of 15 for high. The swapped round was spoiled, because the high-thinking worker read the other's leftover code. That's a hint, not a measurement, but low is the default now. Before the lead assembles anything, the C++ files get a check-only compile through my build scheduler. It took 15 seconds on saved files and can't see mistakes that only appear at link time.

The part I liked least: the lead runs unattended and inherited my tool setup, and it tried to reach a trading service and my domain registrar. It was only turned away because it wasn't signed in. Those tools are now switched off for a Codex lead, but local workers can still read anything their account can, and I haven't fixed that.

None of this is committed yet. The 61 unit tests pass on a copy of the working files, which says nothing about whether a full run finishes. I didn't rerun the two fleet runs or the experiments, so the numbers come from my saved run records and notes. The [quota-pause work from Thursday](/fleet-orchestrator/2026-12-10/) set this up.
