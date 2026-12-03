---
project: SnapDog
title: SnapDog on Linux Records GIFs and Picks a Webcam
summary: The Linux version of SnapDog can now record GIFs and lets you pick which camera appears in recordings.
---
SnapDog's Linux port caught up another notch following [Monday's port summary](/grokbot/2026-10-20/) and [earlier English demo work](/snapdog/2026-10-14/): it now finishes animated GIF recordings and persists named webcam selections in settings. Mac owners won't see changes here since this sits strictly inside the Qt Linux client still closing gaps with macOS.

Three focused edits handled the work: passing webcam choices cleanly into GIF encoder pipes, stabilizing camera test checks on macOS hosts, and building the named camera dropdown beside smoke tests, backend checks, updated Arch/RPM package specs and parity tracking tables.

Keep the limitation front and center, though: logs verify this through Mac-side simulation runs instead of bare-metal Linux desktops, leaving GIF capture and camera selection written and simulated — it isn't proven on real Linux hardware yet alongside saved settings captures.
