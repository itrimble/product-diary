---
project: AdGenerator
title: AdGenerator Now Feeds on LaunchDeck's Recordings
summary: The ad pipeline can now pull its footage straight from LaunchDeck's recordings of the real apps, with no copying files by hand between the two tools.
---
The tool that builds my app ads doesn't need footage copied over by hand anymore. Building on [our voiceover ad cut](/adgenerator/2026-10-13/), a new bridge reads finished LaunchDeck captures straight into the composer, framing screenshots and raw demo clips automatically. The SnapDog reel became its first customer, and every newly filmed app sits one command behind it.

Inside, `pipeline/from-launchdeck.sh` grabs the latest or named product recording run, places shots inside device bezels, and maps clips into the project structure spelled out in `pipeline/README.md`. Still slightly embarrassing: prospects still see the German master up front instead of [October 14's English demo cut](/snapdog/2026-10-14/).

Wiring our tools together wasn't wasted effort — once [LaunchDeck cataloged all 33 products](/launchdeck/2026-10-23/) that same night, every single capture run immediately became ad-ready footage.
