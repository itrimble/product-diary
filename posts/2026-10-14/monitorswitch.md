---
project: Monitor Switch
title: A Stubborn Monitor Was Really a Cable Problem
summary: A monitor that refused to follow the desk switch to the personal laptop was traced to a cable, and unplugging it fixed it.
---
Pulling out a single cable cured my stubborn third monitor after cleverer software fixes didn't work. Two screens switched cleanly whenever I flipped my desk box from work laptop to personal laptop, while the third stayed stuck on the work computer until manually switched in settings. Unplugging the docking station's video line fixes switching immediately, and it doesn't need extra utilities.

The panel is an inexpensive 24-inch onn display whose Auto Source feature only hops inputs when the active signal dies. Because the Targus DisplayLink dock keeps its HDMI port powered with blank frames, the display assumes the work computer is still talking. Pulling the dock cable lets one button press flip inputs cleanly; plugging it back into another port locks the panel right back up.

Software control channels hit identical I/O errors across all three monitors (blocked by dock and switch hardware), disabling DisplayLink daemons blanked video without letting go, and an earlier prompter utility crashed outright. Switching back twice in a row and laptop sleep behavior stay untested — meanwhile if the work machine needs that extra screen elsewhere, it moves to another monitor once one leftover helper leaves the personal Mac.
