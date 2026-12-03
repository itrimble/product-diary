---
project: SnapDog
title: SnapDog Test Suite Revived After Two Weeks Dead
summary: SnapDog's automated checks had been unable to run since the Loom import landed, and I fixed that and wrote down what is really on the App Store.
---

SnapDog's Mac test target had been silently broken for nearly two weeks after a reversed mock helper stopped the suite from compiling, leaving everything since [Monday's Loom import](/hisense-podcasts-snapdog-loom-night-chorus-worlds/2026-11-02/) untested on macOS. Fixing that single inverted call brought all 165 Mac tests back online cleanly and surfaced a clear list of real regressions to tackle before shipping 1.2.2.

Once `LoomLinkTests.swift` restored its status and body arguments, all `7` Loom tests passed, though `16` older failures from October 1 immediately popped back up—nine arrow checks, four ripple checks, and three small scroll tests. Elsewhere, the Linux target sat at `119` passing and `2` skipped, Creator Studio cleared `14` Loom checks with `1` smoke failure, App Store Connect held `1.2.1 (b9)` live alongside an unattached `1.2.2` build with empty release notes, and I avoided stale `pbxproj` (`1.0.0 b4`), Tuist, and `asc` traps.

None of those newly surfaced October 1 arrow, ripple, or scroll regressions were patched yet on Sunday night, so a fresh release build wasn't cut today. Fixing them sits squarely ahead of pushing `1.2.2` cleanly when it's ready for Mac App Store review.
