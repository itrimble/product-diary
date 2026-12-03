---
project: Fire TV Cleanup
title: A Fire TV Stick Loses Its Trackers, With an Undo Button
summary: I started stripping tracking and advertising services off a streaming stick, with backups and a one-command way to put everything back.
---
Saturday morning went to quieting a noisy streaming stick without breaking playback apps, Alexa, casting or system updates — following our living-room [Hisense TV work](/hisense/2026-10-23/). Before changing a single package, I backed up stock settings and built a one-command script restoring Amazon's default home experience cleanly.

Seven short files organize packages by target (telemetry, personalization, ads, Amazon extras, shopping/games, mini TV and cloud gaming) under a conservative Fire OS 8 baseline, leaving eight disabled services reversible via `restore-cleanup.sh` beside timestamped `10:22` backups so an undo won't fail later.

To test an alternate launcher, `restore-amazon-home.sh` snapshots and swaps accessibility flags cleanly so switching back doesn't strand menus — keeping before/after photos off this page to avoid showing home screen layout, leaving everything in an untracked local folder untested across a reboot yet.
