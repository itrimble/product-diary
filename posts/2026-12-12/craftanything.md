---
project: Epochs of Power
title: Meridian Gets a Rescue Merge After a Night of Lost Work
summary: My strategy game's overnight rule work was pulled back together on Saturday night, with one engine adopted whole and the other trimmed to what was real.
lifecycle: development
---
Meridian, my turn-based strategy game, ended Saturday in better shape than it started, mostly because I stopped trusting a pile of overnight work and checked it. A batch of new rules, units and buildings had been built on another machine, and some of it didn't actually belong to the game yet. I merged what could be proven, threw out what couldn't, and wrote down honestly where things stand. The game isn't available to buy or download.

The Godot version took the whole set of changes: 58 script files, checked to be a strict superset of the six features the repository already had. That brought barbarians, medics, diplomats and civilians, plus a new building list screen. Citation numbers in the combat, fog, research and trade code were remapped to match the evidence ledger. On the Omarchy machine the Godot self-test passed at turn 30 and the scripted bot played 60 turns with 63 attacks.

The Unreal version went the other way. Twenty-one files from the same batch called functions that exist in no copy of the project I could find, so I reverted them and returned to the verified 71-file state. A clean rebuild passed its test at turn 61. Bringing those rules over is still open, and the scope decision is written into the rebaselined 50-item list.

The ledger repair finished too: 94 citations in the code, 109 entries in the ledger, none unresolved. The Rust version's playtest ran 260 turns with no warnings on a lab box and reloaded cleanly at turn 260.

All of that is gate output from the commit message and my own checks of the file counts. I didn't play any of it by hand, and I haven't confirmed the Unreal rules fit the shared contract. The repository has no remote, so these two merges exist only on disk. The most recent write-up is [the Landfall page announcement](/meridian-landfall/2026-12-08/).
