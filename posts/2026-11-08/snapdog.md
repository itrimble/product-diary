---
project: SnapDog
title: SnapDog Linux Gets Controllable Mac Recording and 0.2.66
summary: SnapDog's Linux test mode on the Mac can now start and stop a screen recording from its own button, and the final Linux packages were rebuilt.
---

SnapDog's Linux port can finally stop a screen recording cleanly inside its Mac simulator test mode. Until Sunday the recorder could only start because Apple's OS denied screen-capture rights to the Python runner and killing Peekaboo mid-stream threw away the MP4—so I wrapped capture inside Peekaboo's action mode, rebuilt 0.2.66 installers, and followed right behind [Wednesday's simulator checks](/snapdog/2026-11-04/). Everything here still sits uncommitted in my working copy.

When you press Start, SnapDog launches a shell action bound to a stop-marker file; hitting Stop writes that marker, lets Peekaboo finalize a clean MP4 (up to `180` seconds), and adds the clip to History while audio, camera, and click-ripple paths keep native code. Full-screen capture on the Mac mini saved a `1920x1080` H.264 MP4 (`34` frames, `1,375,844` bytes), a `500x400` region captured `64` frames (`ffprobe`-verified and inspected frame-by-frame), and recording Safari proved it grabs the visible screen rectangle instead of isolating one window behind an open permission prompt.

Through Build Fleet on Omarchy, `0.2.66` produced DEB (`171,500` B), RPM (`181,689` B), and Arch (`213,369` B) bundles alongside `121` passing Linux tests and clean headless container installs—leaving pause/resume, audio, camera, runs over `180` seconds, and Neo GUI runs (`launch review` rejected) that still haven't been verified yet.
