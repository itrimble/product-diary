---
project: Build Fleet
title: The Build Fleet Learns Windows and Stops Losing Job Receipts
summary: The build system that spreads my compiling work across the house added a Windows worker, kept receipts when connections dropped, and showed memory pressure.
---
Build Fleet learned how to dispatch builds onto a Windows machine too, solving the crowding seen when it [turned down Mac tests Wednesday](/prismshift/2026-10-21/). It books the virtual Windows node strictly when memory headroom allows, retains proof receipts if links disconnect mid-build, and exposes swap pressure per machine so heavy jobs steer toward open boxes.

Across twenty-seven commits from morning to night, one design principle held: jobs can't lose evidence. Worker releases are immutable with verified rollbacks, dead commands close cleanly instead of stranding hosts, receipts survive log disconnects, and the Linux box even got a color-matched fleet card.

On Windows specifically, file staging skips release permission copies, while a Windows license upgrade stays unactivated since activation isn't reversible. Elsewhere the stack moved to Godot 4.7.2, added file-walk support for untracked folders, and simplified menu bar job trees — read directly from passing fleet acceptance logs without re-running drills tonight.
