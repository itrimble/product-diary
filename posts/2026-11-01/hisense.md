---
project: Hisense TV Tune-up
title: Hisense Podcasts App Gets an Apple TV Look and a Sound Stall
summary: The Hisense television's podcasts app got a new Apple-style home screen and shelves, then a stall in the sound that the new artwork had caused.
---
Hisense's podcasts app switched onto an Apple TV visual shell Sunday following [October's native library launch](/hisense/2026-10-23/) (covered alongside StatBar in [today's story](/statbar-disk-map-hisense-podcasts-snapdog-bugs/2026-11-01/)). Home now anchors a large Continue listening card beside six-across Shows tiles, Up Next shelves and remote-ready Now Playing views — except fetching cover art triggered an audio stall before bedtime fixes cleared it up.

![The new Home screen with a Continue listening card and an Up Next shelf](hisense-podcasts-home-continue-listening.png)
*The new Home screen on the Hisense television, captured on 1 November 2026 from the day's article assets, with a resume card for a public podcast.*

Design specs (`541` lines) landed shared tokens, memory artwork caps and largest-cover decoding, except decoding raw artwork down to `640` px JPEG and `200` px thumbnails spiked TV cores to `135%` while audio played. Cropping once straight to tile size, deferring images during playback and fixing remote key priority dropped peaks (`84%` settling near `5%`) cleanly — verified on real TV glass, though Java unit tests didn't run tonight and unthrottled decoding isn't back.
