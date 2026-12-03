---
project: Hermes Fleet
title: Hermes Fleet Misses the Same Laptop for a Fifth Morning
summary: My house assistant's overnight head-count again could not reach one laptop, and the spare memory on my NAS fell to its lowest figure so far.
---
For a fifth morning straight, my house assistant couldn't locate the same laptop during overnight checks. Three hosts answered cleanly while two stayed offline, keeping ordinary small runs moving while heavy remote jobs wait until the missing box resolves again.

Wednesday's 03:01 survey, picking up straight from [Tuesday's fourth miss](/hermes-fleet/2026-10-27/), kept `neo` stalled across `inventory/ssh-status.md` as an unreachable name lookup beside timing-out `adgen` duplicates, while `mbp`, `nas` and `omarchy` checked green. Meanwhile NAS free RAM dropped again (`3,855` MB on the 23rd, `3,441` MB on the 26th, down to `3,423` MB out of `7,685` MB tonight) beside minor `omarchy` noise (`56,726` to `56,691` MB).

Morning 08:00 health repeated `FAIL: ollama unreachable`, while the sole dirty edit (`scripts/podcast-config.json` adding `auto` preview mode and 120-word floor) hasn't been tested or committed yet — and without logging straight into any box, I can't tell whether `neo` is sleeping or unplugged.
