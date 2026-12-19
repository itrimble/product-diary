---
project: Flightdeck
title: Flightdeck Launches Its Site and Fixes Offline Fleet Retries
summary: Flightdeck published its public tour and user guide while tightening terminal targeting, offline machine retries, and Linux packaging.
---
Flightdeck, my control room for finding and replying to coding sessions across Macs and Linux machines, got its public website and user guide on Friday. Instead of hunting through terminal tabs to remember which machine has an assistant waiting on a decision, you can open one grid, search across every host, and jump straight into the exact pane that needs an answer.

![Flightdeck desktop grid showing eight sample projects across three machines](flightdeck-fleet.png)

*Flightdeck's Midnight desktop grid on an isolated sample fleet, captured on 18 December 2026, sorting projects by attention with one waiting for a reply and another flagging a test error.*

The new product tour and guide now live at [flightdeck.remnantsecurity.com](https://flightdeck.remnantsecurity.com/). Eight commits landed on the app repository alongside five on the website. The desktop, text, and phone clients now stay locked to the specific pane you picked, backed by a quick terminal picker that searches by project, agent, or folder even when the main grid is filtered. On the reliability side, retrying an offline machine now wakes one existing connection loop instead of restarting its healthy neighbors, hides stale readings while a host is down, and gives refused SSH multiplexing channels an independent retry.

![Flightdeck Open a terminal modal listing coding sessions across three sample machines](flightdeck-picker.png)

*The cross-machine terminal picker on 18 December 2026, filtering sample Claude, Codex, and OpenCode sessions by machine, pane identifier, and live status.*

Three smaller fixes mattered just as much as the new site. Stopping the iTerm2 Python API reader task before closing its socket eliminated a teardown warning, verified across 100 clean cycles after 30 simulated closes reproduced it. The Linux Arch package now builds and smoke-tests on a private socket while the Mac archive excludes screenshots. Finally, the phone client's Working and Running dots stopped pulsing forever when reduced motion is enabled. The recovery guide reflects those changes, though I still haven't exercised a live reconnect over cellular outside local Wi-Fi.
