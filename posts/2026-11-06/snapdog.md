---
project: SnapDog
title: SnapDog Linux Simulator Learns to Freeze a Mac Screen
summary: SnapDog's Linux simulator on the Mac can now freeze the screen to pick a window or region, but I still have not seen it capture a real display.
---

Testing SnapDog's Linux screen picker on my Mac used to fall back on synthetic stub boxes because macOS wouldn't hand over real display frames inside the simulator. Thursday's changes teach the simulator host to freeze the live Mac screen first so window and region selections match real geometry, though I still haven't caught a live desktop frame end to end.

In `mac_host.py`, Peekaboo now emits `peekaboo_png` captures alongside JSON window positions and a filter that skips automation helpers, while `app.py` and `window_picker.py` surface normal Mac windows, loud errors, demo pixels, and a `12x8` stub test building on [Wednesday's scaling fix](/snapdog/2026-11-05/). Meanwhile, Omarchy ran a 10-minute stability watchdog, and both DEB and RPM container installs bumped cleanly to `0.2.64`.

Missing Mac screen-recording permissions stopped the live freeze cold on Thursday night, so the simulator fell back to test data. None of those edits are committed or covered by a fresh test run yet, leaving the real pixel pipeline unverified.
