---
project: StatBar
title: StatBar's Weather Retry Button and Signing Fix Get Committed
summary: The weather menu's clickable status line and a signing fix for the location permission dialog were committed late Friday, ahead of the unreleased 1.11.0.
---

Friday closed cleanly for StatBar after two late commits at 11:22 pm locked in this week's weather menu fixes and entitlement repairs onto a clean repository tree. Nothing changed functionally since [Wednesday's draft](/statbar/2026-11-11/), yet moving everything out of floating edits puts unreleased builds on solid footing.

Both commits at `11:22 pm` bundle the three-way outcome click handler that stops matching literal town text like `"Suffolk"` or `"Coffs Harbour"`, paired with location entitlements wired consistently across all three build paths ahead of `1.11.0` instead of leaving ad-hoc exports broken. Leaving zero dirty files behind makes it much easier to isolate real macOS prompt behavior next.

I still haven't run the compiled menu on screen or clicked through a packaged permission dialog after the commits landed. Until an exported app requests location access cleanly under hardened runtime, those fixes aren't proven outside source code.
