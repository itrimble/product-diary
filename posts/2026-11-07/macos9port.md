---
project: OS Pi
title: OS Pi Gets Bluetooth Networking and Runs Real Mac Apps
summary: OS Pi, my classic-Mac-style desktop, gained wireless networking, a new startup screen and many more of the old Mac's built-in functions on Saturday.
---

Saturday brought a marathon 110 commits to OS Pi, filling in enough low-level Mac plumbing and wireless stack layers to push real classic applications deeper than ever before. Alongside a refreshed boot screen and eight Control Panels, the system now models wireless packet layers, native video playback, an Extensions Manager, and a cleaner Font Book.

Under the hood, Saturday added L2CAP, RFCOMM, BNEP, and guest TCP wiring linked against macOS Bluetooth (still untested on radio hardware), `Font Book 999`, an About website link, a protected heap, and classic Toolbox calls including `SetOrigin`, `FSSpec`, record-only Apple Events, Time Manager, v1 PICT, `LocalToGlobal`/`GlobalToLocal`, and inits `0` through `31`. It also kept the audio question from [Tuesday's dual music track](/macos9port/2026-11-04/) parked off to the side while `Room Editor` now reaches `Standard File` and `Glider PRO` climbs closer to full launch.

Even with 110 commits landed, the automated suite wasn't run on Saturday and Glider PRO still doesn't clear mid-startup. Until those compatibility stubs get tested against real Bluetooth hardware and a green test pass, Saturday's sprint stays impressive on paper but only half proven at runtime.
