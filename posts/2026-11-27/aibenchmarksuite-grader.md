---
project: AI Benchmark Suite
title: The AI Lab Finds a Bug in Its Golf Grader
summary: A missing output folder made a local model's golf submission score zero; correcting the grader produced a more useful result.
---
My local coding test gave a golf game zero points, and I blamed the model's test script. The problem was in my grader: it supplied a path beneath a folder that did not exist. The game never got a fair run.

On November 27 I fixed the grader and rescored the same workspace. The scripted score changed from 0 to 54.8 out of 70. It still lost points for flight physics, rules and trajectory files. This is one recorded run, not a rating of the model, and I have not repeated the rescore for this entry. A later run with a different prompt is a separate experiment. The [previous day’s thinking-effort test](/aibenchmarksuite/2026-11-26/) remains a separate comparison, not proof of the model’s overall quality.

| Recorded check on November 27, 2026 | Scripted score | What it means |
| --- | ---: | --- |
| Original grader | 0 / 70 | A missing output folder stopped the test before the game ran |
| Corrected grader, same workspace | 54.8 / 70 | The test ran; several rubric items still lost points |

The change is a correction to the measurement, not a new model run.
