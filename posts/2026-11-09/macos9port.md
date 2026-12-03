---
project: OS Pi
title: OS Pi Gets a Movie Chooser and a Real About This Mac
summary: OS Pi, my classic-Mac-style desktop, now lets you pick a movie to play and shows a proper About box with memory use.
---

Early Monday morning at 07:14, OS Pi landed a proper movie picker and a classic-Mac About box showing live memory bars and process usage. Instead of squinting at hardcoded paths or bare version strings, the desktop feels far closer to an everyday classic workspace with working utility panels.

Inside `movie_picker.c`, the chooser scans four default folders down two levels for up to `32` `MOV`, `QT`, `MP4`, or `M4V` files—backed by a Copy dialog and `test_movie_picker.c`. Meanwhile, `about_panel.c` renders the `OS999` wordmark, memory gauges, resident Finder footprint, and website link alongside opt-in telemetry checks continuing from [Sunday's logging pass](/macos9port/2026-11-08/).

Real movie playback didn't happen after Monday's commit, and no live on-screen display pass followed either. Both panels compile cleanly in source, yet neither panel has rendered a live video stream or Finder dialog on hardware yet—and the audio playback path still isn't wired.
