---
project: mac-bin
title: mac-bin Now Lists Every Background Job on My Mac Mini
summary: My Mac rebuild kit now keeps a copy of the 18 background jobs that run my Mac mini, so a replacement machine could start them again.
---
My Mac mini constantly runs a lot of small jobs I never think about, and until today the rebuild kit didn't know about any of them. If the mini died, I'd have had to remember what each one did. The kit now holds a copy of all 18 of the definitions that tell the Mac when to run them, plus a short handover note for the next person or tool to pick the project up.

The jobs are launchd agents, the Mac's built-in way of running something on a schedule or when a folder changes. The new folder holds one definition file each. They cover things like syncing apps and skills, watching the network drive mount, mirroring my projects to a second disk and a network backup, offloading downloads, switching DNS automatically, and this diary's own nightly run. I'm leaving out the full list on purpose. A search of the files for key, token and password assignments found nothing, but that was a text search, not a proper secrets scan.

The note is a starter, and says so. It records that the inventory was taken on 27 November, that nothing was built or tested, and points at the README as the place to begin. It's closer to a signpost than a report, so I wouldn't count it as documentation yet.

What this doesn't do is restore anything. Copying the definitions into a fresh Mac isn't the same as loading them, and several point at scripts on the network drive, which a new machine won't have mounted yet. The restore side of the kit still needs a step that loads them, and I haven't tried one on a blank Mac. The [fresh-install test from 30 November](/mac-bin/2026-11-30/) predates all of this.
