---
project: OS Pi
title: OS Pi Runs Glider PRO Further and Adds Usage Logging
summary: OS Pi, my classic-Mac-style desktop, got two old games further along on Sunday and now keeps a private log of how I use it.
---

Sunday's 127 commits nudged two stubborn classic games further through startup on OS Pi and wrapped up the weekend with opt-in local usage logging. Watching Glider PRO open Load House and Castle of Dr. Brain render its regions shows just how fast the Toolbox compatibility layer is filling out, even if neither title plays cleanly yet.

The weekend's integration merged Extensions, Bluetooth, and Font Book (with opt-in Mac system fonts), added heap guard zones and Neo fixes, shipped a Quake III icon beside Shut Down, and landed `11:14 pm` local-only telemetry. Specific game fixes wired up `Glider PRO` size resources, dialogs, popups, and editor quit handling, plus `Castle of Dr. Brain` region math, a TextEdit subset, palette animation, low-memory clock ticks, and a volume-info bounds test—still leaving [Tuesday's audio bug](/macos9port/2026-11-04/) for another day.

Once again, the automated test suite didn't run after landing those 127 commits, and real Bluetooth hardware still hasn't touched the wireless stack over the weekend. Both games made visible strides on screen, though a green regression run still sits ahead.
