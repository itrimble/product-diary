---
project: Build Fleet
title: Build Fleet Fixes a Job Denied After a Legitimate Retry
summary: The build fleet no longer refuses a job that was retried while being copied to another Mac, and its checks passed on a second machine.
---

My distributed build fleet stopped wrongly rejecting valid jobs on Wednesday after a small signing mismatch got in the way of normal retries. Whenever a copy step staggered and retried on the way to another Mac, the receiving worker threw out the ticket as tampered, so fixing how those signatures ignore retry counters lets normal recoveries finish cleanly.

Following [Sunday's orchestration fixes](/build-orchestration/2026-11-02/), the updated signed ticket now strips volatile broker retry and failure counters before hashing, while capturing standard-error `EPIPE` pipes instead of dropping diagnostics mid-transfer. Over on Omarchy, all `423` Python tests passed and a `123`-byte staged remote job exited `0`, while the `xTool` pipeline produced a 64-bit Mach-O iOS bundle.

Plenty still needs attention before the fleet feels settled: `6` open goals sit on the board, one paused packager trails `4` failed retries, the Cursor key isn't configured yet, and build `10` hits a timeout. Since the checkout hasn't been committed yet, Wednesday's fixes live only on disk for now.
