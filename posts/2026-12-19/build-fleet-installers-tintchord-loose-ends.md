---
project: Daily Story
title: Build Fleet Buried My Mac mini, and TintChord Shipped Free
summary: My Mac mini stopped taking work, and my own fleet software was to blame: 2,302 stuck installers. TintChord 1.0 also shipped free.
format: longform
stats: Stuck Xcode installers = 2,302 | Left per hour by Build Fleet = 38 | Left after the fix = 0 of 10 | Projects Loose Ends counted = 129
---

Saturday had one of those failures you couldn't make up. My Mac mini, the little computer that builds everything for me, stopped taking work because my own Build Fleet software had filled it with more than 2,300 stuck installers. I traced it, fixed it, and still found time to put TintChord, a free Mac app for making monitors agree on colour, into people's hands.

## Build Fleet was burying the Mac mini

[Friday's entry about my assistant fleet](/grokbot/2026-12-18/) called the mini's evening outage "a nagging network hiccup", because the mini started refusing connections at 9:18 pm and the notes said network. I owe that entry a correction: the network was fine. The mini had run out of room to start programs, and the loudest tenant of that room was my own build software.

I'd nearly caught it on Thursday, which is the part that stings. At 7:45 pm the mini refused a job with 2,662 programs running under my account, four short of the limit, and nearly all of them were the same Xcode installer doing nothing. I stopped 2,071 of them, the count dropped to 601, and nineteen minutes later it was back up to 692. I wrote down that the cause was unresolved and moved on. The count coming back was the most useful thing I saw all week, and I filed it as housekeeping.

![Stacked columns of stuck installers by hour, with Build Fleet's app leaving exactly 38 every hour](build-fleet-installers-left-per-hour.svg)

*Stuck installers by the hour they started, worked out from the Mac mini's shutdown report of 19 December 2026. The flat blue band is the part macOS attributed to Build Fleet's own app.*

The clues survived by luck. macOS was slow to shut the mini down on Saturday afternoon, and when that happens it saves a report of everything still running. There were 2,675 programs in it, and 2,302 of them were copies of Apple's build tool stuck in the same setup step. Here's how those 2,302 break down:

| Left stuck by | Installers | The tell |
|---|---:|---|
| Build Fleet's app | 1,003 | Exactly 38 an hour, 25 hours straight |
| A remote login | 608 | The same ten-second pairs, owner untraceable |
| No owner recorded | 691 | Nothing to check against |

The cause sits in a place I'd never read. Apple's tool for listing iPhone simulators, the one Build Fleet calls on every check, is a short script wrapped around the real program. Before it does anything you asked for, it compares two version numbers, and if the simulator software is older than the copy of Xcode on the machine, it starts Xcode's setup step first and waits. Xcode 27.3 had arrived on the mini on 15 December, and its setup was still unfinished four days later.

Build Fleet asks for two lists per check, waits ten seconds for the first and eight for the second, and stops what it started when time runs out. Python's promise there turns out to be narrow. The [subprocess documentation](https://docs.python.org/3/library/subprocess.html) says a timeout kills "the child process", and it means the child. The installer that child had started carried on without it, twice per check, every few minutes, for a day.

The fix now starts each command in its own group and stops everyone in the group when time runs out. And while Xcode's setup is genuinely unfinished, Build Fleet doesn't call the simulator tool at all: the machine's status says so, and a job waiting on a simulator is told why.

![Terminal output comparing ten checks before and after the fix, with ten installers still running before and none after](build-fleet-pileup-before-after-terminal.png)

*Before and after on 19 December 2026, run against a stand-in whose setup step never ends, with a one-second limit to keep it short. Old code: ten installers left running. New code: none.*

Three tests for leftover programs fail on the old code and pass on the new, and all 481 tests pass on the mini. The 15 failures on my MacBook are a nearly-full disk, the same 15 with or without the fix. Two long-running fleet jobs keep the old code until they end, so the fix isn't quite everywhere yet.

What I still can't explain is why the installer got stuck at all. The oldest one in the report started on the evening of 16 December, and setup completed at 4:38 pm on Saturday, minutes after a restart, for no reason I can point to. I found no stuck installers tonight, so the mini is healthy and the fix has only faced a pretend one. The real exam is the next Xcode update.

The [full write-up](/build-orchestration/2026-12-19/) also covers the day's other fleet work: a dashboard whose numbers didn't survive contact with the machines (both Strix boxes showing 3% graphics load on the map while their drivers reported 93% and 99%, and sixteen link figures that were sample values typed in since the [9 December redesign](/build-orchestration/2026-12-09/)), plus five commits rebuilding how jobs get admitted, about 1,280 lines of it with 450 lines of tests.

## Flightdeck failed where I couldn't see it

[Flightdeck](/flightdeck/2026-12-19/), the dashboard that shows me every coding session across my computers, spent Saturday failing in the worst way a dashboard can fail: without a word. One terminal pane that had finished but stayed on screen left its process number blank, and that single blank row threw away the survey of all 22 panes on my Mac. The screen kept showing the last good list, so it looked current while it was frozen. A full disk did the same trick from the other direction. One failed save of a small convenience file killed the update loop for good, and freeing space didn't bring it back, because the loop had already stopped.

![Two phone pages side by side with WebGL 2 off, the older one blank and the newer one listing eight sample projects](flightdeck-phone-without-webgl.png)

*Flightdeck's phone page with WebGL 2 switched off, captured in desktop Chrome at phone size on 19 December 2026. The old build on the left draws nothing; the new one lists all eight sample projects. I added the labels.*

The pair I care most about are input bugs, because Flightdeck can type into a live session. On a Mac it could also show you the wrong assistant's conversation if you'd moved OpenCode's data folder: the old build grabbed the newest conversation it could find for the project, which might belong to a different agent. The new build asks macOS which database the running process actually has open, and if the answer is two or none, it shows the session's status and no conversation at all. Less information, honestly won. I'll take that trade every time.

Then the installer, which used to stop the background jobs, delete the old app, move the new one in, and only then find out whether the jobs would start again. It now checks the new copy first, keeps the old app on disk until every job is running, and puts everything back if one doesn't. The new script passes all eleven installer checks; the old one fails all eleven.

By 6:47 pm the Mac app and its disk image were signed and notarized, with 124 Python tests passing on the Mac and 13 more for the phone page. The [tour site](https://flightdeck.remnantsecurity.com/) documents the notarized 0.2.0 preview, though when I opened it after midnight it still said there's no public download yet and that the preview is being tested privately, so "documented" is the fair word here, not "released". The copy installed on the Mac I use every day is still the 10 December one, dead pane bug and all. Putting the new build through a real update is the next step.

## Loose Ends reads my notes and picks three

The day's other new thing is the one aimed at me. I have ADHD and a folder of 129 projects, 76 of them with something left hanging, so I built [Loose Ends](/loose-ends/2026-12-19/): a panel on the edge of the Mac's screen that reads the notes I already keep, finds what I abandoned, and picks three things I could do now, one waiting on me, one gone quiet for over a week, one sitting for over a month. It never edits the notes, and it can't know about work I didn't write down. That's the real limit of the whole idea.

![The Loose Ends Today page showing three cards for invented projects named Tidepool, Birdcall and Paper Lantern](loose-ends-today-page.png)

*Loose Ends' Today page, captured 19 December 2026. The projects are invented ones I made for the screenshots, because the real panel is full of private project names.*

Tick a loose end, or a few that belong together, and Start session opens Claude Code, Codex or a command of my own in the right folder, with the goal already written from the notes. I filmed a real session against a bug I'd planted in the invented Tidepool project: its tide chart ran an hour late in summer because a daylight-saving shift was applied to times that were already local. In 26 seconds, in auto mode, the assistant found it, fixed it, added a test, ran it, and asked me about a price instead of choosing one.

![A terminal where Claude Code reports the tide chart fixed, beside the Loose Ends panel with the finished item tied off](loose-ends-real-session.png)

*The end of that 26-second session, captured 19 December 2026. The panel had four loose ends when it started and dropped the finished one by itself.*

The only AI in it has a small job: turning a long, rambling note into one short instruction. I gave both candidate models the same 40 long notes from my own projects, and Qwen 3.5 4B produced 20 good rewordings to Apple's built-in model's 9, though it was an unfair fight and a single run. Seven misleading answers in 40 is still too many for a reminder app to act on, so the model never gets the last word: if a note reads as finished, the panel says so and leaves the decision to me. Whether a nag actually changes how much I finish is a question that takes weeks, and I've only just installed it.

## TintChord 1.0 is free, with a 30-second way back

[TintChord](/tintchord/2026-12-19/) answers a question I'd been shrugging at: drag a gray window halfway across two monitors, and if one half turns beige, which monitor do you fix? Pick the screen you like, take one phone photo of the test cards with the flash off, and TintChord suggests a mix of red, green and blue for each of the others. You get 30 seconds to keep the match or let the old colors return.

![TintChord's sample setup showing four displays, each with a different cast over its gray strip beneath a sunset](tintchord-sample-overview.png)

*TintChord's built-in four-screen sample setup, captured 19 December 2026. Nothing on my real desk changes while it's open.*

The detail I didn't expect: all twelve brighter patches in my test photos got thrown away, because TintChord stops trusting a highlight the moment any colour channel goes above 242 out of 255. Only the darker squares gave usable readings, which is why the big square on each card is a fairly dark gray.

[The site](https://apps.remnantsecurity.com/tintchord/) has it as a free download for macOS 14 or later, signed and notarized, and the disk image I pulled from GitHub matched its checksum. I haven't checked the results against a colorimeter, and I haven't used this release to adjust my own displays yet. The first window I want to try it on is Terminal, wearing [the nine colourblind-friendly themes from earlier in the day](/hue-dunnit/2026-12-19/). The test I'm looking forward to is dragging the same window across the desk and having nothing interesting happen.

## SnapDog, video, and the small bridges

The rest of the day is preparation. [SnapDog](/snapdog/2026-12-19/)'s 1.3.0 update adds Video Review, which searches for text inside a recording and jumps to the moment it appeared, plus a companion app for saved calls, and it now asks before letting another app start a fullscreen capture. I've only read the commits, not seen it running; the nightly screenshot pass died on a stale simulator setup, so the new menus are unverified on a real screen.

[Remind Me Coder](/remindmecoder/2026-12-19/), the local tool that makes every coding assistant end its replies with a three-line recap, got fresh bridges for OpenCode, Hermes and Pi, though it keeps no git history, so tonight's work is only what's on disk. [Remnant Video Studio](/remnant-video-studio/2026-12-19/) became a project of its own, extracted from another tool with a desktop launcher and 2,777 new lines in its last commit. I haven't produced a film with it yet, so how the launcher feels in the hand is still untested. The [StrixLive v0.3 write-up](/strixlive/2026-12-19/) went out earlier in the day too.

## Where this leaves tomorrow

The uncomfortable part of Saturday isn't the bug; it's Thursday. I had 2,000 identical programs in front of me, cleared them, watched the count climb by 91 in nineteen minutes, and treated that as housekeeping. The instrument was telling me exactly what was wrong, and I wrote it down and walked away. The Build Fleet fix holds up in every test I can construct around a stand-in, but its real exam is the next Xcode update, whenever that lands.

Flightdeck's next step is small and concrete: install the notarized preview on the Mac I use every day and put the update path through its first real run, since the copy I'm typing beside still carries the dead-pane bug it fixes. Loose Ends can't be judged this week at all; if I drift off from it, it's a project in my folder like any other, and it should be the one to tell me.

One caveat over the whole day: the source survey couldn't read several checkouts on the MacBook tonight, so there may be work I did that I never saw and can't report.

## Sources

- [Python subprocess documentation](https://docs.python.org/3/library/subprocess.html), opened 20 December 2026 to confirm what a timeout actually promises to kill: the child process, and only the child.
- [TintChord's site](https://apps.remnantsecurity.com/tintchord/), opened 20 December 2026 to confirm it's free, runs on macOS 14 or later, and ships signed and notarized.
- [Flightdeck's tour site](https://flightdeck.remnantsecurity.com/), opened 20 December 2026 to check the preview's status; it still says in development, with no public download yet.
