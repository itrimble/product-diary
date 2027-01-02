---
project: StatBar
title: StatBar Splits Free Disk Space From Reclaimable Space
summary: StatBar's disk readout now says how much space is free right now, and its cleanup tool refuses to touch package caches that are in use.
lifecycle: live
---
StatBar's disk readout used to blur two different numbers together, and on Saturday evening I split them apart. "Free now" is the space your Mac can use this second. The larger figure macOS likes to quote also counts files it could throw away if it had to, and those two can differ by tens of gigabytes. The cleanup tool also got more cautious: it won't clear a download cache while the program that owns it is running. None of this is released yet. It sits in one commit on a side branch, not on the main line.

The disk change comes from reading the filesystem directly for the free figure, then showing the macOS estimate next to it with a note that the two shouldn't be added together. The test fixture uses 14.3 GB free against a 45.3 GB estimate and expects StatBar to report 31 GB as reclaimable. If macOS returns a missing or impossible estimate, the app drops it instead of presenting it as capacity. The warning text now says "free now" too, so a nearly full disk can't hide behind a flattering number.

Cleanup is where I was most careful. A new check looks at the running process list before touching Homebrew, Cargo, npm or uv caches. If any of those tools is active, the matching target is blocked and unticked. If the process list can't be read at all, it fails closed and removes nothing. A full uv clean is never ticked by default, because uv shares files between environments and deleting them can break a project that's mid-install. Homebrew is limited to its downloads folder, and Cargo to registry archives.

The commit adds 725 lines and removes 171 across the app and its test file. I read the new checks, but I didn't rerun the suite tonight, and I haven't watched the new readout on a real, nearly full disk. A screenshot attempt found no way to photograph this project, so there's no picture. The Linux version from earlier this month, which I wrote about on [8 December](/statbar/2026-12-08/), is untouched.
