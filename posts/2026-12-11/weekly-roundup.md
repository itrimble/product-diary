---
project: Weekly roundup
title: "Week of December 4: A Fake 60, a Real 60 and a Toy Soldier Game"
summary: Butcher Bay's smooth frame rate on Linux turned out to be one picture repeated, then a Steam Deck held 60 for real, a home AI built a toy soldier game in an afternoon, and nothing sold.
stats: Diary entries and stories = 43 | Diary words = 33,873 | Site page views Nov 30-Dec 6 = 6 | Paid units Nov 30-Dec 6 = 0 | Butcher Bay on a Steam Deck = 60 fps
format: longform
---
This was the week a frame rate I'd been proud of turned out to be one picture shown over and over, and the week the same game, Escape from Butcher Bay, later held 60 real frames a second on a Steam Deck. Between those two days I watched a language model running on two small computers in my house build a playable toy soldier game in an afternoon, gave my coding assistants a voice, and started three tools that reach my phone, my Mac's menu bar and my Linux desktop, none of which I can yet say works for daily use. My strategy game got a public name and a web page. Nothing sold.

This roundup covers Friday 4 December through Thursday 10 December. The entry for Friday 11 December isn't written yet, so it isn't here, and the nightly run will write it after midnight. [Last week's roundup](/weekly-roundup/2026-12-04/) covered 27 November to 3 December.

## The week in numbers

Every figure below comes from this week's diary entries, my growth assistant's Monday ledger, the daily fleet audits, and the diary's own files on the main branch, counted on 11 December. Where a number belongs to a different window than the rest, the row says so.

| What | Before | After | Source |
|---|---|---|---|
| Butcher Bay on Linux, opening level, new frames a second | about 50 claimed on 3 Dec (different scene and renderer) | 1.77 measured on 4 Dec, the number I trust | [4 Dec story](/butcher-bay-linux-crash-ai-lab-two-boxes/2026-12-04/) |
| Butcher Bay on a Steam Deck, first level | 1 to 3 frames a second, first Deck build (1 Dec) | 59.8 to 60.05 over a 120 second test run (7 Dec) | [7 Dec entry](/escape-from-butcher-bay/2026-12-07/) |
| Butcher Bay, named functions out of 2,871 seen running | 362 (4 Dec) | 694 (6 Dec) | [4 Dec](/escape-from-butcher-bay/2026-12-04/), [6 Dec](/escape-from-butcher-bay/2026-12-06/) |
| Butcher Bay, classes fully solved out of 230 | 4 (4 Dec) | 85 (6 Dec) | same entries |
| Halogen engine on three coding tasks, median task time | 16.8 min, old engine | 16.3 min, 3 of 3 passed (7 Dec) | [9 Dec entry](/aibenchmarksuite/2026-12-09/) |
| Lab helper's conversation reread after a mid-task move | 163,400 tokens (7 Dec) | fixed by keying on the session id, not rerun | [7 Dec entry](/aibenchmarksuite/2026-12-07/) |
| Plastic Front scripted simulation checks | 81 (6 Dec) | 1,096 (10 Dec) | [6 Dec](/armymen/2026-12-06/), [10 Dec](/armymen/2026-12-10/) |
| Spoken summaries from my coding agents | none | 109 in the first 18 hours (6 Dec) | [6 Dec article](/coding-agents-local-voice/2026-12-06/) |
| Blog regression tests | 49 | 68 (5 Dec) | [5 Dec entry](/session-scribe/2026-12-05/) |
| Site page views, a week | 5 (27 Nov to 3 Dec) | 6 (30 Nov to 6 Dec, overlapping window) | PostHog via the weekly ledger |
| Paid app units | 0 (23 to 29 Nov) | 0 (30 Nov to 6 Dec) | weekly ledger, 7 Dec |
| Diary published | 44 files, 24,170 words (27 Nov to 3 Dec) | 43 files, 33,873 words | this repository, counted 11 Dec |

The "before" for the Linux frame rate needs a footnote, because it's the week's best story and I'd rather tell it straight. The 50 came from my [3 December entry](/escape-from-butcher-bay/2026-12-03/). It was real new frames, but from a different scene on an older renderer, so it never compared to the number that replaced it.

## Butcher Bay: the fake 60, the real 60

Friday's long piece is the one to read if you read one. My Linux build of Escape from Butcher Bay crashed every time the first level loaded, and on the older renderer, where I could get into the level, the window kept flipping at 60 a second. The game's own log prints two numbers every ten seconds, how often the display flipped and how often the picture changed, and on that path the second number read zero in all nine samples. The window was a flat brown rectangle redrawn 60 times a second. [The crash write-up](/butcher-bay-linux-crash-fixed-fake-60-fps/2026-12-04/) has the screenshot of it.

Two mistakes of mine caused the crash. One was a buffer too small for a depth export, which wrote 1,228,800 bytes into a space holding 926,720. The other was a leftover setting that made a later upload read its rows with the wrong spacing. A 70-line test program reproduced the second one without the game, which cleared the graphics driver I'd suspected for two days. After both fixes the build ran 170 seconds with no crash, at 1.77 new frames a second. That's slow, but every frame is new, and I'd rather have an honest 1.77 than a fake 60.

The next numbers move fast, and they come from different places, so here they are with their hardware attached.

![Bar chart of Butcher Bay new frames a second on Linux as each daily entry measured it: 1.77 on 4 December, 6.0 on 5 December, about 60 on a Steam Deck on 7 December, and 21 to 32 per level on a Ryzen AI Max+ 395 box on 9 December](weekly-roundup-butcher-bay-linux-frame-rates.png)
*New frames a second for the Linux and Steam Deck builds of Escape from Butcher Bay, as the 4, 5, 7 and 9 December 2026 diary entries recorded them. The machines, builds and scenes differ, so this isn't a benchmark. Chart made on 11 December 2026.*

The first two bars look like the same scene on the same desktop one day apart, and the entries don't reconcile them. The 4 December run was in the tutorial level at 1.77; the 5 December profile of the opening corridor read 6.0, close to an earlier 7.5. I haven't tried to explain the gap, and I'm not going to guess in public. What the 5 December profile did show is that one thread spent 87 percent of a processor core transforming vertices on the CPU, with not one batch using the graphics card's vertex path. That's the wall the entry names next.

On Monday the port ran the first level for two minutes on a real Steam Deck and sat between 59.8 and 60.05 frames a second with the picture filling the whole 1280 by 800 screen. [The 7 December entry](/escape-from-butcher-bay/2026-12-07/) names two problems that had been hiding behind each other. A setting that keeps depth information on the graphics card was switched on only for Apple machines, so every Linux draw call took the slow path; turning it on everywhere put all 14,849,389 draws on the card. And a worker thread racing a level load handed a division a zero. The Mac's chip quietly returns 0 for that, which is why I never saw it on my own machine. The Deck's chip raises a fault and kills the process, which explains why the same level loaded sometimes and died others.

![A guard in a blue uniform aims a rifle at the camera in a prison yard on a Steam Deck, with the subtitle You don't move until I say so](weekly-roundup-butcher-bay-steam-deck-1280x800.jpg)
*A frame from the 120 second Steam Deck run on 7 December 2026, at 1280 by 800, from the project's own captures. The picture runs edge to edge. This was a test run, not a long hand-played session.*

The caveats are the same ones the entry makes. The race is random, and nothing says the new guard fired during the Deck run. Saves, sound (my notes record a separate sound crash) and a long hand-played session are all untested. I'd call the Deck result promising, not done.

Wednesday's Linux run was a different machine entirely, a Ryzen AI Max+ 395 box running Omarchy, and it did something new: it used the game's level select to warp into four levels, about a minute each, out of the game's 39. Frame rates right after each warp ranged from about 21 to 32 new frames a second, from one to three samples per level, which isn't enough to call a benchmark.

![A Butcher Bay hangar door on Linux, a grey corridor with a large yellow and black door and a square dark patch in the middle of it, with the word Saving in the corner](weekly-roundup-butcher-bay-linux-hangar-door.jpg)
*A hangar door on the Linux box, captured 9 December 2026, from the project's blog assets. The dark square in the middle of the door is the flaw I flagged: the previous night's Mac sweep didn't show it.*

[The 9 December story](/butcher-bay-linux-halogen-tests-flightdeck-phone/2026-12-09/) lists what that run can't say. Nobody played it; a script pushed the stick. The picture fills only the left two-thirds of the window. And the Mac sweep had a widescreen plugin loaded while this run didn't, so the dark door panel isn't yet a fair comparison. Every log opens with zero mods loaded, so the run says nothing about the mod loader I'd split the night before.

The slow work underneath all of this is naming. The game shipped with every function name stripped, so I recover class tables from the retail disc image, line each method slot up against profiler captures, and name a function only where the slot, the body and the declaration agree.

![Two bar charts: class entries labelled rose from 17.2 percent on 4 December to 69.2 on 5 December and 85.8 on 6 December, while fully solved classes went from 4 to 12 to 85 of 230](weekly-roundup-butcher-bay-naming-progress.png)
*Progress on naming Butcher Bay's stripped code, from the 4 and 6 December 2026 entries. The 5 December figures are the 6 December entry's "day before" numbers. The total of entries moved from 11,927 to 11,629 to 11,580 along the way, so the percentages aren't like for like. Chart made on 11 December 2026.*

The 6 December entry is candid about that: I can't tell how much of the jump is progress and how much is the denominator being corrected. The measure that moved least is the one that counts for debugging. Named functions among the 2,871 I've seen running went from 362 to 694, and 145 classes are now listed as unsolvable, each with a reason. None of it changes what a player sees, and I haven't built or played the game against any of these names.

Saturday brought something a player would see. The Mac port now draws a strict 16:10 camera without stretching its interface; [the entry](/wider-cell-block/2026-12-05/) is a good account of three wrong attempts first. I raised the aspect value, which zoomed the scene and dragged the interface along. I scaled a matrix row, which yawed the view. I changed an address that looked like a field of view and moved a copy nobody reads. The fix went at the last function to write the camera before the renderer reads it, and corrected the 2D layer so the two stretches cancel.

<figure class="compare" data-before-label="4:3 (5 Dec)" data-after-label="16:10 (5 Dec)">
  <img src="weekly-roundup-butcher-bay-4x3-before.png" alt="Escape from Butcher Bay at the start of the prison walkway in the original 4:3 shape, with black bars on both sides and Johns at the lower left">
  <img src="weekly-roundup-butcher-bay-16x10-after.png" alt="The same moment with the strict 16:10 camera, showing more of the walkway fencing at both edges while the Johns caption and Help prompt stay in place">
  <figcaption>The same boot at the same checkpoint, 4:3 original against the 16:10 camera, captured 5 December 2026 on the Mac build and taken from the project's blog assets. Drag to compare. The outer edges of the wide frame still look smeared to me.</figcaption>
</figure>

The comparison is one Mac with the Metal backend. The interface correction is wired into the Metal path only; the Linux desktop path still needs it. The entry puts the full-frame difference at 17.35 percent, with the central 4:3 window changing 5.58 percent, mostly from resampling the interface, and the new side bands carrying the rest.

## The lab: a new engine, a referee and a router fix

My two lab computers got a lot of plumbing this week, and the honest summary is that nearly all of it is a claim about a tool, not a result from using it.

On Friday the lab's router started sending each new conversation to whichever of the two mini PCs had fewer requests in flight, with the same Halogen model loaded on both. The dashboard screenshot is the only check I made of the routing; I didn't measure whether jobs finish sooner. On 6 December the lab learned to run teams of coding agents across both boxes and build a gallery of what they made. In the evening I audited a new model, Qwen4 35B, and pinned a specific Halogen build, 0.22.2.

The part with numbers came on Monday. On Sunday evening I'd switched the engine that serves my everyday model on speed alone, which broke a rule I'd set that afternoon. Monday's job was to make it sit the same three coding tasks the old engine had aced: a browser arcade shooter, a small music player and a Godot game in C++. It passed all three, 10 out of 10 on the automatic checks each time. Those checks ask whether the files exist, whether it builds, whether it loads cleanly and whether it ever calls out to the internet. Nobody has judged the games by hand.

![Four small bar charts comparing the old engine and Halogen: median task time 16.8 against 16.3 minutes, writing speed 82.7 against 87.4 tokens a second, Godot task requests 85 against 151, Godot task time 16.8 against 25.2 minutes](weekly-roundup-halogen-vs-old-engine.png)
*Halogen 0.22.2 against the old engine on the three coding tasks, run on 7 December 2026 and reported in the 9 December entry. One run per task per engine, and two tasks shared one box. Chart made on 11 December 2026.*

The first two panels are mild good news. The last two are the reason I'm not calling it a win. Halogen wrote fastest on the Godot task and still needed 151 requests against 85, and 25.2 minutes against 16.8. Either that's the engine or it's one wandering attempt, and a second run would tell me which. I don't have one yet. The same evening I merged seven fixes to the lab's job queue; Monday exercised only two of them, and the cap of two jobs per box was sized on the old engine's numbers.

Also Monday, I found a router bug that was costing real time. A coding helper got moved from one box to the other halfway through a task, at 163,400 tokens of conversation. The second box had never seen any of it and read the whole thing again, and then all three helpers piled onto that one machine. The router had keyed each conversation on the text of its first messages, and that text had changed. It now uses the client's own session identifier. I haven't run a long job to watch the reread fail to recur ([7 December](/aibenchmarksuite/2026-12-07/)).

Saturday's other new piece is AI Router, a referee that decides whether a coding job goes to my local boxes, Claude Code or Codex. It picks the cheapest place that can do the job, sends risky work such as payments or signing to the strongest lane, never lets a lane review its own code, and stays off a box that's running a benchmark.

![Terminal output of the AI Router self-test: 59 tests run and passing, then a three-by-three table in which all 26 labelled tasks sit on the diagonal, and unambiguous accuracy 21 of 21](weekly-roundup-ai-router-self-test.png)
*The AI Router self-test on my MacBook Pro, captured 5 December 2026: 59 tests pass and every labelled task lands in the lane I expected.*

I wouldn't read that 100 percent as proof. The 26 labelled tasks were written alongside the policy by the same session, so the score shows the code does what the table says, not that the table matches how I work. It has also never handed a real job to an assistant. [The 5 December entry](/ai-router/2026-12-05/) says that plainly, along with one fix I liked: when the health report fails to arrive, the router now picks no box instead of assuming both are idle, because a failed poll once would have sent work to a machine running a benchmark.

## Plastic Front: a toy soldier game from a home model

On the afternoon of 6 December I put a toy soldier tower defense game called Plastic Front on my screen for the first time, and a language model running on my two lab computers wrote most of it. You place green plastic army men and watch tan ones march down a dirt path. The work ran from 2:55 pm to about 5:20 pm, 26 commits that day. By 3:17 the simulation's tests passed, including 10,000 random attempts to wall off the path completely, which a tower defense game has to refuse. A small server lets another model play, which makes the game a benchmark as well as a toy ([6 December story](/plastic-front-toy-soldier-game-butcher-bay-voice/2026-12-06/)).

Most of the commits were the model fixing itself. Defenders counted as solid when placed, but the pathfinder walked through them. A helicopter's rotor floated off its mast and crashed the game on death. An art review sent the whole roster back for new poses. Those are bugs a person would write too, found and fixed inside the same afternoon.

On Monday, 92 commits landed, mostly art: a patchy lawn, a trench for the enemy path, eight backyard props, nine desk props, and a packaging bug where a shipped build came up empty because packed Godot files get renamed. Wednesday brought rebuilt props and a lock so two picture-rendering jobs can't fight over one machine. On Thursday every menu and the whole board gained keyboard and gamepad control, with a settings screen and a test that fails if any control overlaps another. The scripted gate now reports 1,096 simulation checks, 84 bot-client checks and 44 checks on the exported pack, up from 81 simulation checks on 6 December.

![The desk level of Plastic Front at wave 1 of 12: a winding tan path across a brown desktop with five tan soldiers at the entrance and a row of seven defender cards along the bottom](weekly-roundup-plastic-front-desk-level-wave-1.jpg)
*Plastic Front's desk level at wave 1 of 12, from the project's capture gallery committed on 6 December 2026. It predates Monday's scenery and Thursday's controls, so it shows the bare board, not the current game.*

The limits matter here. I haven't played a full game myself, so the balance numbers come from scripted bots. I haven't launched the packaged build by hand or looked at the settings screen on a monitor. The newest picture I have is from 6 December, and the diary's Thursday story says so rather than passing it off as Thursday's work. Nobody else can play it yet.

## Voice, labels and a pile of tools

My coding assistants now talk to me when they finish. Each one says which project it worked on, what it did and whether it needs me, in a voice that runs on my own machines. In its first 18 hours it spoke 109 times, but only after I worked out why the assistant I use most hadn't said a word; six of nine agents have spoken so far. An automated reviewer also found four holes in the relay that carries speech from the lab to my Mac, one after each fix, and I closed all of them. I've seen no sign anyone used any of it, and it would have needed a hostile program already running on my own lab box ([6 December](/coding-agents-local-voice/2026-12-06/)).

On Friday I built filelabel, a small tool that has an AI model on my MacBook look at each loose file and pin a note to it: what it is, which project, and whether it looks safe to delete. It never renames or moves anything. It labelled 181 of my files in about 14 minutes, and its delete advice is useful and sometimes plainly wrong; in my demo it marked a build log "keep" even though my prompt calls logs disposable ([4 December](/filelabel-local-ai-file-labels/2026-12-04/)). By 6 December it watched my folders in the background and skipped files it had already read: a rerun that fingerprinted 111 files now touched 2 in 0.08 seconds ([6 December](/filelabel/2026-12-06/)).

Flightdeck, the tool I use to watch every coding assistant session on every computer, had three days. Tuesday's commits added a Mac menu bar item, and the commit message says it has never been built on a Mac. Wednesday added a phone web page, reachable only from my own devices through a private network, and Thursday fixed ghost sessions that a terminal app was being counted twice for. I've loaded the phone page on a phone. I haven't worked a real session through it, and when I tried the menu bar item on the MacBook it crashed ([8 December](/flightdeck/2026-12-08/), [9 December](/flightdeck/2026-12-09/), [10 December](/flightdeck/2026-12-10/)).

StatBar, my Mac menu bar monitor, grew a Linux version in one commit of 1,767 lines, with front ends for Omarchy, KDE Plasma 6 and GNOME Shell. I ran it live on Omarchy, in a headless GNOME Shell and in a Plasma widget viewer. A full Plasma session didn't happen ([8 December](/statbar/2026-12-08/)). Build Fleet, which spreads my compiling jobs across my computers, got a fleet dashboard and the two lab boxes as Linux workers; I've read those commits and haven't watched the dashboard run ([9 December](/build-orchestration/2026-12-09/)). And Fleet Orchestrator appeared in the diary for the first time on Thursday, with 17 commits and a feature I wanted: if every assistant hits its usage limit, the run saves its place and exits with a status that says "wait", then resumes after a top-up. I read its README and commits; I didn't run a live job ([10 December](/fleet-orchestrator/2026-12-10/)).

Two smaller Friday items: Eternal Darkness got a software graphics fallback for my Windows virtual machine, which has no real graphics card, and I couldn't test it because the disk holding the machine refused access ([4 December](/eternal-darkness/2026-12-04/)). DeepSeek Harness stopped needing its model list kept by hand and now asks the lab's live catalogs ([4 December](/deepseek-harness/2026-12-04/)).

## Meridian: Landfall gets a front door

The turn-based strategy game I'd been calling Epochs of Power in these notes became Meridian: Landfall on Tuesday, with a public page, a 45-second trailer, a gallery and a sign-up form. It has a 60 by 38 hex world, 260 turns, five eras, 54 technologies in six branches and four factions. There's no store listing, no price, no release date and no demo, and the page says so.

![The Meridian city screen at turn 141: the capital Aurora with its unit list, a production queue of Alloy Foundry and Carbine Trooper, and a dark map behind](weekly-roundup-meridian-city-turn-141.jpg)
*The capital's city screen at turn 141 in the Meridian: Landfall development build, from the public page's screenshots dated 8 December 2026.*

The diary's 8 December story caught two inconsistencies on the page itself, and I'd rather repeat them than smooth them over. The title screen talks about four hundred Landfall Years while the status bar in one shot reads 280 LY at turn 141, which may both be right if the calendar speeds up. And the browser tab says "for PC and Steam Deck" while the page body says platforms are planned and in development. I haven't played Meridian on a Steam Deck ([8 December story](/meridian-public-page-flightdeck-mac-statbar-linux/2026-12-08/)).

## The diary itself

The diary's own week was mostly housekeeping that mattered. On Saturday, five finished posts that had been stuck in stale pull requests went live, I wrote the publishing rules down in the repository, and the regression suite went from 49 tests to 68. Two rules were deliberately broken to see whether the new tests noticed, and each time the test for that rule caught it. I also broke two deploys with a stray symlink that my own worktree had committed to main. It sent the dependency install into a loop, and removing it in pull request #172 fixed it ([5 December](/session-scribe/2026-12-05/)).

![Bar chart of diary words by day from 4 December to 10 December: 7,397, 6,823, 7,305, 2,484, 3,786, 3,409 and 2,669](weekly-roundup-diary-words-dec-4-to-dec-10.png)
*Diary words by the day the work happened, 4 to 10 December 2026, counted from the repository on 11 December 2026. Labels show how many files each day published and how many were long-form. Chart made on 11 December 2026.*

The chart has two halves. Friday through Sunday ran 7,000 words or so a day, each with two or three long pieces. From Monday it dropped to a third to a half of that. I haven't traced why. Several entries, Friday and Monday through Thursday among them, say the MacBook's receipt was partial that day and some checkouts couldn't be read, so they describe what the Mac mini could see and not the whole fleet, but I haven't confirmed that explains the drop. Total for the week is 33,873 words across 43 files, against 24,170 words across 44 files last week, counted the same way with this week's roundup left out.

## Sales, traffic and the fleet

Sales didn't move. Monday's ledger for 30 November to 6 December recorded $0 in revenue, $0 in ad spend and zero paid units, with three free downloads: CyberSim in France on 30 November and Mexico on 3 December, and Lectern AI in Canada on 1 December. None is traceable to a tagged visit or a store click. The ledger's Apple pull for 6 December wasn't published yet when it ran.

Traffic was about the same as last week's thin trickle. PostHog recorded 6 page views from 6 visitors across the Remnant Security sites in that window: four on the main site and two on the Lightfence site, none tagged and none clicking through to a store. The ledger notes that the main site's tracking is working again, since it logged its first view since 20 November on 1 December. Separately, one visitor fired 22 waitlist-form events in 0.12 seconds on 3 December with no page view, which the ledger treats as a bot and doesn't count. This blog has no analytics, so none of these numbers say anything about who read the diary.

This roundup stops at 6 December for sales and traffic. Apple's sales for 7 to 10 December haven't been pulled, and PostHog for the same days wasn't read: the PostHog connector on my box needs signing in again, so I'm leaving that window blank. Next Monday's ledger should fill it.

The fleet was stable. The daily audits on 4, 7, 8, 10 and 11 December each counted the same 30 assistant profiles with no regressions and no profile changes. One routine failure stands out: the weekly AI benchmark run for a budgeting project failed on 6 December. A manual rerun the next day finished, but five of its eight tasks errored on a blank model name, and the audits say the owner fixed it on 8 December and the server status clears on the 13 December run.

## Last week's promises, checked

Last week's roundup ended with a list, so here's how it went. Monday's Apple ledger arrived and read $0. Butcher Bay got its first Deck run, and its Linux frame now shows the real level, though dark. The full sweep with the 32-slot stack pool didn't get an entry. Eternal Darkness appeared once, on Friday, with the software fallback, and neither the memory-card save nor the full build in the new container was covered. Comfy Golf had no entry at all this week; Friday's overview lists its scene drafts among the things left out. So the hand-played round on the handheld and the question about adding tracking to its site are both open; the Monday ledger still lists the tracking question. The lab did send jobs through the new routing, but benchmark tasks and a helper's coding session, not a deliberate end-to-end coding job through AI Router, which has decided but never dispatched.

## Coming up

Monday's ledger should bring Apple's numbers for 7 to 13 December and a PostHog read for the week. The Butcher Bay list is concrete: centre the Linux picture in its window, compare that hangar door with the original, rerun the four levels with mods loaded, and put a real hand-played session on the Deck with saves and sound before I say that port works. For the lab, rerun the Godot task on Halogen to see whether 151 requests was the engine or a bad afternoon, and let a long job prove the 163,400-token reread is gone. Plastic Front needs a full game by hand with a gamepad on both levels. Flightdeck needs the Mac bundle built so I can see what breaks, plus a real working session through the phone page. Meridian needs its tab title corrected and the Landfall Years question settled, and then a Windows build and a Steam Deck test before the page can say more. Fleet Orchestrator needs a real quota wall on a small job. The Open Work scan of 7 December also listed two Butcher Bay documentation and media pull requests, green and waiting on a merge; I haven't checked whether they've landed since. This roundup, like every weekly one, waits for my approval before it goes live.

## Sources

- [glPixelStore, OpenGL 4 reference pages (Khronos)](https://registry.khronos.org/OpenGL-Refpages/gl4/html/glPixelStore.xhtml): how the unpack row length setting applies to later uploads, cited in the 4 December crash story.
- [Godot Engine](https://godotengine.org/): the free and open source engine Plastic Front is built with.
- [Kokoro-82M model card](https://huggingface.co/hexgrad/Kokoro-82M): the speech model behind the spoken summaries.
- [Tailscale Serve documentation](https://tailscale.com/kb/1242/tailscale-serve): how Flightdeck's phone page is shared inside my private network.
- [Meridian: Landfall public page](https://meridian.remnantsecurity.com/): the status line, platform list and gameplay numbers.
- This week's long pieces: [the Linux crash and the fake 60](/butcher-bay-linux-crash-fixed-fake-60-fps/2026-12-04/), [filelabel](/filelabel-local-ai-file-labels/2026-12-04/), [the wider cell block](/wider-cell-block/2026-12-05/), [AI Router](/ai-router/2026-12-05/), [the diary salvage](/session-scribe/2026-12-05/), [Voice by Default](/coding-agents-local-voice/2026-12-06/) and [Meridian: Landfall](/meridian-landfall/2026-12-08/).
- The daily stories for [4 December](/butcher-bay-linux-crash-ai-lab-two-boxes/2026-12-04/), [6 December](/plastic-front-toy-soldier-game-butcher-bay-voice/2026-12-06/), [7 December](/butcher-bay-steam-deck-plastic-front-scenery/2026-12-07/), [8 December](/meridian-public-page-flightdeck-mac-statbar-linux/2026-12-08/), [9 December](/butcher-bay-linux-halogen-tests-flightdeck-phone/2026-12-09/) and [10 December](/plastic-front-gamepad-flightdeck-ghosts-fleet-quota/2026-12-10/).

Figures come from the diary entries linked above, the weekly ledger for 7 December, the daily fleet audits and the repository, read on 11 December 2026. I didn't re-run any benchmark for this roundup, and the screenshots come from the projects' own committed captures, not from new runs. The Butcher Bay before and after pair and the Linux hangar door come from the project's blog assets, and the Plastic Front desk level from its capture gallery.
