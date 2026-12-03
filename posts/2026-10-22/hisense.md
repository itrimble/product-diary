---
project: Hisense TV Tune-up
title: Hisense Podcasts Gains Private Feeds and Remote Navigation
summary: The television's podcasts app gained private show feeds, working remote navigation and a Now Playing card on the home screen.
---
You can navigate the Hisense television podcasts client purely by remote now, building on [yesterday's background audio pass](/hisense/2026-10-21/). Arrow keys finally reach every tile inside Shows, Play resumes backgrounded audio reliably, paid private feeds sit beside public shows above a new Now Playing home card, and idle sleep stretches to 30 minutes so shows don't cut off after 5.

Remote navigation fixes targeted the Library and Shows screens directly, playing authenticated subscriber streams natively (keeping token-bearing feed URLs out of public notes) while restricting launcher Now Playing hooks strictly to verified podcast reports.

Because the television carries just ~1.8 GB RAM, backgrounding paused playback for five minutes saves state, tears down the web view and stops its lingering renderer (~90 MiB reclaimed), paired with a resume test, verified Now Playing TV checks, AirPlay notes and purging yesterday's stray Python cache files cleanly from git so it won't bloat memory again.
