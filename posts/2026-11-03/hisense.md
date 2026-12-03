---
project: Hisense TV Tune-up
title: Hisense Podcasts Sign-in Fix Blanked the Library Screen
summary: A fix for a misdrawn password box on my television's podcasts app blanked the library after sign-in, until I narrowed the fix.
---

Trying to fix a misdrawn password box on the podcasts app for my television ended up wiping the library screen blank right after sign-in. Once I stopped masking the whole page and limited the fix to the login inputs alone, the thirty shows in the library rendered normally again. It's a messy reminder that a broad WebKit workaround breaks far more than it hides.

During sign-in, the app's log racked up 336 `"tile memory limits exceeded"` warnings over four minutes after [Tuesday's sign-in fix](/hisense/2026-11-02/), proving the whole-page `transform: translateZ(0)` rule had choked the set's compositor. Clearing `~7 GB` of old caches on my build Mac freed enough headroom to work cleanly alongside [November 1's memory tuning](/hisense/2026-11-01/), instead of choking on a single CSS hammer.

I couldn't verify the narrowed sign-in build directly from telemetry because the television dropped off the network right before I could pull the updated log, leaving that last trace uncaptured. Since the debugging setup still isn't formally approved after the first test run, I'll have to grab a fresh log on the set next time it reconnects.
