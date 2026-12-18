---
project: Plastic Front
title: Plastic Front Gets a Native Mac Build and Icon
summary: My toy soldier game's upgrade art and Mac app were merged into the main line, with a proper app icon and a full set of passing checks.
lifecycle: development
---
Plastic Front, my toy soldier tower defense game, became something you can double-click on a Mac on Thursday. The two big branches of work, the upgrade art and the Mac packaging, were merged into the main line, and the game now has a real app icon instead of the stock engine one. It's still in development and not available to anyone else, and I only launched the installed app on an Apple silicon Mac, not on any other hardware.

Most of the day's 401 commits weren't mine. They came from a local Qwen4 model on my second Strix box writing code in short rounds, with a cloud model reviewing each round before it was merged. I count that as the project working as designed, but it means the commit total says little about how much changed. The human-written ones were few: a Godot identifier fix for the lunar opening and rematch checks, the icon work, two pull request merges and a rewritten handover guide.

The icon was the awkward bit. The stock Godot export doesn't carry a native Mac icon, so I kept the editable Icon Composer file, the generated Info.plist keys and two resources, an icon file and a compiled asset catalog. Anyone rebuilding has to copy both resources into the app and merge both plist keys before signing. The handover now says that in plain steps.

The merged tree passed the full check script on the second Strix box: 5,575 checks, 76 audio assets and 298 pack checks. Forty-five Regular-difficulty runs across the three maps went the way they should: the maze bot won 15 of 15, the no-maze bot won 15 of 15, and the undefended run won none. The Linux export played, and the universal Mac export was checked. That folder also holds a mirror of the project on the mini that stops at 14 December, so I wrote this from the MacBook's history, and I haven't watched a full game in the installed app.
