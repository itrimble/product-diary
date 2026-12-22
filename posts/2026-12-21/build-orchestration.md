---
project: Build Fleet
title: Build Fleet Lets a Small AI Model Suggest Where a Job Runs
summary: Build Fleet now lets a small AI model suggest which of my computers should run a job, while hard checks keep the final say on every placement.
lifecycle: development
---
Build Fleet, the system that shares work among my computers at home, can now ask a small AI model where a job should run. The model only makes a suggestion. It names a preferred computer and the backups it's allowed to use, and a plain rule check decides whether any of that is accepted. Build Fleet is still in development, and the day's changes were unsaved work in progress when I looked, so there's nothing to install.

The point was to keep the model on a short leash. A new file describes a single known job, a small Linux check that prints one line, and the model can't swap in its own command. If its answer contains anything like a command, shell text or a file path in its explanation, the answer is thrown out or the path is stripped. If the model is slow, down or wrong, the job falls back to the old ranking rules and records that it did.

The broker, which owns the queue, rechecks the choice before admitting anything. A preferred computer that has since gone into maintenance mode is skipped in favour of an authorized backup, never a third machine. If nothing allowed is free, the job goes back to the planner rather than starting somewhere unplanned. One new action releases a directed reservation that never got a worker, because I'd seen those turn into lost jobs that blocked a computer indefinitely.

Three smaller changes landed beside it, on top of the [lost-job recovery from the day before](/build-orchestration/2026-12-20/). Copying source files to a computer in maintenance mode is now refused. Retrying a failed network handshake is allowed only when the failure happened before login, since a dropped connection afterwards might follow an action that already succeeded. And a job can opt in to running on a separate drive with its own free-space reserve, so a big build can't squeeze the system volume.

I didn't verify any of it end to end. The test file for the placement work has 16 checks, but when I tried to run it the test loader couldn't find a helper module, so I can't tell you they pass. I also haven't seen a real model make a placement on the fleet.
