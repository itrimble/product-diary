---
project: filelabel
title: Filelabel Moves Mac Tests Home and Gains a Menu Bar App
summary: Filelabel now runs its Mac test suite on my MacBook Pro and adds a compiled Swift menu bar app on a feature branch to watch local AI jobs.
---

Filelabel now runs its automated Mac checks on my own MacBook Pro instead of GitHub's hosted Macs, and a new branch adds a menu bar app that shows what the file labeler and other local AI jobs are doing. It remains a personal utility with no public download.

Pull request 11 updated `.github/workflows/ci.yml` to target the self-hosted MacBook Pro runner, which is active under `actions.runner.itrimble-filelabel.mbp-filelabel`. On the `feat/menu-bar` branch, five new files add 822 lines: `src/features.py` (421 lines) collects job state, `src/menu.swift` (248 lines) draws a 700-pixel AppKit menu with live, idle, attention, and broken status tones, `tests/test_features.py` adds 113 lines of tests, and `launchd/com.ian.filelabel-menu.plist` runs it at login.

One practical detail in `scripts/install-menu.sh` ties directly into [today's Build Fleet fix](/build-orchestration/2026-12-24/): the installer compiles `src/menu.swift` with `xcrun swiftc -O` into `~/Library/Application Support/filelabel` and removes the old `menu.swift` script, both because a login job can't read the projects folder and because an interpreted Swift script previously looked like an active build to Conductor. The `feat/menu-bar` branch isn't merged to `master` yet.
