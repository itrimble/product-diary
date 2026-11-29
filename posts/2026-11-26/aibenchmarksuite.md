---
project: AI Benchmark Suite
title: The Local AI Lab Tests a Lower Thinking Setting
summary: A slower coding model finished a coding task faster with less thinking, but the quality of its answer still needs checking.
---
One of my local coding models spent much of its time thinking before it wrote anything useful. I tried a lower thinking setting to see whether that would make the work move along. It did on the small test I recorded, though faster is not the same as correct.

The [previous lab diary](/aibenchmarksuite/2026-11-25/) introduced the suite. The November 26 draft describes two physics-script runs at each setting. The first high-effort run took 383 seconds and did not finish its answer; the first low-effort run took 118 seconds and produced a complete file. I have not independently checked that file's correctness. A later golf score also needed correction after a grader bug, so I am keeping the test result separate from a judgment of the model's overall quality.

| Recorded setting on November 26, 2026 | Run times | Output reported in the draft |
| --- | --- | --- |
| Maximum thinking | 383 s, 394 s | Neither answer finished |
| Low thinking | 118 s, 152 s | Both produced complete files |

The draft describes the two files as scripts with functions; it does not establish that their physics is correct. These are two recorded runs per setting, not a general model ranking.
