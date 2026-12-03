---
project: LaunchDeck
title: LaunchDeck Learns All Thirty-Three Apps and Films Godot Too
summary: My marketing pipeline tool now knows all thirty-three of my apps and games as build-and-film recipes, including games made in the Godot engine.
---
LaunchDeck builds apps, records demos, picks highlights, trims store screenshots and drafts release notes automatically, and Friday it learned all 33 products I own. From SnapDog down to Window Switcher Pro, every app and game now sits inside a repeatable recipe ready to hand straight into [AdGenerator](/adgenerator/2026-10-23/) so I don't wire captures by hand anymore.

Each product manifest records folder locations, schemes and target captures — now extending beyond Apple Xcode apps into Godot games via `scripts/godot-record.sh`, fixed in `src/launchdeck/macwin.py` so scene environment variables actually pass cleanly into desktop game launches.

That 33-product roster spans SnapDog, Lectern, TilePilot, PassCheckBuddy, Civic Fortune, Equilibrium, Epochs of Power, [YOLK SOULS](/yolksouls/2026-10-23/), both Plumber Puzzle targets, and even a Build Fleet manifest — making new launches an evening manifest job since it doesn't require a week of custom glue scripts.
