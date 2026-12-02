---
project: OS Pi
title: OS Pi Adds a Dozen Mac Utilities, Still Stuck on QuickTime
summary: OS Pi gained a run of small built-in utilities and a launcher on 1 December, but QuickTime still stops short and old programs still open as installers.
---
My classic-Mac desktop got a lot of small built-in tools on 1 December, and the one thing I most wanted still does not work. QuickTime does not start, and the old programs I drop in still open as their installers, not as the programs. So the day made the desktop more useful to sit in, and did not bring me closer to running real classic software. Build 116 was the last of 43 commits that day.

The tools came one build at a time. A Sherlock-style launcher opens on Command-Space with fuzzy matching. File Exchange routes a document to the text editor or the movie player. A picture viewer opens still images and the first page of a PDF, and later gained page navigation. There is now a Calculator, Key Caps, a Stickies scratchpad, a plain-text new-document command in SimpleText, and a Script Editor for the project's own scripting dialect. Four read-only windows report on the machine: System Profiler, Activity Monitor, Disk Utility and a Control Strip that remembers its state. A keyboard setting remaps Command and Option.

QuickTime got most of the debugging and the least reward. The guest now reports version 4.0.3 when the extensions load, the Movie Toolbox probes are handled, and the 68K drawing calls it needs are answered. The run then reaches component dispatch and halts on a component-manager error, which I recorded as the blocker in builds 89, 92 and 109. I cannot tell you what the player would do past that point, because it never gets there.

Two infrastructure changes are worth knowing. Build 115 sped up builds with parallel jobs and reuse of compiled objects, and build 98 stopped hashing every SDK header into the gate cache key. Build 116 fixed a false halt from a heap guard triggered by detached resource handles, and build 113 added a fallback for disk-image resource forks and closes classic apps that fail to start. The browser engine pin moved to Chromium 158.0.8127.89.

I did not rerun the whole test suite for this entry, and I did not verify the utilities by hand. This is the commit record plus a prepared draft, which I checked against it but did not treat as proof. The [13 November entry](/macos9port/2026-11-13/) covers the installer test that came before.
