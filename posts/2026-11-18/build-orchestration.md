---
project: Build Fleet
title: Build Fleet Guide Explains Why Generated Files Go Missing
summary: My build fleet's guide now says why folders of generated files never reach another computer, and how to get them there without cheating.
---

Build Fleet's documentation gained a pointed warning late Wednesday afternoon explaining why generated output folders mysteriously vanish between build hosts. Because snapshot syncs ship via source commits, anything listed in an ignore file stays behind on the origin box—and fixing that means writing generated artifacts outside tracked trees so builds don't commit noisy output.

Added at `17:22`, that guidance sits right alongside unresolved items carried since [Sunday's orchestration commit](/build-orchestration/2026-11-08/) and earlier November 3 and 5 notes: clean working trees still aren't verified against those path rules, while six open fleet goals, the missing Cursor key, and build `10`'s Mac interface still wait for attention.

No builds or fleet dispatch tests ran on Wednesday to exercise the updated path guidance in code. Until an actual job passes generated bundles through an outside directory cleanly, it's purely written practice on disk.
