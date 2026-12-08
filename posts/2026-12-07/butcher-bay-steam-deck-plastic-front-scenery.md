---
project: Daily Story
title: Butcher Bay Runs on Steam Deck as Plastic Front Grows
summary: My Butcher Bay port ran two minutes at about 60 frames a second on a Steam Deck, while Plastic Front got scenery and my AI lab stopped shuffling helpers.
format: longform
stats: Deck test run = 120 s | Deck frame rate = 59.8 to 60.05 fps | Plastic Front commits = 92 | Context reread = 163,400 tokens
---
Monday was the day my Escape from Butcher Bay port finally behaved on a Steam Deck. It played the first level for two minutes at close to 60 frames a second, filling the handheld's screen, after I fixed a random crash. Plastic Front, my toy soldier game, also got a world to fight in, and my home AI lab stopped wasting work.

## Escape from Butcher Bay: a Steam Deck test that held 60

The headline is a number I'd been chasing for a week. Over a 120-second run on the Deck, the first level sat between 59.8 and 60.05 frames a second, and the picture filled the full 1280 by 800 screen instead of sitting inside black bars. [The full entry](/escape-from-butcher-bay/2026-12-07/) has the details. It's a test run, not a release, and I didn't hand-play it for long.

![A guard in a blue uniform aims a rifle at the camera in a prison yard, with the subtitle "You don't move until I say so."](butcher-bay-steam-deck-1280x800-gameplay.png)

*A frame from the 120-second Steam Deck run, captured on 7 December 2026 at 1280 by 800. The subtitle comes from the first level; notice the picture runs edge to edge.*

Two separate problems had been hiding behind each other. The first was a performance trap on Linux. The setting that keeps depth information on the graphics card was only switched on for Apple machines, so every draw call took the slow path. Turning it on everywhere meant 14,849,389 draws ran on the card, which matched the number the game drew. That's what lifted the port from the 8 to 9 frames a second I'd seen earlier.

The second was the crash. A worker thread racing a level load handed a division a zero. The Mac's chip quietly returns 0 for a divide by zero, so I never saw it on my own machine. The Deck's chip raises a fault and kills the process, which is why the same level loaded sometimes and died other times. I reproduced it under a debugger before touching anything, and the crash handler now finishes the instruction with 0 and carries on. On a Radeon RX 6600 XT desktop the guard fired twice.

Here's the catch. The race is random, and nothing tells me the guard fired during the Deck run itself. Ten of ten Mac test runs passed. Saves, audio (my notes record a separate sound crash) and a long hand-played session are all still untested, so I'd call this "promising" and not "done."

## Mods that share a camera

The same day I made two mods share one camera hook, so a zoom lens no longer knocks out the widescreen mod. The widescreen comparison from the mod gallery shows what's at stake: the default field of view on the left, a 16:10 field of view of 100.4 on the right.

![A before and after comparison of a prison corridor, default field of view 90 on the left and 16:10 field of view 100.4 on the right](butcher-bay-widescreen-fov-before-after.png)

*A side-by-side from the mod gallery, file dated 7 December 2026. The tool's own readout says 32.76 percent of pixels differ. The right half shows more of the corridor.*

![A before and after of a prison corridor, shipped camera on the left and an over-the-shoulder camera on the right](butcher-bay-shoulder-camera-before-after.png)

*The shoulder camera comparison from the same gallery, also dated 7 December 2026. Only about 9 percent of pixels differ, so the change is subtle: the view slides slightly right and up.*

The new zoom plugin finds its target by class and method name using the table of labelled functions from [my naming work on 6 December](/escape-from-butcher-bay/2026-12-06/). That's the first time the labelling effort paid off in a mod, which is satisfying after weeks of tedious naming.

## Plastic Front: from bare ground to a yard

Plastic Front went the other direction. Nothing about it is finished, and it isn't available to anyone yet, but 92 commits landed on Monday, most of them art. After [the first playable build](/armymen/2026-12-06/) left the board looking empty, the backyard now has a patchy lawn, a trench for the enemy path and eight props. The desk level has nine, including cereal boxes, a cookie and a brass lamp. [The project entry](/armymen/2026-12-07/) covers the rest.

![A dark green lawn with worn patches and a winding dirt trench running from lower left to upper right](armymen-backyard-lawn-ground-plate.png)

*The backyard level's ground picture as it stood on 7 December 2026. Props and soldiers get drawn over it; there's no gameplay in this frame.*

The bug that mattered more than any prop was a packaging one. A packed Godot game stores each resource under a renamed file, so the code that lists defenders and level cards saw nothing it recognised and a shipped copy came up empty. The fix strips that suffix, and a new check builds a pack, runs it from an empty folder and plays a full game. The [Godot export documentation](https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html) describes the pack formats; it doesn't mention the renamed files, so that detail comes from my own project notes.

Four earlier faults from an audit also went in. The view went deaf after the sim's 900-event cap, a last-life leak on the final wave counted as a win, and the bot server stayed silent on malformed requests instead of answering with an error. I haven't played a full game on the new levels and I didn't launch the packaged build myself, so how the scenery reads in motion is open. The scripted checks are all I've seen.

## The AI lab router: stop moving helpers mid-task

The least photogenic fix saved the most time. My lab router had moved a coding helper from one mini PC to the other halfway through a task, at 163,400 tokens of conversation. The second machine had never seen any of it, so it read everything again, and then all three helpers piled onto that one box. The router had keyed each conversation on the text of its first messages, and that text had changed. It now uses the client's own session identifier when there is one. [The entry](/aibenchmarksuite/2026-12-07/) has the rest, and the routing rules it builds on are in [the earlier two-box entry](/aibenchmarksuite/2026-12-04/).

Two smaller fixes rode along: the lab's probe no longer reports the everyday Qwen4 35B model as missing once a machine has three presets, and the curated config lists it under its real name. Each got a live self-test. What I haven't done is run a long agent job to see the helpers stay put. The cause is clear and the fix is reasoned, but I haven't watched it fail to recur.

## Where this leaves tomorrow

The pattern across all three is the same one I keep tripping over: the interesting failure lives where two environments disagree. The Deck's chip faults on a divide the Mac forgives, and a packed export sees file names the editor never shows. The router's idea of "the same conversation" differed from the client's. Each fix came from looking at the other side's version of events.

Tomorrow's list is blunt. I need to put a real hand-played session on the Deck, with saves and sound, before I say that port works. Plastic Front needs a full game played on both new levels, and the packaged build launched by me, not a script. And the router needs a long job to prove the 163,400-token reread is gone. Source coverage was patchy on Monday, too, since several MacBook checkouts couldn't be read, so this is an account of what I could see, not the whole fleet. For the previous day's story, see [Plastic Front and a talking coding agent](/plastic-front-toy-soldier-game-butcher-bay-voice/2026-12-06/).

## Sources

- [Godot documentation: Exporting projects](https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html), opened 8 December 2026, for pack file formats and export templates.
- My own 7 December project entries, linked above, for every measurement and test result in this story.
