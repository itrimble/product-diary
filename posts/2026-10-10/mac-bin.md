---
project: mac-bin
title: Backup Scripts Now Survive a Stuck Network Drive
summary: The scripts that back up my projects and report on my Macs now survive a stuck network drive and a one-off failed copy.
---
Two consecutive outages across October 9 and 10 proved just how brittle my Mac housekeeping scripts were, and fixes are committed now alongside [Wednesday's skill-sync work](/mac-bin/2026-10-08/). A wedged network drive can't hang host status reports anymore, single copy blips won't abort nightly backups, and a missed backup finally triggers alerts on time.

On the 9th, a hung file-server mount wedged the status script so completely that timeout signals couldn't kill it, writing blank state files every five minutes for 16 hours silently. Switching to direct SSH checks (falling back to mounts only if SSH misses), atomic temp-file renames and `ntfy` alerts fixed both failure and silence.

Next night, `EINTR` interrupted the 4 TB mirror sync inside a 30-second window that defeated a single 20-second retry. Project syncs now retry three times (20, 120 and 300 seconds), watchdog windows tightened from 36 hours to 26 across `06:30`/`18:30` checks so missed daily backups catch cleanly, downloads offload shifted to `02:30`, and 19 duplicate files plus two unsaved launch agents landed in git.
