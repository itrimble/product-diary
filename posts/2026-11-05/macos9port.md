---
project: OS Pi
title: OS Pi Gets Wallpapers, Color Themes and Right-Click Menus
summary: OS Pi, my classic-Mac-style desktop, now lets you choose a wallpaper and color theme that survive a restart, with context menus and list views for folders.
---

OS Pi feels far closer to a real workstation after Wednesday's seven commits added persistent wallpapers, switchable color themes, folder list views, and desktop right-click menus. Instead of resetting to a plain gray backdrop every boot, the Appearance settings now save your choices across restarts and give both the desktop and Control Panels proper context menus.

The seven commits wire up a wallpaper prep script alongside fresh `OS999` artwork assets, `Command-T` keyboard theme cycling, folder list-view rendering, and context-menu handlers across the finder shell. None of those polish gains touch the sound issue from [Tuesday's dual audio track](/macos9port/2026-11-04/), keeping Wednesday focused squarely on desktop ergonomics.

Two new C test files landed with the commits, though I haven't compiled or run them yet to verify the persistence and menu state paths under load. Until the suite executes on target hardware, it's all resting on interactive checks and code review alone.
