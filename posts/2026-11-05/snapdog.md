---
project: SnapDog
title: SnapDog Linux Fixes Window Shots That Captured Wallpaper
summary: SnapDog's Linux version was saving pictures of the wallpaper instead of the window you picked, and the pickers now cover the whole screen.
---

On scaled Linux desktops, SnapDog was grabbing slices of bare wallpaper instead of the window you clicked, because its selection coordinates ignored display scaling. Fixing the coordinate math and letting the window and region pickers span the entire display stops the app from framing empty background behind your target.

Inside Hyprland at `1.5x` scaling, the updated math now matches a `2548` by `1708` window and `404` by `321` region accurately, while a resize change in `app.py` keeps floating pickers full-screen instead of shrinking back to tiny defaults. My working tree holds `119` tests drafted alongside a new `"Screen Recording permission is required"` alert that hasn't been exercised on the Mini yet, continuing the work after [Tuesday's simulator fixes](/snapdog/2026-11-04/).

I also noticed the Linux package version sitting at `0.2.59` while the working notes reference `0.2.64`, leaving a small numbering gap to settle before packaging. Because Wednesday's test edits aren't run or committed yet, the scaling fix still needs a real pass before I ship it.
