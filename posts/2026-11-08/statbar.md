---
project: StatBar
title: StatBar Stops Overpromising How Much Disk Space It Frees
summary: StatBar's Free Up Space window had been promising far more disk space than a cleanup would give back, and the estimate is now honest.
---

StatBar's Free Up Space dialog used to promise 32.5 GB back on a default cleanup, a comforting number that turned out to be wrong once I broke down every byte on Sunday. Because erase commands keep simulator devices, base images, and runtimes on disk, labeling the 12.320 GB Devices folder as reclaimable inflated what a user actually got back, so the footer now counts only default-checked caches while total free space reads real APFS bytes instead of macOS "important usage" guesses.

Auditing a saved `32,482,402,304`-byte scan against [1 November's disk map work](/statbar-disk-map-hisense-podcasts-snapdog-bugs/2026-11-01/) split the numbers cleanly (`18.744 GB` default uv/pip/npm/Homebrew/Xcode caches vs `1.418 GB` optional model/browser downloads vs `12.320 GB` simulator Devices). Runtime rows now read `"installed"` size across four images totaling `28.55 GB` so deleting one reports removal without claiming guaranteed GB freed, and missing folders no longer register as `0`-byte passes.

Syntax checks passed on Neo and cleanup unit tests passed on the Mac mini, with user guide, site copy, and sales text updated alongside them—though a memory-headroom build gate kept the new footer off my screen overnight, and since this was a read-only audit, It isn't reclaiming Devices or backups, just two system locations where cached updates linger.

I haven't measured live post-cleanup bytes yet.
