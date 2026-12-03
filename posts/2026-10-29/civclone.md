---
project: Epochs of Power
title: Epochs of Power Records Where the Old Game Decides Ties
summary: My strategy-game research gained a long set of written findings about Call to Power II, plus scripts that watch the original game run.
---
Epochs of Power got its first version-controlled home on Thursday following [Saturday's scouting prototype](/civclone/2026-10-24/), documented in [Thursday's daily story](/epochs-of-power-research-snapdog-slide-lectern-ads/2026-10-29/). Nothing new runs interactively yet; instead, two commits checked in thousands of lines tracing how Call to Power II runs turns, trades resources and resolves tie breaks instead of leaving research loose on disk.

Thirteen files across `docs/reverse-engineering/` (`2,217` lines total) trace systems and map out a 90-round four-era mobile target that hasn't been playtested yet. Replay comparisons pinpointed three divergence bugs: a 545-gold rush purchase, a 246-gold goody hut, and Round 72 ties broken by raw memory address.

Commit two added 1,278 probe script lines (combat, map editor, saves, goal order) plus `verified-run.sh` validating SHA256 hashes ahead of SDXL weights, though tonight's app build failed with three errors so generated-art folders don't sit tracked yet.
