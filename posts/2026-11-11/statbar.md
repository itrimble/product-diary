---
project: StatBar
title: StatBar's Weather Button Now Fixes Its Own Failure
summary: The weather menu's status line became a button that retries a failed location fix, and a signing gap that would silence the permission dialog was closed.
---

StatBar's weather menu stopped treating failed location lookups like a dead end on Wednesday, turning its status line into a button that either retries cleanly or opens privacy settings when macOS denies access. I also plugged an entitlements gap that could have silently suppressed the system location prompt in built binaries.

Instead of scanning label text for `"off"` (which awkwardly matched real town names like `"Suffolk"` and `"Coffs Harbour"`), the menu now tracks actual outcome states to pick between retrying a timeout and jumping to System Settings. Extending [Tuesday's weather fix](/statbar/2026-11-10/), all three build targets (ad-hoc, Developer ID, and development builds) now carry the location entitlement ahead of unreleased `1.11.0`.

This build hasn't run live on my screen tonight, and no signed package exercised the fresh permission prompt yet. Until an exported build clears macOS privacy checks end to end, both fixes won't be marked proven.
