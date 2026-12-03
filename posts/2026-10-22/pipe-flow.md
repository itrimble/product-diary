---
project: Pipe Flow
title: Pipe Flow on Desktop Catches Up With the Phone Game
summary: The desktop version of Pipe Flow was brought much closer to the phone game in feel, sound, menus and 13 languages.
---
On October 22 the desktop edition of Pipe Flow cleared a huge polish sweep so it wouldn't feel stiffer than mobile. Water fills pipes gradually instead of snapping full all at once, leaks arrive on mobile timing instead of bursting early, and banners, clear cards, sounds, menus and trophies localize across 13 languages while an automated pass cleared all 140 stages with three stars.

Extending the Windows and Mac Godot port from [October 20](/grokbot/2026-10-20/), side-by-side read-only audits exposed timing rules bursting leaks at furthest tiles instead of step counts — tripping early on 111 branched stages (~34 seconds early on level 39). Fixing stroke fills and seven smaller trophy/chain rule gaps closed the behavior gap so it's faithful to mobile.

Two code reviews then uncovered ten bugs (double-counted replays on pressing N, re-winning cleared boards), each locked down with failing-stub tests across 3,735 M1, 219 M3, 908 M5 and 35 string-parity M10 checks plus a 140-level soak clearing the slowest board in 27.7 seconds. Test harnesses now strip from release exports, though mobile's minor branching idle pause stays untouched and billing limits still stall Mac fleet checks.
