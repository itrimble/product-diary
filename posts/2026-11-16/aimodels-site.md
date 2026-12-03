---
project: AI Models
title: AI Models Catalog Corrects Its Download Inventory
summary: A catalog refresh corrected old download statuses and added a repeatable way to compare its entries with stored files.
---

Monday's refresh cleaned up stale download states across the AI Models catalog and wired in a repeatable comparison script so displayed statuses match what is actually sitting on disk. Fixing drifting metadata early stops the site from claiming weights are missing when they've already finished pulling.

Landed in [PR #3](https://github.com/itrimble/aimodels-site/pull/3), the sync cleared `16` completed downloads that had remained mislabeled as waiting or in-progress, corrected one mismatched file size, and matched `39` Mac backup states back to [Sunday's Mac inventory](/aimodels-site/2026-11-15/). Now there's a predictable diff check instead of relying on manual edits whenever weights move.

The rebuild script still runs manually for now and doesn't verify model checksums or boot weights inside a live runner. Until cron hooks automate those refreshes, keeping inventory synced relies on running the compare command after big pulls.
