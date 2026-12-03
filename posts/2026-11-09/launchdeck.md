---
project: LaunchDeck
title: LaunchDeck Learns to Cut Seamless Loops and Build Safely
summary: LaunchDeck, my marketing-video tool, can now cut clips that loop without a visible jump and builds untrusted projects with tighter limits.
---

LaunchDeck picked up two useful upgrades on Monday, learning both how to trim video clips into clean background loops and how to compile untrusted Xcode projects inside a much tighter sandbox. Together they cut down on manual ffmpeg tweaking while making automated app builds safer when inspecting unfamiliar codebases.

The new looping pipeline generates 12-second Lightfence clips with a `0.6s` crossfade, splitting outputs between `720p30` H.264/WebM bundles for websites and `1080p60` `4.5 Mbps` HEVC files for native apps, while optimizing television builds to stop `14 fps` stalls. On the safety side, `trust.py` now leans on `plutil`, resolves deeper scheme trees, scrubs SwiftPM packages for offline resolution, and mounts `Library` read-only—extending [October 23's pipeline work](/launchdeck/2026-10-23/).

Ten updated files and `138` test lines still sit uncommitted in my working tree without a test run yet, and I haven't run the resolver against real projects. Until I execute that sandbox suite on live repos, the offline resolver and crossfade math aren't verified in practice.
