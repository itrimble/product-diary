---
project: StatBar
title: StatBar Reaches Linux Desktops With Three Front Ends
summary: StatBar, my Mac menu bar monitor, now has a Linux version for Omarchy, KDE Plasma and GNOME, with one shared sampler behind three small front ends.
---
StatBar has always been a Mac menu bar app that shows how hard your computer is working. On Tuesday afternoon it got a Linux version, so the same idea now runs on Omarchy, KDE Plasma and GNOME desktops. It is one commit of about 1,770 lines, and it hasn't shipped anywhere yet.

The design is deliberately dull. One Python script, using only the standard library, runs as a systemd user service and writes its readings into the runtime folder. Three thin front ends just draw those readings: a panel for Omarchy's shell, a widget for Plasma 6, and an extension for GNOME Shell. People on other Hyprland bars get a `statbar waybar` command instead. An install script works out which desktop it's on, needs no root and has an uninstall flag.

The part I care about is the severity colours. The thresholds that decide when a reading turns amber or red are copied from the Mac app's `SeverityScale`, and a test fails if the two lists drift apart. I'd rather a test nag me than have the same machine show a different colour on each platform.

Testing was uneven. I ran it live on Omarchy 4.6, in a headless GNOME Shell 51 and in the Plasma 6.8 widget viewer. I didn't run a full Plasma session, and I didn't try GNOME 45 through 50, where extension rules differ. The Mac app itself didn't change.
