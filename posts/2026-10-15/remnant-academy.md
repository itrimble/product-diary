---
project: Remnant Security Academy
title: Remnant Academy Becomes Findable by Search Engines
summary: The paid training site can now be found by search engines and shows a proper preview card when its pages are shared.
---
Until October 15, Remnant Academy sat completely invisible to search crawlers and social link unfurls — turning shared course links into bare grey stubs two days after securing [the repository under private git](/remnant-academy/2026-10-13/). Now twelve shop-window routes (home, course catalogs, six role tracks, labs and waitlist) ship full metadata, sitemaps, crawler hints and social preview cards while deliberately masking sign-in, checkout, lessons and learner certificates from search engines.

Prefix rules needed trailing slashes carefully so hiding `/verify/` graduate links wouldn't accidentally block `/labs`, while catching two nasty traps ahead of deploy: a `localhost` canonical fallback and root-level canonical tags claiming every page duplicated home (checked across all 12 production URLs).

The biggest shock hit deployment itself: because git wasn't linked to hosting, pushes hadn't deployed since August 2 — and an 80-day-old redirect pointer overwrote the updated root until deleted, leaving interactive git-provider authentication waiting on me.
