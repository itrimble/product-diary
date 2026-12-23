---
project: Flightdeck
title: Flightdeck Locks Down Panes and Catches Mac Up to Linux
summary: Nine updates stop keystrokes from hitting replaced or mirrored panes, add Mac GPU and load readings, and match the Mac menu to Omarchy.
---

Flightdeck received nine updates on the afternoon of 22 December, closing the gap between the Linux desktop build and the Mac app while tightening how input reaches terminal panes.

When a terminal pane dies and a new program takes its slot, typing meant for the old session should never land in the new one. Each view now binds to the pane's original process and checks it on the same command queue as the write. If `synchronize-panes` is turned on, live typing pauses instead of broadcasting keystrokes across every split, and a refused erase explains why. Leaving a pane also keeps its write ticket alive until the pane itself is lost, so a message sent right before switching away still submits and fast typing keeps its tail.

On both the desktop app and the phone web page, a replaced pane now stays closed until you explicitly choose Reopen, press Return, or pick it again. All 110 Python service, pane, TUI, and recovery tests pass on macOS; the new Qt desktop tests were syntax-checked only and have not been built or run yet.

![Terminal output showing Flightdeck Mac GPU and load probe readings and all 110 Python unit tests passing](flightdeck-parity-tests-2026-12-23.png)

*Live Mac probe readings and the 110-test Python suite passing on 23 December 2026.*

The Mac menu bar now matches the Omarchy bar widget by sharing the same card-listing rules. Two counts sit beside the plane icon (sessions at work in the bar's own color, and sessions needing you in blue or red, hidden at zero) alongside a **Machine** filter that scopes the dropdown while keeping the counts fleet-wide. Mac telemetry also gained load average and root-free GPU utilization via `ioreg`, leaving GPU memory blank because unified memory's lower GPU ceiling cannot be read there. This builds on [Sunday's Flightdeck work](/flightdeck/2026-12-20/).
