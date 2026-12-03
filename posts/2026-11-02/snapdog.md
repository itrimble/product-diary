---
project: SnapDog
title: SnapDog Learns to Import Loom Videos on Mac and Linux
summary: SnapDog can now bring in a Loom video, from a share link or a downloaded file, on the Mac, on Linux and in its reel-making studio.
---
SnapDog now imports Loom videos directly from share links or downloaded files into History tagged "loom" across macOS, Linux and Creator Studio — solving a common gap since [Sunday's tutorial debug pass](/snapdog/2026-11-01/) whenever customer clips already live on Loom.

Three new Swift parsers alongside Python Linux and Studio backends accept valid 32-character `loom.com/share` and `loom.com/embed` links cleanly (requesting manual MP4 downloads whenever streams aren't direct files), while restoring Auto-Scroll captures, correcting README destination counts to `18` and fixing Studio bash portability.

Verification splits sharply: Linux tests passed (`0.2.58`), whereas `125` lines of Swift Loom checks hadn't run at commit time, making macOS untested — plus relying on unofficial Loom endpoints risks breaking later, and Omarchy package installs weren't tested live.
