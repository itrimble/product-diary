---
project: AI Benchmark Suite
title: The AI Lab Dashboard Gets an Offline Front Door
summary: The local benchmark dashboard can be installed like an app and previews what a machine-mode change would stop.
---
My local AI dashboard can now open like an app, even when the lab is unreachable. It also tells me what a change of working mode would stop before I press the button. Those are small comforts when several models are competing for the same computer.

On November 27 I added an installable dashboard shell. It asks the running lab for fresh pages first and falls back to the saved shell when it can't connect. Live results, run data and actions are deliberately cached nowhere offline. Opening the interface offline isn't the same as running a benchmark offline or seeing live scores.

The same evening I added a machine-mode dialog with choices for benchmarks and local coding. The preview lists what would stop and what would keep running; selecting an option doesn't switch modes until the button is pressed. The project record says the preview was checked in Chrome on both hosts, with the changes cancelled. I haven't repeated that interaction for this post.

The recorded checks include three tests for the installable shell and a 145-test live suite. Those results belong to the recorded build, not every current machine or browser. The [previous lab diary](/aibenchmarksuite/2026-11-25/) introduced the benchmark suite; this work makes its controls easier to return to and less surprising to use.
