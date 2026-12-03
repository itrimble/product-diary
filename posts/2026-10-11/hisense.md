---
project: Hisense TV Tune-up
title: Fixing a Slow Hisense TV With a Broken USB Drive
summary: A slow television with a broken USB drive was diagnosed and repaired, and it now runs noticeably more smoothly.
---
One Hisense Android television was crawling through menus while complaining its flash drive was corrupt — even listing that single USB stick three separate times in settings. On October 11, I traced both problems to the exact same partition fault and restored smooth navigation, safely wiping only scratch storage nobody needed to keep.

An aborted October 8 attempt to adopt that stick as internal storage split it into two partitions, leaving one corrupted and wedging the TV's core system daemon far worse than its modest 1.8 GB RAM or 4.3 GB internal storage (131 preinstalled packages, zero owner installs) warranted.

Rewriting the partition cleanly with `sm partition disk:8,240 public` and rebooting nearly doubled free RAM (`397,768` kB to `760,256` kB), halved swap pressure (65% to 34%), and dropped live tasks from 614 down to 446 while restoring diagnostics alongside faster animations and cache trims. Reaching the TV at all took routing through the Mac mini because macOS beta wouldn't allow local sockets from non-Apple tools — leaving preinstalled apps untouched (`tuner`/`HDMI` aren't worth bricking) so the set doesn't repeat the USB mistake.
