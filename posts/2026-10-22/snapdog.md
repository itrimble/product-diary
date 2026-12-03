---
project: SnapDog
title: SnapDog on Linux Captures a Clicked Window Cleanly
summary: SnapDog on Linux now captures a clicked window correctly, without leftover tint or menu ghosts in the picture.
---
SnapDog's Linux port finally nails single-window captures cleanly following [yesterday's camera picker](/snapdog/2026-10-21/). Previously clicking a target window didn't register usefully — or saved grey-washed frames stamped with the picker's own badge. Fixing both passed real runs on an Arch desktop, though macOS users won't see changes here yet.

Geometry caused both faults: tiled picker windows computed click positions relative to their own frame instead of desktop space, and capturing *after* closing caught compositor fade-outs. Making the picker full screen, freezing buffers up front, and stretching pre-capture pause from 120 ms to 500 ms killed tint and menu ghosts together.

Swapping stale installed `0.1.0` binaries for `0.2.58`, replacing Mac-only fonts with Liberation/DejaVu, passing all 111 Linux tests plus a verified `1960` by `1094` capture across 35 untouched package files proves single-monitor flow — leaving multi-monitor windows and live DEB/RPM installs untested.
