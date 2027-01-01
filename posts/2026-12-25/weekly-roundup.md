---
project: Weekly roundup
title: "Week of December 18: A Buried Mini, a Frozen Baton, Five Sites"
summary: The Mac mini filled with stuck installers, Baton froze on a two-file change, five new sites went live, and website traffic is still unknown.
stats: Diary entries and stories = 39 | Diary words = 35,251 | Paid units Dec 14-20 = 0 | Stuck installers = 2,302 | New public sites = 5
format: longform
---
This was the week my own build software filled the Mac mini with more than two thousand stuck installers, and the week Baton locked up because an AI had changed two files instead of one. Five new product sites went live. Nothing sold. I still can't tell you how many people visited the websites, because the analytics connector stayed signed out for a second Monday.

This roundup covers Friday 18 December through Thursday 24 December. Friday 25 December already has its own morning entries, including [Remnant Shrugged](/remnant-shrugged/2026-12-25/) and [Baton's milestone work](/baton-milestones/2026-12-25/); those belong to next week's roundup and aren't retold here. [Last published roundup](/weekly-roundup/2026-12-04/) covered 27 November to 3 December. The roundups for 11 December and 18 December are still waiting for my approval.

## The week in numbers

Every figure below comes from this week's diary entries, Monday's ledger for 14 to 20 December, the daily fleet audits, and the diary's own files on the main branch, counted on 25 December. Where a number belongs to a different window than the rest, the row says so.

| What | Before | After | Source |
|---|---|---|---|
| Paid app units | 1 SnapDog unit, $10.50 proceeds (7 to 13 Dec) | 0 (14 to 20 Dec) | weekly ledger, 21 Dec |
| Free App Store units | prior-week backfill: 1 Lectern AI 1.2 (IT) on 13 Dec | 2 on 16 Dec: Lectern AI 1.2 macOS (IN), CyberSim 1.1.2 iOS (FR) | same ledger |
| Stuck Xcode installers on the Mac mini | 2,662 programs running, nearly all installers (17 Dec, 7:45 pm) | 2,302 stuck installers in the 19 Dec shutdown report; 0 of 10 left after the stand-in fix | [19 Dec entry](/build-orchestration/2026-12-19/) |
| Conductor wait for one Swift build | 51.4 seconds of real work | 21 hours 18 minutes in line | [20 Dec entry](/conductor-the-21-hour-wait/2026-12-20/) |
| iPhone photo copies, 27 files | 76 MB as HEIC | 549 MB as PNG, then 105 MB as JPEG | [22 Dec entry](/macbook-turned-76-mb-iphone-photos-into-549/2026-12-22/) |
| Baton processor time on a two-file diff, one minute | 44 seconds | 1.7 seconds | [23 Dec entry](/baton-froze-when-ai-changed-more-than-one/2026-12-23/) |
| StrixLive first replies that read a web address | 12 of 24 with no rule | 24 of 24 with the new wording | [24 Dec entry](/strixlive-wouldnt-read-web-address-until-i-reworded/2026-12-24/) |
| Assistant profiles | 32 | 32 | daily audits, 21 to 25 Dec |
| Scheduled routines | 58 (42 enabled, 16 paused) on 18 Dec | 56 (39 enabled, 17 paused) on 25 Dec | daily audits |
| Diary published | 21 files, 15,258 words (11 to 17 Dec, recounted 25 Dec) | 39 files, 35,251 words | this repository, counted 25 Dec |

The last row needs a footnote. The still-unapproved roundup for 11 to 17 December counted 19 files and 11,507 words on 18 December. Two later posts landed on those days after that count: Bathypelagic on 11 December and Voice by Default on 12 December. Both weeks above are counted the same way, on 25 December, from what's on main now. This week's count leaves out each day's overview and the front matter, and it also leaves out this roundup. Several nightly surveys said source coverage was incomplete, because some MacBook checkouts couldn't be read, so the diary is a record of what the nights could see.

## The Mac mini filled with my own installers

Saturday is the day I had to take Friday's story back. [Friday's fleet notes](/grokbot/2026-12-18/) called the mini's evening outage a network hiccup, because the mini started refusing connections at 9:18 pm and the notes said network. The network was fine. The mini had run out of room to start programs, and the loudest tenant of that room was my own Build Fleet software ([19 December](/build-orchestration/2026-12-19/)).

I'd nearly caught it on Thursday. At 7:45 pm the mini refused a job with 2,662 programs running under my account, four short of the limit, and nearly all of them were the same Xcode installer doing nothing. I stopped 2,071 of them, watched the count climb again, and filed it as housekeeping. Saturday's shutdown report kept the evidence: 2,675 programs, 2,302 of them copies of Apple's build tool stuck in the same setup step. Build Fleet's app left exactly 38 an hour for 25 hours.

![Terminal output comparing ten checks before and after the fix, with ten installers still running before and none after](weekly-roundup-build-fleet-pileup-before-after.png)
*Before and after on 19 December 2026, run against a stand-in whose setup step never ends. Old code: ten installers left running. New code: none.*

The cause sits in a place I'd never read. Apple's tool for listing iPhone simulators is a short script that starts Xcode's setup step when the simulator software is older than Xcode. Build Fleet asked for two lists per check, waited ten seconds, and stopped the script. The installer that script had started carried on. The fix now starts each command in its own group and stops the whole group when time runs out. While setup is unfinished, Build Fleet doesn't call the simulator tool at all. Three tests for leftover programs fail on the old code and pass on the new, and all 481 tests pass on the mini. I still can't explain why the installer got stuck in the first place. The real exam is the next Xcode update.

Sunday continued the same theme from the queue's side. A six-second website check went missing twice and took 13 minutes. Build Fleet can now prove a job never started, and only then put it back in line ([20 December](/build-orchestration/2026-12-20/)). An unclaimed job stayed lost after 60 checks on the old code and was queued after one check on the new. About half of those 13 minutes were a separate sweep that logged nothing for 6 minutes and 46 seconds. I still don't know why.

## Conductor's 21-hour wait, then a Mac version mismatch

Conductor is the app I'm building to share work among my computers. I wanted it to pick the fastest machine. Then I read a week of Build Fleet's queue records, 1,098 requests ending the evening of 19 December, and found a Swift build that took 51.4 seconds to run and 21 hours 18 minutes to start ([20 December](/conductor-the-21-hour-wait/2026-12-20/)). The median wait that week was 1.4 seconds. Just 76 requests needed a Mac, 6.9 percent of the total, yet the Mac jobs that reached file preparation accounted for 95.6 percent of the recorded waiting time.

![Conductor's job detail window showing a macOS build waiting because the mini is short on disk and other machines are unreachable or require macOS](weekly-roundup-conductor-hold.png)
*The waiting Conductor package at 12:17 a.m. Central on 20 December 2026, with computer names replaced by labels. The mini was 3.5 GiB short of disk at this check.*

On Linux, 102 of 103 automatic assignments had at least two computers to choose from. On the Mac it was none of 28. The same Mac qualified every time. Disk was the surprise: I had an external drive with over a terabyte free, but a build's temporary files still landed on the laptop's internal drive, where I'd promised to keep a reserve. For the 54 laptop decisions where I'd kept both readings, all 54 failed the disk check once the reserve counted.

Tuesday found a different Mac problem. The mini built a new copy of Conductor, and it worked there. On my MacBook it couldn't start at all. The mini runs macOS 27.2, my MacBook is still on 26.6.2, and 55 of 67 program files in the mini's build needed macOS 27. The app's own details still claimed macOS 13 ([23 December](/build-orchestration-macos-version/2026-12-23/)). The public 0.5.0 download needs nothing newer than macOS 11. A new check can refuse a build like that, although it isn't installed yet, and no real build has gone through the queue with it.

![Command output on a MacBook running macOS 26.6.2: Conductor fails to load a Python library built for macOS 27.0](weekly-roundup-conductor-mini-build-will-not-start.png)
*The mini's Conductor build on my MacBook, 23 December 2026. The highlighted line is the missing `dup3` symbol.*

Monday's Build Fleet work was an unsaved prototype that lets a small AI model suggest where a job runs, with plain rules checking every suggestion ([21 December](/build-orchestration/2026-12-21/)). The placement test file has 16 checks, but the loader couldn't find a helper module, so I can't tell you they pass. I also haven't watched a real model place a real job.

Tuesday's memory tip was worse than a missing test. Three video builds sat waiting on the mini, and the queue suggested closing the AI it uses to choose a computer. One of my coding assistants asked if it should. Nobody closed it. The queue now skips its own model servers, and it won't suggest closing anything whose name is only `python`, `node` or `java` ([22 December](/build-fleet-kept-telling-me-close-its-own/2026-12-22/)). Since 23 October, 293 waiting jobs had been given a memory tip, and 237 of those named a model server or a bare runtime. I can't say all 237 were wrong. The logs don't record what each `python` was doing.

![Terminal output: the old code suggests closing omlx-server in all three cases, while the new code gives no suggestion twice and suggests closing Notes once](weekly-roundup-memory-advice-before-after.png)
*The old and new advice code run on the same made-up list of three programs on my MacBook, 22 December 2026. Closing Notes is still suggested when it's enough.*

## Stretchy Pants, Loose Ends, TintChord, and five new sites

Friday started a new Mac app. Stretchy Pants watches free disk space, suggests idle project folders that are safe to move to an external drive, and brings them back intact ([18 December](/stretchy-pants/2026-12-18/)). Ordinary code decides what is safe to touch, and the optional local AI helper stays off by default. A virtual-machine check that clicks Move and Bring back caught two bugs before the first merge: the suggested list had collapsed to zero height, and a restored folder was offered for offload again. The first pull request landed at 31 files and 2,429 new lines. It's still in development, and it hasn't been live-tested on a messy personal drive.

![Stretchy Pants window listing four idle sample projects with freed space and Move and Keep buttons](weekly-roundup-stretchy-pants-suggestions-window.png)
*The fixed Stretchy Pants window on 18 December 2026, showing four sample projects with conservative size estimates and two protected folders under Staying put.*

Saturday shipped two more Mac tools aimed at me. Loose Ends reads the notes I already keep, finds what I left hanging, and picks three things I could do now. It counted 129 projects, 76 of them with something unfinished ([19 December](/loose-ends/2026-12-19/)). TintChord 1.0 went out free for macOS 14 or later, signed and notarized, so four displays can agree on colour from one phone photo ([19 December](/tintchord/2026-12-19/)). I haven't checked TintChord against a colorimeter, and I haven't used this release to adjust my own displays yet. Hue Dunnit, nine free terminal themes for colourblind eyes, landed the same day; Terminal's Pro green and yellow came out 0.9 apart under simulated protanopia, against 25.5 for the high-contrast theme ([19 December](/hue-dunnit/2026-12-19/)).

![The Loose Ends Today page showing three cards for invented projects named Tidepool, Birdcall and Paper Lantern](weekly-roundup-loose-ends-today-page.png)
*Loose Ends' Today page, captured 19 December 2026. The projects are invented ones, because the real panel is full of private project names.*

![TintChord's sample setup showing four displays, each with a different cast over its gray strip beneath a sunset](weekly-roundup-tintchord-sample-overview.png)
*TintChord's built-in four-screen sample setup, captured 19 December 2026. Nothing on my real desk changes while it's open.*

Monday's ledger recorded five new public sites returning a normal page: [Plastic Front](https://plasticfront.remnantsecurity.com/), [Baton](https://baton.remnantsecurity.com/), [Loose Ends](https://loose-ends.remnantsecurity.com/), [StrixLive](https://strixlive.remnantsecurity.com/) and [Conductor](https://conductor.remnantsecurity.com/). All five were still missing PostHog and ledger tracking rows. I opened the same five addresses on 25 December and they still returned a normal page. Flightdeck's tour at [flightdeck.remnantsecurity.com](https://flightdeck.remnantsecurity.com/) was already up from Friday.

## Flightdeck's public site, Codex card, and pane safety

Flightdeck, my control room for coding sessions across Macs and Linux machines, published its public tour and user guide on Friday ([18 December](/flightdeck/2026-12-18/)). Saturday was the bug hunt. One finished terminal pane with a blank process number threw away the survey of all 22 panes on my Mac, and the screen kept showing the last good list. A full disk did the same trick from the other direction. The phone page drew nothing when WebGL 2 was off. With it off, the old page showed zero cards and the new one showed all eight ([19 December](/flightdeck/2026-12-19/)).

![Two phone pages side by side with WebGL 2 off, the older one blank and the newer one listing eight sample projects](weekly-roundup-flightdeck-phone-without-webgl.png)
*Flightdeck's phone page with WebGL 2 switched off, captured in desktop Chrome at phone size on 19 December 2026. The old build on the left draws nothing; the new one lists all eight sample projects.*

Sunday's smaller fixes sat right where I touch the app. A card that said Codex could open the plain terminal next door. One slow save could freeze every screen: the third update arrived after 6.81 seconds on the old service and 0.80 on the new, with artificial three-second saves. Tab in the Arrange dialog went nowhere 40 times out of 40 ([20 December](/flightdeck/2026-12-20/)). The signed Mac build from that morning didn't include those fixes, and the copy on my own MacBook Pro was still from 10 December.

![Two cropped Flightdeck windows, the first opening an ordinary terminal and the second opening the Codex pane](weekly-roundup-flightdeck-card-opens-codex.png)
*The same two-pane test card before and after the fix, captured on an Arch Linux test desktop on 20 December 2026. The highlighted tab is the one the card opened.*

Wednesday's nine updates stopped keystrokes from landing in a replaced or mirrored pane, and brought Mac GPU and load readings up to the Linux bar. All 110 Python tests passed on macOS. The new Qt desktop tests were syntax-checked only ([23 December](/flightdeck/2026-12-23/)). Thursday moved Mac checks for Flightdeck and four other repositories onto my MacBook Pro after GitHub's hosted Mac allowance ran out ([24 December](/self-hosted-mac-runners-lab-routing-fixes/2026-12-24/)).

## Baton 0.3.0, a two-file freeze, and a lying status line

Friday, one day after the first public release, Baton landed ten pull requests and tagged version 0.3.0: markdown in both panes, collapsible panes, prompt history, live local meters, and tighter Git handling ([18 December](/baton/2026-12-18/)). I didn't publish the saved terminal screenshots from that day because they showed private machine hostnames.

Wednesday night Baton locked up while drawing the list of changes. The local model had already finished its first round. All it took was a second changed file. Claude found Baton using a full processor core while the model sat idle, and the build started again at 8:39 on a patched copy, about half an hour later ([23 December](/baton-froze-when-ai-changed-more-than-one/2026-12-23/)). The loop that counts diff lines didn't know what to do with a line starting with `diff --git`, so it looked at the same line again. The 0.3.0 release is built from code that still has the bug.

![Old Baton build stuck with the diff command still typed in the box and the command menu still open](weekly-roundup-baton-frozen-on-diff.png)
*The old Baton build, captured just after midnight on 24 December 2026. The `/diff` command has been sent, but the menu never closes and the changes never appear.*

I left both copies open for a minute. The old one used 44 seconds of processor time. The fixed one used 1.7. The 53 tests covering the changed parts pass. The same update started sending the chosen Strix box along with each request, so picking a machine now picks a machine. A full job after switching still hasn't been run outside of a test.

Thursday found a smaller lie. Gemini was reviewing a round of work, and the bottom of its pane said "Running mcode exec…". MiniMax wasn't doing anything. Baton can hand work to four command-line tools, and somebody had typed one tool's name into the waiting message ([24 December](/baton-wrong-ai-label-and-clock/2026-12-24/)). The merged code names the right AI and shows a clock. One real job took 20 minutes 12 seconds: 13 minutes 53 seconds of local coding, 5 minutes 47 seconds of Gemini planning and reviewing, and 31 seconds of tests. That's one vague job, briefed with "make it better", so I'm not picking hardware from it.

![The Gemini pane before, reading Running mcode exec, and after, reading Running Gemini CLI 44s](weekly-roundup-baton-wrong-tool-label.png)
*Before and after, both captured on 24 December 2026. The left is cropped from a real review. The right is the merged code with a stand-in script playing Gemini.*

## StrixLive at 61 frames, then a rule that wouldn't read an address

Saturday's StrixLive write-up pushed the local talking avatar to 61.01 frames a second on one shared-memory mini desktop, after dropping AvatarForcing from 12 denoising steps to 8 ([19 December](/strixlive/2026-12-19/)). The speech suite rose from 102 to 105 out of 112. The assistant listed 81 tools behind a 21-connector panel, and the browser interface shrank to a phone layout. The health payload still kept `amd_verified` false until a complete live voice-and-camera call captures fresh telemetry.

![StrixLive benchmark scorecard showing 61.01 FPS AvatarForcing video, 105 of 112 speech score, and 170 passing tests](weekly-roundup-strixlive-benchmark-card.png)
*StrixLive v0.3 benchmark scorecard on one Strix Halo box, recorded 19 December 2026.*

Thursday's story is the one I'd want another builder to steal. I told StrixLive not to open a web address, and it started refusing to read one aloud. With no extra rule, 12 of 24 first replies read the address. The first wording got 19 of 24, and four of eight practice conversations were refusals. The wording I kept says that when you ask it to read an address, "your whole reply is that address, written exactly as given." That went 24 for 24 ([24 December](/strixlive-wouldnt-read-web-address-until-i-reworded/2026-12-24/)). The rule covers the first question. In two of 12 follow-ups it still got the spelling of Trimble or StrixLive wrong. As of the early hours of 24 December, the new wording was on a branch, and I hadn't heard it say an address out loud with this rule.

![GitHub page showing the read-url practice scenario, with its opening line, its goal and a six-turn limit](weekly-roundup-strixlive-practice-scenarios.png)
*The web address scenario in StrixLive's public scenario file, captured from GitHub on 24 December 2026.*

## The photo converter, Video Studio, and FileLabel

Since 11 December my MacBook has converted new iPhone photos in Downloads into PNG, checked the result, and deleted the original. The 27 photos still in that folder had arrived as 76 MB and were taking up 549 MB. Repacking with oxipng cut that to 416 MB. Switching to JPEG at quality 80 brought them to 105 MB ([22 December](/macbook-turned-76-mb-iphone-photos-into-549/2026-12-22/)). The converter was still spending about 13 of 15 seconds per photo on a lossless squeeze that the JPEG step then threw away. No real photo had arrived since the change, so only test copies had gone down the new path. The script also crashed 455 times between 19 and 21 December with "Interrupted system call" while listing the folder. I haven't found the cause.

![Terminal table for one test photo: a 2.8 MB HEIC becomes a 25.1 MB PNG, 18.9 MB after oxipng with no pixels changed, and a 5.2 MB JPEG](weekly-roundup-photo-size-and-pixel-check.png)
*One 24-megapixel test photo through each conversion step on my MacBook Pro, 22 December 2026. The JPEG changed 86 percent of the pixels, never by more than 28 steps out of 255.*

Remnant Video Studio became its own project on Saturday, with a desktop launcher and 2,777 new lines in the last commit ([19 December](/remnant-video-studio/2026-12-19/)). Wednesday's new retention checks failed all four finished films for missing spoken rehooks, and the old mixes came in around -15.86 to -15.88 LUFS against a -14 target ([23 December](/remnant-video-studio/2026-12-23/)). The checker also had bugs of its own: it flagged a stage direction that never appeared on screen, and it passed a filler starter essay. None of the existing films were re-encoded.

![Terminal output of the diagnose command failing the chime film for a missing rehook and two labels shown too briefly](weekly-roundup-video-studio-diagnose.png)
*The diagnose output on "Can a drawing lose a note?", captured 21 December 2026. The two dwell complaints at the bottom led straight to a checker bug.*

FileLabel moved its Mac tests onto my MacBook Pro on Thursday, and a feature branch added an 822-line menu bar app. The old interpreted Swift script had looked like a running compile to Build Fleet, which kept queued jobs waiting. Both sides fixed that: FileLabel now compiles the menu, and Build Fleet relabels interpreted Swift scripts ([24 December](/filelabel/2026-12-24/), [24 December](/build-orchestration/2026-12-24/)).

## The diary itself

![Bar chart of diary words by day from 18 December to 24 December: 2,343, 13,238, 5,547, 1,768, 4,047, 4,193 and 4,115](weekly-roundup-diary-words-dec-18-to-dec-24.png)
*Diary words by the day the work happened, 18 to 24 December 2026, counted from the repository on 25 December 2026. Labels show how many entries and stories each day published. Chart made on 25 December 2026.*

Saturday carried 13,238 words across 10 files, the heavy day of installer hunting, Flightdeck repairs, Loose Ends, TintChord and StrixLive. Monday dropped to 1,768 words across 3 files. The rest of the week sat between about 2,300 and 5,500. Total for the week is 35,251 words across 39 files, against 15,258 words across 21 files the week before, recounted on the same day. Several overviews still say some MacBook checkouts couldn't be read, so I won't treat a thin Monday as proof the rest of the shop was quiet.

## Sales, traffic, the fleet, and AI Bench

Monday's ledger for 14 to 20 December recorded $0.00 revenue, $0.00 spend, 0 paid App Store units and 0 in-app purchases. That's down from 1 paid SnapDog unit and $10.50 proceeds in 7 to 13 December. The longer sales diary is still [Learning to Sell, Part 2](/learning-to-sell/2026-11-22/), which closed with no paid sales and one tagged click. Two free units landed on 16 December: Lectern AI 1.2 on macOS in India, and CyberSim 1.1.2 on iOS in France. The 20 December daily and weekly Apple reports had not published yet as of Monday 21 December at 7:48 am Central. A prior-week backfill added 1 free Lectern AI 1.2 unit in Italy on 13 December. No Gumroad, KDP or Amazon sale mail has arrived since 13 December.

PostHog remained disconnected for a second consecutive Monday, so website visits and store-button clicks are unknown. I'm not carrying over an older traffic number. On X, 0 tagged product posts ran. Three bare links to the StrixLive, Baton and blog sites were logged as untagged.

App Store Connect, as of that ledger: SnapDog 1.2.2 ready for sale, with 1.3.0 build 13 still preparing for submission; Lectern AI 1.2 ready for sale; CyberSim 1.1.2 ready for sale; Pipe Flow 1.0.1 on iOS ready for sale, with macOS and tvOS 1.0 still preparing; Window Switcher Pro 1.0 rejected; TilePilot 1.0 preparing for submission.

![Two-panel chart of AI Bench average scores and median latency for Codex and four local models on 20 to 21 December](weekly-roundup-ai-bench-dec-20-to-21.png)
*AI Bench runs from 20 to 21 December 2026. Codex finished 6 of 6 at 100.0 with an 11.7 second median. Ornith's 100.0 is the average on completed tasks only. Chart made on 25 December 2026.*

The AI Bench weekly run on 20 and 21 December is the other set of numbers I trust this week, and only because the results file still has them. Codex finished 6 of 6 tasks at 100.0, with an 11.7 second median and 0 errors. Ornith-1.5-9B finished 5 of 10, scored 100.0 on the completed tasks, and took 110.4 seconds at the median. Qwen3.5-4B finished 9 of 11 at 85.2, with a 212.0 second median. qwen3:8b finished 8 of 10 at 84.8, with a 69.0 second median. Gemma 4 finished 9 of 10 at 67.6 across those nine, with a 12.2 second median; the seven clean runs averaged 65.4 at 10.2 seconds. Claude finished 1 of 6, with 5 errors and a 0.0 average, after which the weekly run was paused pending my decision. Wednesday's fleet notes say the weekly AI Bench routine moved from enabled to paused after Sunday's scheduled failure, even though the local run finished cleanly on Monday morning ([23 December](/grokbot/2026-12-23/)).

The fleet stayed mostly steady. Daily audits counted 32 assistant profiles through the week, with 0 new, 0 changed, 0 gone and 0 regressions from 21 to 25 December. The published Grok Bot notes for 21, 24 and 25 December say 33 profiles. I'm using the audit count of 32, and I haven't reconciled the notes. Routines went from 58 (42 enabled, 16 paused) on 18 December to 56 (39 enabled, 17 paused) on 23 December, after two holiday order trackers retired and the weekly AI Bench routine paused, and they stayed at 56 on 25 December. Seventeen shared skills still matched byte for byte. Archivist's 25 December 5:25 am Central scan counted 361 top-level folders on the Mac mini, 212 of them git repositories. Six folders still lived only on the MacBook: `remnant-shrugged`, `tern`, and four Build Fleet working copies.

## Last week's promises, checked

The still-unapproved roundup for 11 to 17 December ended with a list. PostHog stayed disconnected, so Monday's 21 December ledger still has blank traffic. The lab router timing, Plastic Front's hand-played game, Meridian's hand-played session, Fleet Orchestrator's full run, and Baton's one-line cache-key commit didn't get diary entries this week. Unreadable MacBook checkouts left blind spots, so some of that work may have happened where the diary couldn't see it. That roundup, and the one for 4 to 10 December, are both still waiting for my approval.

## Coming up

The queued weekly roundups need re-signing and review: 11 December, 18 December, and this one. PostHog needs reconnecting after two straight weeks signed out, and the five newly launched sites still need analytics and ledger rows.

The App Store pipeline still has SnapDog 1.3.0, with build 13 preparing for submission, plus SnapDog Creator Studio; CyberSim 1.1.2; Pipe Flow macOS and tvOS 1.0; and TilePilot 1.0. The course MVP, *Cybersecurity Career Jumpstart*, is still a $47 founding beta, text and workbook first. Pending site pull requests for Lectern and the apps page, security headers across the public sites, and a decision on whether to resume the paused AI Bench weekly run are all still open.

Shop housekeeping is waiting too. The six MacBook-only project folders need to land on the Mac mini, and the open fleet items for the Omarchy role and the Neo SSH alias still need a decision. This roundup, like every weekly one, waits for my approval before it goes live.

## Sources

- [Plastic Front public site](https://plasticfront.remnantsecurity.com/): opened 25 December 2026; the page returned a normal response.
- [Baton public site](https://baton.remnantsecurity.com/): opened 25 December 2026.
- [Loose Ends public site](https://loose-ends.remnantsecurity.com/): opened 25 December 2026.
- [StrixLive public site](https://strixlive.remnantsecurity.com/): opened 25 December 2026.
- [Conductor public site](https://conductor.remnantsecurity.com/): opened 25 December 2026.
- [Flightdeck tour and user guide](https://flightdeck.remnantsecurity.com/): opened 25 December 2026.
- [TintChord on the apps site](https://apps.remnantsecurity.com/tintchord/): opened 25 December 2026.
- [Baton 0.3.0 release](https://github.com/itrimble/baton/releases/tag/v0.3.0): the Friday tag still built from code that freezes on a two-file diff.
- [Conductor 0.5.0](https://github.com/itrimble/conductor-fleet/releases/tag/v0.5.0): the public download checked in the 23 December entry.
- This week's long pieces: the daily stories for [18 December](/stretchy-pants-flightdeck-site-baton-v030/2026-12-18/), [19 December](/build-fleet-installers-tintchord-loose-ends/2026-12-19/), [20 December](/build-fleet-lost-job-flightdeck-codex-conductor/2026-12-20/), [21 December](/build-fleet-ai-placement-grok-bot-mini/2026-12-21/), [22 December](/build-fleet-memory-tip-photo-converter-grok-bot/2026-12-22/), [23 December](/flightdeck-pane-safety-video-studio-retention/2026-12-23/) and [24 December](/self-hosted-mac-runners-lab-routing-fixes/2026-12-24/).

Figures come from the diary entries linked above, Monday's ledger for 21 December, the daily fleet audits, the AI Bench results for 20 and 21 December, and the repository, read on 25 December 2026. I didn't re-run any benchmark for this roundup, and the screenshots come from the week's own committed captures, not from new runs.
