---
project: StatBar
title: StatBar 1.7.0 Trims and Slims Phone Simulators
summary: StatBar 1.7.0 can now trim and slim the phone simulators on a Mac on its own, freeing memory and disk.
---
Developers collect bloated phone simulators quickly on macOS, and StatBar 1.7.0 trims their disk and RAM directly without third-party dependencies after [yesterday's readiness release](/statbar/2026-10-21/). One command sweeps caches and logs cleanly, while a second disables idle daemons — dropping one booted simulator from 215 processes and 2.94 GB down to 96 processes at 1.08 GB.

Morning commits wrapped `simslim` before swapping cleanly to native Swift code while honoring upstream MIT attribution and docs. Slimming skips pre-18.5 runtimes and preserves push/store daemons reversibly via Restore.

Cautious safety rails keep toggles unchecked by default, restrict deletions strictly inside `Caches`/`Logs` without crossing symlinks, pause whenever Xcode is open, and warn plainly that slimmed simulators don't keep Siri, iCloud, widgets or Health. Guides and product copy updated cleanly alongside a monitor test fix, though I didn't execute tests overnight.
