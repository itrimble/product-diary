---
project: StatBar
title: StatBar 1.6.0 Checks Whether a Mac Is Ready to Work
summary: StatBar 1.6.0 can now report whether a Mac is ready for heavy work, and it can check every Mac in a household at once.
---
StatBar 1.6.0 can now answer with one command whether a Mac has headroom for heavy jobs, or sweep across an entire household fleet at once ([following v1.0 launch](/statbar/2026-10-15/)). Paired with active swap-out pressure alerts and simulator activity counts, the release also refreshes website demos with real terminal examples.

Under the hood, `StatBar --ready` prints clean scriptable status, while `--fleet` polls named machines row by row. Snapshot outputs picked up explicit schema versions, readiness verdicts, swap pressure flags and separate tallies distinguishing idle vs booted iPhone simulators.

Extending the main app added 526 lines plus 112 resilience test lines alongside refreshed guides, Gumroad descriptions, usage examples and FAQ tabs — though I didn't run the suite yet, leaving tests written and it isn't proven until they execute.
