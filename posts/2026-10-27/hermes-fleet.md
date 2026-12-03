---
project: Hermes Fleet
title: Hermes Fleet Fails Its Morning Check for a Fourth Day
summary: My house assistant's morning health report failed again and its head-count still cannot reach one laptop, but the other three machines answered normally.
---
For a fourth consecutive morning my house assistant's health script logged failure while the exact same laptop dropped off its overnight census. Three hosts answered cleanly while two didn't respond, leaving ordinary tasks unaffected while blocking heavy remote jobs until reachable machines recover.

Tuesday's 03:01 `inventory/ssh-status.md` kept `neo` unreachable on hostname lookup beside two timing-out `adgen` duplicates, while NAS spare RAM kept sliding — `3,855` MB on the 23rd, `3,441` MB on the 26th, and `3,285` MB out of `7,685` MB on the 27th.

Health logs matched [Monday's check](/hermes-fleet/2026-10-26/) with `FAIL: ollama unreachable` and identical unfinished items (unbuilt browser worker, unseen Telegram player), alongside two previously surveyed network ranges missing silently from uncommitted inventory files — I didn't log straight into any box to verify more.
