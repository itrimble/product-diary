---
project: Hermes Fleet
title: Hermes Fleet Loses Its Voice and a Laptop Stays Missing
summary: The house assistant's morning health report failed and its evening spoken summary crashed outright, while the overnight head-count still misses one laptop.
stats: Verified machines = 3 of 5
category: ai-local-models
---
My house assistant took two visible hits Sunday and logged both bluntly: first its 08:00 health report flagged an unreachable model box, then its evening speech script crashed outright so the deployment summary stayed text-only while the laptop missed a second overnight count since [Saturday](/hermes-fleet/2026-10-24/).

Because fleet state isn't committed, the 04:01 inventory diff measures straight back to October 23: `neo` fails name lookups while `mbp`, `nas` and `omarchy` pass — though NAS spare memory slipped from 3.8 GB to 3.3 GB across 48 hours and I can't tell whether the laptop slept cleanly.

Earlier evening steps inside the 08:00 log still counted a 15-defect review, live blog post and Telegram clip delivery, yet at 22:20 the speech generator tracking [Friday's audio rollout](/hermes-fleet/2026-10-23/) hit a `numpy` import error inside Python 3.14 alongside [the web UI deploy](/hermes-webui/2026-10-25/) — breaking on Python packaging instead of narration accuracy, all read straight from logs without re-running locally.
