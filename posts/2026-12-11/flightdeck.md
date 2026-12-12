---
project: Flightdeck
title: Flightdeck Now Shows What My Local AI Machines Are Doing
summary: My tool for watching coding sessions now shows readings from my local AI machines and lists background coding jobs that have no terminal.
lifecycle: development
---
Flightdeck, my personal tool for watching every coding assistant session on every computer I own, learned to show more than sessions on Friday. It now shows how busy each of my local AI machines is and which model each one is serving, and it lists background coding jobs that never had a screen. Before, those jobs were invisible unless I went and looked. It's still a tool for me, and it isn't available to download.

Three commits landed between 2:03 pm and 5:36 pm. The first adds machine readings and the served model to the machine panel in the desktop window, with 118 new lines in the service and 71 in its tests. The second reads the OpenCode sessions on my two Strix Halo boxes from their own record instead of from a terminal, adds token speeds, and gives the phone page a readings panel of its own. That one touched 16 files and about 370 added lines, in English and Danish.

The third commit handles headless builders. A fleet job starts an OpenCode worker with no terminal attached, so the old method of finding sessions through a terminal couldn't see it. Flightdeck now reads the worker's own record and draws it as a read-only card. I can watch, but the typing and clearing buttons don't apply, since there's nothing to type into. It came with 33 new test lines.

I read the diffs and the handover notes, and the service tests were what I had to go on. I didn't open the window on a machine with a live fleet run, so I can't say how the cards look when a dozen workers are going at once. Last time I worked on it, [ghost sessions and the pause on a stuck connection](/flightdeck/2026-12-10/) got fixed.
