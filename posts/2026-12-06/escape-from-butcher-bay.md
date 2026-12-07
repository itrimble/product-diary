---
project: Escape from Butcher Bay
title: Butcher Bay: Mod Gallery Page and 85 Solved Classes
summary: My Mac port of Escape from Butcher Bay now has a gallery page showing its mods, and my labelling of the game's stripped code moved much further along.
stats: Classes solved = 12 to 85 | Class entries labelled = 8,049 to 9,937 | Observed functions named = 688 to 694 of 2,871 | Commits = 99
---
My Mac port of Escape from Butcher Bay got a gallery page that shows what each mod does to the picture, with before and after shots, and the slow detective work on the game's missing names moved a long way. The game shipped with every function label stripped, so I'm recovering them one at a time, and the count of fully understood classes went from 12 to 85.

![A dark in-game screen showing an Info panel about the Journal and a dark head-and-shoulders silhouette with a line of dialogue below](butcher-bay-mac-mod-gallery-info-screen.png)

*An in-game frame from the Mac build, as shipped in the new mod gallery page on 6 December 2026. It's the gallery's plain gameplay reference shot.*

The gallery is the last commit of the night, at 11:18 pm. It's a single page plus its build tooling, with captures for the HUD at 16:9 and 16:10, a 4K Mac view, and before and after pairs for a camera mod. An earlier pipeline entry recorded Gate 1 evidence for a Mac 4K run with both plugins loaded.

The naming work was 75 commits of small passes. Observed functions named only moved from 688 to 694 of 2,871, so those names are the slow part. The bigger jump was in the class tables: 9,937 of 11,580 class entries are labelled now (85.81 percent) where 8,049 of 11,629 were labelled the day before. I don't know how much of that is real progress and how much is the total itself being corrected, since it also moved from 11,629 to 11,580. After the 85 solved, the report lists 145 classes as unsolvable, and writes a reason for each unnamed observed function.

Several evening commits are about the progress table, which kept going out of time order after automatic checkpoints. That's housekeeping, but a wrong table is how I'd claim progress I hadn't made.

I haven't built or played the game against any of these names today. They're labels checked against profiler captures, not changes to what a player sees, and the gallery's pictures I've reviewed only as files, not on a second machine.
