---
project: SnapDog
title: SnapDog Stops One Blank Frame From Killing a Recording
summary: A Mac screen recording could be ruined by a single empty frame; SnapDog now drops those frames and the recording survives.
---
A finished Mac screen recording in SnapDog could silently turn into an unplayable file over a single blank frame captured while the screen sat completely still. On Sunday night SnapDog learned to skip empty frames automatically so finished movies don't corrupt when screens stay idle.

Apple's ScreenCaptureKit emits data-ready buffers carrying zero image pixels when nothing moves on screen, crashing `AVAssetWriter` across the entire movie with error `-16122`. Twelve lines inside `RecordingManager.swift` now verify buffers hold complete status plus real pixels before writing anything — it won't forward blanks anymore.

That fix landed at 23:06 without running the test suite or writing an idle-frame regression unit test (a shortcut worth closing soon), bringing focus back to macOS after recent [Linux window work](/snapdog/2026-10-22/) alongside an updated History screenshot for the Linux page.

![The SnapDog history page on the Linux port, listing one demo capture](snapdog-history-page-linux.png)
*The History page of SnapDog's Linux port showing the 21 October demo capture, a screenshot committed to the project on 25 October 2026.*
