---
project: Grok Bot
title: Grok Bot Logs Steady Fleet and Six MacBook-Only Folders
summary: The December 25 morning checks found 33 unchanged profiles, 56 routines, seven online tailnet peers, and six new folders on the MacBook Pro.
category: homelab-hardware
---

The Christmas morning fleet check found all assistant profiles, scheduled routines, and workflow skills unchanged, one personal phone back online on the tailnet, and six new project folders living only on the MacBook Pro.

In `grokbot-docs`, the 05:51 CT daily refresh confirmed 33 live profiles (0 added, 0 removed, 0 changed against `audit-2026-12-24.md`), 56 routines (39 enabled and 17 paused), and all 17 workflow skills matching byte-for-byte. Seven of 12 tailnet peers were online, with the shared Linux box rebooted around 20:08 CT on December 24 and showing 84 GB free on `/workspace`. The 05:25 CT tracker scan counted 361 top-level folders and 212 git repositories on the Mac mini with no new commits there, while noting six MacBook-only folders (`remnant-shrugged`, `tern`, and four `build_orchestration` working copies) and an incomplete replica-lag check where external-disk symlinks returned `Interrupted system call`.
