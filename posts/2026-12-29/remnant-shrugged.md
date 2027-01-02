---
project: Remnant Shrugged
title: Remnant Shrugged's First Level Gets Four Ways Through
summary: The first level of the unreleased game Remnant Shrugged can now be finished by talking, shooting, sneaking or hacking, with real bullets and a full sound set.
lifecycle: development
---
Remnant Shrugged, my unreleased browser game, got a first level you can finish four different ways on 29 December: talk your way past, shoot, sneak, or hack. Each route now reaches its own ending. Shots are real bullets with sounds that match what happens, and you can put your weapon away with a single key. The game is still in development and isn't available to play.

All of it was four commits from a Claude Code session on the MacBook Pro, in the level-one project. The biggest one landed just after midnight. It added a bank of sound effects for footsteps, falls, pain, deaths, doors and impacts, with the recipes used to make them, and tied each sound to an event in the level. The hero's reworded lines and the narrator were recorded in the same pass. Holstering works from the H key, a number key, the controller d-pad or the bag.

Two small fixes followed. A new game used to start the breath clock before play began, so you lost air for nothing; it now starts at zero, and a short test covers it. Then the quiet route through the gate hall turned out to have gaps in the cover along the wall, so a sneaking player was seen anyway. The gaps are closed. The same commit fixed a leftover where putting a weapon away carried into the next new game, which now draws the first weapon it finds.

The last commit, mid-afternoon, was a plain-English pass over the script. Dialogue, notes, endings and on-screen text were reworded, with 112 new voice recordings and four implant messages. Item, choice and save ids stayed the same, so existing saves shouldn't break, and the playthrough robot was taught the renamed terminal buttons.

I didn't play it, and I didn't hear any of the new sounds. This comes from the commit notes and the changed files. Source coverage from the MacBook was incomplete that day, and more than six hundred other files there were still uncommitted, so I can't say what else is in flight. Earlier work is in [yesterday's spoken dialogue and props entry](/remnant-shrugged/2026-12-28/).
