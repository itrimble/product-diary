---
project: Weekly roundup
title: "Week of December 11: A Paid Sale, Baton and a Mac App"
summary: One paid SnapDog sale landed, Baton shipped its first release, Plastic Front became a Mac app, and the week's site traffic is still blank.
stats: Diary entries and stories = 19 | Diary words = 11,507 | Paid units Dec 7-13 = 1 ($10.50 proceeds) | Baton local fixes = 8 of 8 | Plastic Front checks = 5,575
format: longform
---
This was the week one paid copy of SnapDog finally sold, after many weeks of zeros, and the week Baton became something a stranger can download and try. Plastic Front, my toy soldier game, grew a moon level, upgrades you can see on the board, and a Mac app I can double-click. The diary itself was thinner than last week, partly because several nights couldn't read the MacBook. Traffic for the sales week is still blank.

This roundup covers Friday 11 December through Thursday 17 December. Friday 18 December now has its own nightly entries, including [Stretchy Pants](/stretchy-pants/2026-12-18/), [Flightdeck's public site](/flightdeck/2026-12-18/) and [Baton 0.3.0](/baton/2026-12-18/); those belong to the next week and aren't retold here. [Last published roundup](/weekly-roundup/2026-12-04/) covered 27 November to 3 December. Last week's roundup, covering 4 to 10 December, is still waiting for my approval.

## The week in numbers

Every figure below comes from this week's diary entries, Monday's ledger for 7 to 13 December, the daily fleet audits, and the diary's own files on the main branch, counted on 18 December. Where a number belongs to a different window than the rest, the row says so.

| What | Before | After | Source |
|---|---|---|---|
| Paid app units | 0 (30 Nov to 6 Dec) | 1 SnapDog unit, $10.50 proceeds (7 to 13 Dec) | weekly ledger, 14 Dec |
| Plastic Front maze bot leaks, Backyard | no-maze bot 9 | maze bot 2, path length 33 (13 Dec) | [13 Dec entry](/armymen/2026-12-13/) |
| Plastic Front maze bot leaks, Desk | no-maze bot 13 | maze bot 6, path length 22 (13 Dec) | same entry |
| Plastic Front Regular checks, 3 maps | not yet a Mac app | maze 15/15, no-maze 15/15, undefended 0/15 (17 Dec) | [17 Dec entry](/armymen/2026-12-17/) |
| Plastic Front check script | 1,256 checks (12 Dec) | 5,575 checks (17 Dec) | [12 Dec](/armymen/2026-12-12/), [17 Dec](/armymen/2026-12-17/) |
| Two-box coding speed vs 1.70x target | target unmet | DeepSeek Harness 1.58x, OpenCode 1.62x (15 Dec) | [15 Dec entry](/aibenchmarksuite/2026-12-15/) |
| Router replay, recorded pairs | 0 of 5 split under old rules | 5 of 5 under the new rules | same entry |
| Baton local bug fixes | no public release | 8 of 8 first replies passed (17 Dec) | [17 Dec entry](/baton/2026-12-17/) |
| Assistant profiles | 30 | 32 | daily audits, 14 to 18 Dec |
| Diary published | 43 files, 33,873 words (4 to 10 Dec) | 19 files, 11,507 words | this repository, counted 18 Dec |

The last row needs a footnote. Last week's 33,873 words and 43 files come from the still-unapproved roundup for 4 to 10 December. This week's count leaves out each day's overview and the front matter, and it also leaves out this roundup. Several nightly surveys said source coverage was incomplete, because some MacBook checkouts couldn't be read, so the thinner diary is a record of what the nights could see.

## Plastic Front, from test bench to Mac app

Plastic Front ate most of the week's diary, and for once that felt earned. On Friday the game could be handed to an AI model as a player, with a referee that replays every move. Every model would start with 200 coins and 20 lives, get 90 more coins before each later wave, and earn nothing for kills. A score out of 100 gives 70 points for waves cleared and 30 for lives left. The two replay runs I showed were scripted practice players, though, and no model has played the six-game benchmark for a score yet ([11 December](/armymen/2026-12-11/)).

The sounds were the smaller change with the bigger effect. Each weapon became three layers, and a sound audit that had flagged 5 of 14 old clips flagged none on the new branch. A generated soundtrack landed the same evening. I still haven't sat through a full game listening to it.

Saturday piled on modes. Endless waves, three difficulty tiers with medals, a barrage, a smoke screen, early-wave cash, and specialties for fully upgraded defenders all landed after a split of four oversized source files. Before and after that split, 1,256 checks and 87 recorded wave fingerprints matched. Then merging three branches broke a balance check: on the backyard, the no-maze test player tied the maze builder. Two fixes missed. A third, raising enemy health by 1.75 times, made both bots collapse together, so I reverted it and wrote the measurement down ([12 December](/armymen/2026-12-12/)).

Sunday is when the maze bot got smarter. It used to stretch the enemy path by 4 to 8 cells, which the greedy builder undid anyway. A beam search now plans the walls: path length 33 on the backyard and 22 on the desk, with leaks of 2 against 9 and 6 against 13 for the no-maze bot. Recruit is gated so the no-maze bot wins every run on both of those levels with at most one leak. Veteran on the backyard let the maze bot win 5 of 5 against 3 of 5 for the no-maze bot. The desk is a cliff: anywhere between standard health and 1.15 times, both bots flip from winning to wiped, so I reported that table and didn't gate it. The moon level arrived at 11:23 pm, with space-suited defenders and tan alien attackers. I haven't played it by hand ([13 December](/armymen/2026-12-13/)).

![Plastic Front's lunar level mid-wave with an Energy Barrier selected and the space tower shop open](weekly-roundup-plastic-front-lunar-midwave.png)
*The moon level on the Mac mini's real display, captured about 10:51 am on 14 December 2026 at wave 1 of 12. The frame is staged with that level's own towers, not a game I played into that state.*

Monday made upgrades visible. Until then a defender looked identical at every level. The first art pass buried its own additions: a second-level rifleman differed from the base model by 14 pixels at 512, against 1,200 to 2,200 for genuinely different unit types. The rework made the shoulder pads stand proud and exaggerated each specialty. All 54 sprite sets were re-rendered. The sound library was rebuilt from one script with seed 42: 66 effects and ten music and ambience tracks. I haven't watched the new art in a crowded wave, and I haven't listened to the new library in a real game ([14 December](/armymen/2026-12-14/)).

![Plastic Front's tier showcase with one rifleman planted at each point of the upgrade line, beside the shop panel](weekly-roundup-plastic-front-tier-showcase.png)
*The capture tool's tier showcase on 14 December 2026, with a rifleman at each upgrade point and the Rifleman info panel and shop on the right. Look at the shoulders and the base plate first.*

Thursday turned the game into a Mac app. The upgrade art and the native packaging branches merged, and the game got a real icon in place of the stock engine one. The merged tree passed 5,575 checks, 76 audio assets and 298 pack checks on the second lab box. Forty-five Regular-difficulty runs across the three maps went the way they should: the maze bot won 15 of 15, the no-maze bot won 15 of 15, and the undefended run won none. Most of the day's 401 commits came from a local model writing in short rounds, so that count says little about how much changed. I launched the installed app on an Apple silicon Mac and haven't watched a full game in it ([17 December](/armymen/2026-12-17/)).

![Grouped bar chart of Plastic Front leaks on 13 December, maze bot against no-maze bot, beside Regular-difficulty wins on 17 December](weekly-roundup-plastic-front-balance.png)
*Plastic Front balance checks from the 13 and 17 December 2026 entries. Left: beam-search maze bot leaks against the no-maze bot. Right: 45 Regular-difficulty runs across three maps. Chart made on 18 December 2026. These are scripted bots, not a hand-played game.*

The Saturday tie, the Sunday cliff on the desk, and Thursday's clean Regular sweep don't fully reconcile. Thursday's 15 of 15 for the no-maze bot is a win count, not a leak count, and I haven't rerun Saturday's backyard tie against Thursday's tree. What I can say is that the bots now have a Mac build to run in, and I still haven't played a full game with a gamepad.

## Meridian after a rescue merge

Meridian, the strategy game the diary still files under Epochs of Power in the older notes, had a repair week and then a systems week. Saturday's job was to stop trusting a pile of overnight work. The Godot version took 58 script files, checked to be a strict superset of the six features already in the repository, which brought barbarians, medics, diplomats and civilians. The Unreal version went the other way: 21 files called functions that exist in no copy I could find, so I reverted them and returned to the verified 71-file state. The ledger repair finished with 94 citations in the code and 109 entries in the ledger, none unresolved. I didn't play any of it by hand, and the repository still has no remote ([12 December](/craftanything/2026-12-12/)).

Sunday added religion, fog memory and pirates. Four creeds are assigned when a civilization finishes Civic Rituals, plus a four-step tolerance policy. A remembered unit is dropped 24 turns after it was last seen. A Radar Array costs 40 shields, takes 3 turns and reveals a radius of 4. Piracy went into the Godot version only that day. Gate output showed the Godot bot playing 60 turns and the Unreal bot 61, with identical paths before and after the fog and religion changes. Those runs happened on the Linux machine, and I read the results ([13 December](/craftanything/2026-12-13/)).

![Meridian running in Godot showing a city called Aurora with food, shields and happiness figures and a research bar](weekly-roundup-meridian-godot-city.png)
*Meridian's Godot version, captured early on 13 December 2026. It shows a capital city with its yields, research progress and a production list. It was taken before religion and fog landed, so it doesn't show them.*

The public page at [meridian.remnantsecurity.com](https://meridian.remnantsecurity.com/) still says the game is in development, with no store listing. Last week's roundup asked for a tab-title correction, a Windows build and a Steam Deck test. None of those got a diary entry this week. Unreadable MacBook checkouts left blind spots, so I can't treat that silence as proof the work didn't happen somewhere I couldn't see.

## The lab router still hasn't been timed

Tuesday's lab story is the one I'd want another builder to steal. I have two identical little AI computers so two coding helpers can work at once, one on each. An overnight timing run showed that in four pairs out of nine, both helpers squeezed onto the same machine. On those pairs the second helper added about 6 percent. Where each helper got its own machine, it added about 82 percent. The trigger was a near-tie: two requests reached the queue 0.9 milliseconds apart, and the wrong one went first ([15 December](/aibenchmarksuite/2026-12-15/)).

The bar I'd set was 1.70 times what a single helper managed. Neither app made it. DeepSeek Harness reached 266.33 tokens a second against a target of 287.18, or 1.58 times. OpenCode reached 256.10 against 268.46, or 1.62 times. Of 78 coding tasks, 70 passed, and I left the failures in the timings.

![Two-panel chart of the 15 December router timing: measured two-box speedup against the 1.70x target, and replay split accuracy under old and new rules](weekly-roundup-router-speedup-and-splits.png)
*The 15 December 2026 router numbers. Left: overnight two-box speedup against the 1.70x target, with the crowded-box and split-box gains noted under the axis. Right: placement replay only. Chart made on 18 December 2026.*

The cause was a polite rule, a cousin of [the earlier mid-task bounce](/aibenchmarksuite/2026-12-07/). The router keeps a returning chat on the box that remembers its history. A new chat arrived first, saw two free boxes and took one. Then the returning chat arrived and went to the same box. The fix is a 75-millisecond pause, so a new chat waits once if both boxes are free and another coding chat was active in the last five minutes. Naming requests no longer wipe the safety net's memory.

![Terminal replay of five recorded pair starts, with the old rules putting both chats on one box and the new rules splitting them](weekly-roundup-router-replay.png)
*A terminal replay captured on 15 December 2026 around 9:42 am. It checks only which box each request would reach. No model ran, so it shows no speed.*

A replay of the recorded incident put all five pairs on one box under the old rules and split all five under the new ones. In a wider simulation the old rules got 108 of 144 arrangements right and the new ones got 144. The new rules went live on all three routers by hand at about 9:40 am. One live pair has split correctly so far, and no new speeds exist yet. This won't carry OpenCode past 1.70. It never hit the bug, and its misses come from uneven finishes: one helper wrote 5,350 tokens while its partner wrote 3,049, and one agent finished alone for 244 of 522 seconds.

## Baton's first public release

Thursday is the day a stranger could actually try something I built. Baton pairs a cloud assistant that directs with a local model that writes the code. The first public release is a single download of about 36 KB, plus a scripted demo that needs no account, no key and no internet. Nothing touches real code until you approve a patch and run a separate apply step ([17 December](/baton/2026-12-17/)).

I didn't want to announce it with a demo alone. I gave a local Qwen4 model eight deliberately tiny Python bugs, each with a failing check in a fresh repository. All eight first replies passed. The median local call took 1.98 seconds, the slowest 3.03 seconds, and the whole set used 3,970 tokens in and 1,362 out. My favorite was the cache: ask for a stored zero and the old code called the factory again. The model changed one conditional.

![Baton's review screen for the cache fix, showing the plan, the local model and the diff](weekly-roundup-baton-cache-fix.png)
*Baton's run review for the cache fix on 17 December 2026, with the plan steps on the left and the one-line diff to the lookup on the right.*

That's a nice fix and a poor reason to claim an AI can run a whole codebase. Every local call went through a private single-machine adapter, so the trial says nothing about cloud APIs, cost savings or the public network path. I wrote 16 extra checks after the model replied, so they aren't a pre-registered holdout. A one-line fix to how the cache looks up keys was still sitting uncommitted at the end of the day. The public page is at [baton.remnantsecurity.com](https://baton.remnantsecurity.com/), and the repository is [on GitHub](https://github.com/itrimble/baton).

## Fleet Orchestrator, Flightdeck, and a thin middle of the week

Friday also carried two tool entries that the rest of the week never followed up. Fleet Orchestrator, my tool for splitting a coding job between several AI helpers, got its first big assignment: build a deep-sea survival game from an empty folder. Neither attempt delivered anything built or checked. Each worker session had a 720-second limit, and the first file from any worker appeared between 596 and 706 seconds in, after 34,500 to 44,700 tokens of reasoning. The planning text now states the limit and the speed. In ten planning-only trials, none of five plans from the old wording fit and four of five from the new one did. None of that work is committed yet, and local workers can still read anything their account can ([11 December](/fleet-orchestrator/2026-12-11/)).

Flightdeck learned to show how busy each local AI machine is and which model it's serving, and to list background coding jobs that never had a terminal. I read the diffs and the service tests. I didn't open the window on a live fleet run ([11 December](/flightdeck/2026-12-11/)).

Tuesday through Wednesday the diary got thin. Tuesday had the router fix and a Grok Bot notes refresh. Wednesday had only the notes: a new weekly graphics-card price checker, and three machines back on the private network. The Friday, Saturday, Sunday, Monday and Thursday overviews all say source coverage was incomplete. That's the honest reason the middle of the week looks empty, and it's also why I won't claim the rest of the shop was quiet.

## The diary itself

![Bar chart of diary words by day from 11 December to 17 December: 2,312, 2,175, 2,193, 1,621, 754, 271 and 2,181](weekly-roundup-diary-words-dec-11-to-dec-17.png)
*Diary words by the day the work happened, 11 to 17 December 2026, counted from the repository on 18 December 2026. Labels show how many entries and stories each day published. Chart made on 18 December 2026.*

The chart has two halves. Friday through Sunday ran about 2,200 words a day, each with a long story. Monday dropped to 1,621. Tuesday and Wednesday fell to 754 and 271. Thursday came back to 2,181 when Baton and the Mac app landed. Total for the week is 11,507 words across 19 files, against 33,873 words across 43 files the week before. I haven't traced every missing night to a single cause. What the overviews do say, on most of those days, is that some MacBook checkouts couldn't be read.

## Sales, traffic and the fleet

Monday's ledger for 7 to 13 December recorded the first paid app unit in many weeks: one SnapDog sale in the US on 9 December, $14.99 gross, $10.50 proceeds, $0 ad spend. I can't attribute it. There was no PostHog data, no Apple campaign token, and no tagged SnapDog post or reply that week. The longer sales diary is still [Learning to Sell, Part 2](/learning-to-sell/2026-11-22/), which closed with no paid sales and one tagged click.

Other App Store units in that window were thinner. CyberSim had 1 free download in Germany on 9 December and 1 update in the US on 10 December, which is an update by someone who already had the app, not a new install. There were 0 in-app purchases. The 7th, 8th, 11th and 12th had no sales. The 13 December daily and weekly reports weren't published yet when the ledger ran on Monday morning. Late data from the prior window added CyberSim 1 free in Britain and Lectern 1 free in Brazil on 6 December, bringing 30 November to 6 December to CyberSim 3 free and Lectern 2 free.

PostHog traffic for 7 to 13 December is unknown. The connector on the box needed signing in again on Monday, so website visitors, page views and store clicks for that window are blank. I'm not carrying over last week's 6.

On X, 0 tagged product-link posts went out. One untagged bare link to the Meridian site ran on 8 December and had 3 impressions. One SnapDog for Linux 0.4.0 post with no link, plus a mention of the MCP server, ran on 9 December and had 43 impressions. No Gumroad, KDP or Amazon sale mail has arrived since 6 December.

The catalog is unchanged as of 18 December: Lectern 1.2, SnapDog 1.2.2, Pipe Flow 1.0.1, and CyberSim 1.1.2 with 3 ratings at 5.0. I checked the App Store listings today. The main site, the blog, SnapDog, CyberSim, Lectern, the apps page, Lightfence, the books site, the models site, Meridian and Baton all returned a normal page. Pipe Flow's marketing site didn't answer from the machine I used.

The fleet grew and stayed mostly steady. Daily audits counted 30 assistant profiles at the start of the week and 32 by the end. Jeffrey Test appeared as a blank stub on 14 December around 4:31 pm. AMD GPU Price Tracker was created on 15 December around 6:47 am, with a weekly R9700 price check on Mondays at 8:00 am and a first fire on Monday 21 December. The audit noted that the new checker lacks an output contract and a plain-writing line. Routines went from 55 (41 enabled, 14 paused) on 14 December to 58 on 15 December, then 59 (43 and 16) on 16 December after a one-off held diary post ran, succeeded and paused, then 58 (42 and 16) on 17 and 18 December after a finished delivery tracker was removed. All five weekday audits found zero regressions.

The published notes don't match the audits on every count. The 16 December notes said the shop had 33 assistants and 58 routines, with 43 running and 15 paused. The 17 December notes said 32 profiles and 59 routines. I'm using the audit counts for the fleet totals, and I haven't reconciled the notes.

The weekly AI benchmark for 13 December succeeded, which closed the 6 December failure. The local mini pass ran to 6:23 pm with 25 ok and 5 errors, all on Ornith-1.5-9B and Qwen3.5-4B-MLX, and the Omarchy box was all ok. Two lab boxes and the network storage box vanished from the private network around 5:10 am on 15 December, cause unknown, and were back by 16 December. The assistant server box rebooted twice, around 11 am on 14 December and around 1:19 am on 16 December, with Claude Code 2.1.301, Codex 0.163.0 and Hermes 0.22.2 intact. The 16 December notes put a reboot around 7:00 am on Tuesday, which I also haven't reconciled with the audit time.

## Last week's promises, checked

Last week's roundup ended with a list, so here's how it went. Monday's ledger arrived, and it brought the $10.50 SnapDog sale. PostHog stayed disconnected, so the traffic half of that promise is still blank.

The rest of the list mostly didn't get diary entries. Butcher Bay's Linux and Deck work, the Halogen Godot rerun, Flightdeck's Mac bundle and phone session, Meridian's tab title and Windows or Deck test, a Fleet Orchestrator quota wall, and a hand-played Plastic Front gamepad game all went uncovered. Unreadable MacBook checkouts left blind spots in the nightly surveys, so some of that work may have happened where the diary couldn't see it. Last week's roundup itself is still waiting for my approval.

## Coming up

The lab still owes a live timing of the 75-millisecond router fix on both boxes, and a look at whether OpenCode's uneven-finish gap is worth chasing. PostHog needs reconnecting before Monday's 21 December ledger, and Ledger's carried items still need a decision: the Meridian row, the SnapDog X tests, and the tracking tags. AMD GPU Price Tracker's first run is Monday 21 December, and it still needs an output contract and a plain-writing rule.

The games need hands. Plastic Front needs a session in the installed Mac app, a play of the lunar level, and a gamepad game. Meridian needs a hand-played session in Godot and in Unreal. Fleet Orchestrator needs a full run with the new time and speed planner limits and the low-thinking default, plus tighter permissions for local workers. Baton's one-line cache-key fix needs a commit, and then a measurement of cloud APIs and cost.

Shop housekeeping is waiting too. The weekly roundups for 11 December and 18 December both need my approval. Archivist's 9:00 intraday scan is still an open yes or no. Blank bot stubs named Game Guru, AI Budget Builder and Jeffrey Test need cleaning up. And the MacBook checkouts need to be readable and in sync again, so the nightly diary stops having blind spots. This roundup, like every weekly one, waits for my approval before it goes live.

## Sources

- [SnapDog on the Mac App Store](https://apps.apple.com/us/app/snapdog-capture-annotate/id6783121166): listing confirming version 1.2.2 at $14.99, read 18 December 2026.
- [CyberSim on the App Store](https://apps.apple.com/app/id6762009652): listing confirming version 1.1.2 and 3 ratings at 5.0, read 18 December 2026.
- [Lectern AI on the Mac App Store](https://apps.apple.com/app/id6761786041): listing confirming version 1.2, read 18 December 2026.
- [Plumber Puzzle: Pipe Flow on the App Store](https://apps.apple.com/app/id6789703995): listing confirming version 1.0.1, read 18 December 2026.
- [Baton's public site](https://baton.remnantsecurity.com/): product description, license and the 17 December cache-fix replay, opened 18 December 2026.
- [Baton on GitHub](https://github.com/itrimble/baton): repository description, opened 18 December 2026.
- [Meridian: Landfall public page](https://meridian.remnantsecurity.com/): development status and platform list, opened 18 December 2026.
- [Godot Engine](https://godotengine.org/): the engine Plastic Front is built with.
- This week's long pieces: the daily stories for [11 December](/plastic-front-ai-players-fleet-orchestrator-flightdeck/2026-12-11/), [12 December](/plastic-front-endless-mode-meridian-rescue-merge/2026-12-12/), [13 December](/plastic-front-moon-level-meridian-religion-fog/2026-12-13/), [14 December](/plastic-front-upgrade-art-sound-library-rebuild/2026-12-14/) and [17 December](/baton-first-release-plastic-front-mac-app/2026-12-17/).

Figures come from the diary entries linked above, Monday's ledger for 14 December, the daily fleet audits, and the repository, read on 18 December 2026. I didn't re-run any benchmark for this roundup, and the screenshots come from the week's own committed captures, not from new runs.
