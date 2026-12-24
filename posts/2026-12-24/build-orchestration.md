---
project: Build Fleet
title: Build Fleet Clears False Waits and Ranks Workers
summary: Build Fleet stops mistaking Swift script apps for active builds, reports unchecked tools, and adds ordered machine placement on a feature branch.
---

Build Fleet had been holding jobs back for two false reasons. A menu bar app written as a Swift script looked like an active compile, and a request for a tool the probe never looked for stayed stuck without explaining why. Both checks are now fixed on the main branch, and a new branch lets a job try machines in a chosen order.

In pull request 5, `buildctl/probe.py` now inspects `swift-frontend` process arguments and hands them to `mark_scripts` in `buildctl/recovery_advice.py`. Any process launched with `-frontend -interpret` is relabeled as `swift-script` instead of counting as a running build. The probe also adds `podman` and `shellcheck` to `TOOLCHAIN` and reports when a requested tool isn't in the probe list at all.

![Terminal capture showing the mark_scripts diff, recent Build Fleet commits, and 47 unit tests passing](build-orchestration-swift-script-tests-2026-12-24.png)

*The `mark_scripts` change in `buildctl/recovery_advice.py` and 47 passing unit tests in `tests/test_core.py` and `tests/test_recovery_advice.py`, captured 24 December 2026.*

On the `feature/move-waiting-jobs` branch, `buildctl` adds an `--in-order` flag for jobs given two or more distinct `--host` targets. Instead of picking only by score, `buildctl/broker.py` hands the job to the first ready machine on the submitter's list and states in the status reply that the broker keeps that order. That branch isn't merged to `main` yet, and this build tool remains in development with nothing to install publicly. This follows [yesterday's macOS version floor checks](/build-orchestration-macos-version/2026-12-23/).
