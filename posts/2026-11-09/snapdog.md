---
project: SnapDog
title: SnapDog Linux Port Records One Chosen Window
summary: SnapDog's Linux test mode on the Mac can now pause a recording and record only the window you chose, even with another window on top.
---

SnapDog's Linux test mode gained pause-and-resume controls and true single-window capture on Monday night, letting recordings hold cleanly on the chosen app even when another window slides in front. It's a much cleaner rehearsal than capturing raw desktop rectangles that accidentally grab stray overlays.

Monday's `0.2.67` commit pairs a green-and-blue pause/resume overlay (allowing stops straight from paused state) with `mac_host.py` Peekaboo window pixels that filter out helper windows, drop the green status card, and fall back to frame geometry when needed, extending [Sunday's roundup](/statbar-snapdog-os-pi-build-fleet-sunday/2026-11-08/). The commit also bumped packaging notes, monitors, porting logs, and unread ads and visual-agent notes.

Although the commit cites `121` tests, I didn't rerun the suite myself tonight and real Linux display hardware still hasn't rendered this path live. Both the single-window mask and pause card wait on a genuine Linux frame before shipping.
