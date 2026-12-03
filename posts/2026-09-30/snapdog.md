---
project: SnapDog
title: SnapDog Stops Stealing Focus When Recording Starts
summary: Starting a screen recording no longer leaves SnapDog in front, so your first click lands in the app you are recording.
---
Starting a screen recording in SnapDog used to swallow your first real click. SnapDog pulled itself in front during capture selection and didn't hand focus back afterward, forcing users to click once just to reactivate their own app. The fix restores focus straight to the target window the instant you pick what to record.

Both capture paths caused the snag: grabbing a display, window or region brings SnapDog forward so Escape and Space keys answer while picking, then nobody handed keyboard focus back.

Now recording snapshots the previously frontmost app up front and checks what you actually selected afterward (using the window's owner, ignoring full displays, or walking front-to-back window lists while skipping SnapDog itself for flipped-axis region coordinates). One small helper encodes three clear rules: target owner first, prior frontmost app second, never SnapDog. Unit tests are written in the tree, though none ran yet and the change isn't committed, so treat it as staged code waiting for verification while countdown timing stays unchanged.
