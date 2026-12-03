---
project: OS Pi
title: OS Pi Learns Thirty Screen Sizes and Ships Build 24
summary: OS Pi, my classic-Mac-style desktop, can now change its screen size and flip between wide and tall, and it passed through five numbered builds.
---

OS Pi stopped being locked to one static window size on Tuesday: Build 24, the fifth numbered build promoted in one day after [Sunday's marathon sprint](/macos9port/2026-11-08/), adds a Desktop Size selector in Monitors & Display covering thirty wide and tall presets across standard and widescreen shapes (defaulting to 1024 by 768). Narrow layouts fold menu titles cleanly, dialogs stay inside bounds, open app and browser windows reposition after switching, and wider control panels pan automatically so nothing clips off-screen.

Sweeping display switches under AddressSanitizer also caught an unrelated six-line heap bug where 1-bit bitmap font glyphs read bytes per row instead of packed bits—proof it's worth checking memory safety when shipping UI polish. Earlier Tuesday builds gated Help-menu usage logging, exposed build numbers globally, retitled Movie Player, bumped the browser core to `156.0.26`, and parked hidden runtime files (`logs`, `Quake`, mock keychains) inside Build 23. Windowed captures confirm Build 24 runs, though I didn't watch the final full test suite pass and Monkey Island's doubled opening notes stay open.
